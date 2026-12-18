// =========================================================================
// Creator Studio DAILY QUEEN — Per-Account Customer Slip Submission & Real-Time Inbox
// - Customer opens ?slip=<acctId>&name=<displayName> -> submits slip directly to Firebase RTDB
// - Logged-in Owner / Member receives slips in REAL TIME via SSE (EventSource) strictly for their own account
// =========================================================================

let slipList = []; // Array of { id, customerName, orderTitle, amount, transferAt, note, slipImage, status, createdAt, ledgerRecorded }
let slipFilterStatus = 'all'; // 'all' | 'pending' | 'verified' | 'rejected'
let slipEventSource = null;
let activeSlipStreamAcctId = null;
let knownSlipIds = new Set();
let slipInitialLoaded = false;
let customerCompressedSlipDataUrl = '';
let realtimeSlipPopupTimer = null;

function getPersonalSlipFormUrl() {
  const acctId = typeof getCurrentCloudAccountId === 'function' ? getCurrentCloudAccountId() : 'owner';
  const displayName = (typeof currentSession !== 'undefined' && currentSession?.displayName)
    ? currentSession.displayName
    : 'DAILY QUEEN';
  const baseUrl = window.location.origin + window.location.pathname;
  const params = new URLSearchParams();
  params.set('slip', acctId);
  params.set('name', displayName);
  if (typeof cloudSyncCfg !== 'undefined' && cloudSyncCfg.roomId && cloudSyncCfg.roomId !== DEFAULT_CLOUD_ROOM_ID) {
    params.set('room', cloudSyncCfg.roomId);
  }
  return `${baseUrl}?${params.toString()}`;
}

function copyPersonalSlipLink() {
  const url = getPersonalSlipFormUrl();
  copyToClipboard(url, 'คัดลอกลิงก์ส่งสลิปประจำรหัสของคุณแล้ว! ส่งให้ลูกค้าทาง LINE / เพจ / แชทได้เลย');
}

function openPersonalSlipPreview() {
  window.open(getPersonalSlipFormUrl(), '_blank', 'noopener');
}

function playSlipNotificationChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const playTone = (freq, startOffset, duration) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(0.18, now + startOffset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.02);
    };
    playTone(880, 0, 0.18);
    playTone(1174.66, 0.14, 0.28);
  } catch (e) {}
}

function updateSlipUnreadBadge() {
  const badge = document.getElementById('slipUnreadBadge');
  if (!badge) return;
  const pendingCount = slipList.filter(s => s.status === 'pending').length;
  if (pendingCount > 0) {
    badge.textContent = pendingCount > 99 ? '99+' : String(pendingCount);
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }
}

function showRealtimeSlipAlert(slip) {
  const popup = document.getElementById('realtimeSlipAlertPopup');
  if (!popup || !slip) return;
  const nameEl = document.getElementById('rtSlipAlertCustomer');
  const orderEl = document.getElementById('rtSlipAlertOrder');
  const amtEl = document.getElementById('rtSlipAlertAmount');
  const imgEl = document.getElementById('rtSlipAlertThumb');

  if (nameEl) nameEl.textContent = slip.customerName || 'ลูกค้า';
  if (orderEl) orderEl.textContent = slip.orderTitle || 'แจ้งโอนเงิน';
  if (amtEl) amtEl.textContent = `฿${Number(slip.amount || 0).toLocaleString('th-TH', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
  if (imgEl) {
    if (slip.slipImage) {
      imgEl.src = slip.slipImage;
      imgEl.classList.remove('hidden');
    } else {
      imgEl.classList.add('hidden');
    }
  }

  popup.classList.remove('hidden');
  playSlipNotificationChime();
  clearTimeout(realtimeSlipPopupTimer);
  realtimeSlipPopupTimer = setTimeout(() => {
    popup.classList.add('hidden');
  }, 12000);
}

function dismissRealtimeSlipAlert() {
  document.getElementById('realtimeSlipAlertPopup')?.classList.add('hidden');
}

function normalizeSlipsObject(obj) {
  if (!obj || typeof obj !== 'object') return [];
  return Object.entries(obj)
    .filter(([, val]) => val && typeof val === 'object')
    .map(([id, val]) => ({
      id,
      customerName: val.customerName || 'ไม่ระบุชื่อ',
      orderTitle: val.orderTitle || 'รายการโอนเงิน',
      amount: Number(val.amount) || 0,
      transferAt: val.transferAt || '',
      note: val.note || '',
      slipImage: val.slipImage || '',
      status: val.status || 'pending',
      createdAt: Number(val.createdAt) || 0,
      ledgerRecorded: Boolean(val.ledgerRecorded),
      createdMemberUsername: val.createdMemberUsername || '',
      createdMemberPin: val.createdMemberPin || ''
    }))
    .sort((a, b) => b.createdAt - a.createdAt);
}

function syncSlipsStateFromMap(rawMap, notifyNew = false) {
  const nextList = normalizeSlipsObject(rawMap);
  if (notifyNew && slipInitialLoaded) {
    const newlyArrived = nextList.filter(s => !knownSlipIds.has(s.id) && s.status === 'pending');
    if (newlyArrived.length > 0) {
      showRealtimeSlipAlert(newlyArrived[0]);
    }
  }
  knownSlipIds = new Set(nextList.map(s => s.id));
  slipList = nextList;
  slipInitialLoaded = true;
  updateSlipUnreadBadge();

  const modal = document.getElementById('slipInboxModal');
  if (modal && !modal.classList.contains('hidden')) {
    renderSlipInboxList();
  }
}

async function pullSlipsNow(silent = true) {
  if (typeof isCloudSyncEnabled !== 'function' || !isCloudSyncEnabled()) return false;
  if (typeof currentSession === 'undefined' || !currentSession) return false;
  const acctId = getCurrentCloudAccountId();
  try {
    const url = `${cloudSyncCfg.dbUrl}/dq_rooms/${cloudSyncCfg.roomId}/slips/${acctId}.json`;
    const res = await fetch(url);
    if (!res.ok) return false;
    const data = await res.json();
    syncSlipsStateFromMap(data || {}, !silent);
    return true;
  } catch (e) {
    return false;
  }
}

function stopSlipRealtimeStream() {
  if (slipEventSource) {
    try { slipEventSource.close(); } catch (e) {}
    slipEventSource = null;
  }
  activeSlipStreamAcctId = null;
  slipList = [];
  knownSlipIds = new Set();
  slipInitialLoaded = false;
  updateSlipUnreadBadge();
}

function startSlipRealtimeStream() {
  if (typeof isCloudSyncEnabled !== 'function' || !isCloudSyncEnabled()) return;
  if (typeof currentSession === 'undefined' || !currentSession) return;
  if (typeof EventSource === 'undefined') return;

  const acctId = getCurrentCloudAccountId();
  if (slipEventSource && activeSlipStreamAcctId === acctId) return;

  stopSlipRealtimeStream();
  activeSlipStreamAcctId = acctId;

  try {
    const url = `${cloudSyncCfg.dbUrl}/dq_rooms/${cloudSyncCfg.roomId}/slips/${acctId}.json`;
    slipEventSource = new EventSource(url);
    let rawMap = {};

    slipEventSource.addEventListener('put', (evt) => {
      try {
        const msg = JSON.parse(evt.data);
        if (!msg) return;
        if (msg.path === '/') {
          rawMap = (msg.data && typeof msg.data === 'object') ? msg.data : {};
          syncSlipsStateFromMap(rawMap, slipInitialLoaded);
        } else {
          const parts = msg.path.replace(/^\/+/, '').split('/');
          const slipId = parts[0];
          if (!slipId) return;
          if (parts.length === 1) {
            if (msg.data === null) {
              delete rawMap[slipId];
            } else {
              rawMap[slipId] = msg.data;
            }
          } else if (parts.length === 2 && rawMap[slipId]) {
            rawMap[slipId][parts[1]] = msg.data;
          }
          syncSlipsStateFromMap(rawMap, true);
        }
      } catch (e) {}
    });

    slipEventSource.addEventListener('patch', () => {
      pullSlipsNow(false);
    });
  } catch (e) {
    console.warn('Slip SSE warning:', e);
  }
}

// =========================================================================
// SLIP INBOX MODAL (BACKEND)
// =========================================================================
function openSlipInboxModal() {
  dismissRealtimeSlipAlert();
  const linkInp = document.getElementById('personalSlipLinkInput');
  const acctLabel = document.getElementById('slipInboxAccountLabel');
  if (linkInp) linkInp.value = getPersonalSlipFormUrl();
  if (acctLabel && currentSession) {
    acctLabel.textContent = currentSession.role === 'owner'
      ? `👑 ${currentSession.displayName} (เจ้าของ)`
      : `👤 ${currentSession.displayName} (@${currentSession.username})`;
  }
  document.getElementById('slipInboxModal')?.classList.remove('hidden');
  pullSlipsNow(true).then(() => renderSlipInboxList());
  renderSlipInboxList();
  if (typeof refreshLucideIcons === 'function') refreshLucideIcons();
}

function closeSlipInboxModal() {
  document.getElementById('slipInboxModal')?.classList.add('hidden');
}

function setSlipFilter(status) {
  slipFilterStatus = status;
  renderSlipInboxList();
}

function renderSlipInboxList() {
  const listEl = document.getElementById('slipInboxList');
  const kpiPendingEl = document.getElementById('slipKpiPending');
  const kpiVerifiedEl = document.getElementById('slipKpiVerified');
  const kpiTotalEl = document.getElementById('slipKpiTotal');
  const filterWrap = document.getElementById('slipFilterPills');

  const pendingItems = slipList.filter(s => s.status === 'pending');
  const verifiedItems = slipList.filter(s => s.status === 'verified');
  const pendingSum = pendingItems.reduce((a, b) => a + b.amount, 0);
  const verifiedSum = verifiedItems.reduce((a, b) => a + b.amount, 0);

  if (kpiPendingEl) kpiPendingEl.innerHTML = `${pendingItems.length} ใบ <span class="text-xs font-bold text-amber-700">(฿${pendingSum.toLocaleString('th-TH')})</span>`;
  if (kpiVerifiedEl) kpiVerifiedEl.innerHTML = `${verifiedItems.length} ใบ <span class="text-xs font-bold text-emerald-700">(฿${verifiedSum.toLocaleString('th-TH')})</span>`;
  if (kpiTotalEl) kpiTotalEl.textContent = `${slipList.length} ใบ`;

  if (filterWrap) {
    const pills = [
      { id: 'all', label: `ทั้งหมด (${slipList.length})` },
      { id: 'pending', label: `⏳ รอตรวจ (${pendingItems.length})` },
      { id: 'verified', label: `✅ ยืนยันแล้ว (${verifiedItems.length})` },
      { id: 'rejected', label: `❌ ปฏิเสธ (${slipList.filter(s => s.status === 'rejected').length})` }
    ];
    filterWrap.innerHTML = pills.map(p => `
      <button
        type="button"
        onclick="setSlipFilter('${p.id}')"
        class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${slipFilterStatus === p.id ? 'bg-studio-purple text-white shadow-xs' : 'bg-cream-100 text-zinc-600 hover:bg-purple-50'}"
      >${p.label}</button>
    `).join('');
  }

  if (!listEl) return;
  const filtered = slipFilterStatus === 'all'
    ? slipList
    : slipList.filter(s => s.status === slipFilterStatus);

  if (filtered.length === 0) {
    listEl.innerHTML = `
      <div class="text-center py-10 px-4 bg-cream-50 rounded-2xl border border-dashed border-purple-200">
        <div class="text-3xl mb-2">💸</div>
        <p class="text-sm font-bold text-studio-indigo">ยังไม่มีสลิปในหมวดนี้</p>
        <p class="text-xs text-zinc-500 mt-1">คัดลอกลิงก์ส่งสลิปด้านบนให้ลูกค้า เมื่อลูกค้าส่งสลิปเข้ามาจะเด้งแจ้งเตือนที่นี่แบบเรียลไทม์ทันที!</p>
      </div>
    `;
    return;
  }

  const isOwner = typeof isOwnerUser === 'function' && isOwnerUser();
  listEl.innerHTML = filtered.map(s => {
    const statusBadge = s.status === 'verified'
      ? '<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">✅ ยืนยันรับยอดแล้ว</span>'
      : s.status === 'rejected'
        ? '<span class="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[11px] font-extrabold">❌ ปฏิเสธสลิป</span>'
        : '<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-extrabold animate-pulse">⏳ รอตรวจสอบ</span>';
    const createdText = s.createdAt
      ? new Date(s.createdAt).toLocaleString('th-TH', { dateStyle: 'short', timeStyle: 'short' })
      : '';

    return `
      <div class="bg-white rounded-2xl border ${s.status === 'pending' ? 'border-amber-300 shadow-sm' : 'border-purple-100'} p-3.5 flex flex-col sm:flex-row gap-3.5 items-start">
        <div class="w-full sm:w-28 shrink-0">
          ${s.slipImage ? `
            <button type="button" onclick="openSlipLightbox('${escapeHtml(s.id)}')" class="block w-full rounded-xl overflow-hidden border border-purple-200 hover:ring-2 hover:ring-studio-purple transition-all bg-cream-50">
              <img src="${s.slipImage}" alt="สลิปโอนเงิน" class="w-full h-36 sm:h-32 object-cover" />
              <div class="text-[10px] font-bold text-studio-purple py-1 bg-purple-50 text-center">🔍 กดดูรูปเต็ม</div>
            </button>
          ` : `
            <div class="w-full h-24 rounded-xl bg-cream-100 border border-cream-200 flex items-center justify-center text-xs text-zinc-400">ไม่มีรูปสลิป</div>
          `}
        </div>
        <div class="flex-1 min-w-0 w-full space-y-1.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="font-extrabold text-sm text-studio-indigo">👤 ${escapeHtml(s.customerName)}</span>
              ${statusBadge}
            </div>
            <span class="font-extrabold text-base text-emerald-700">฿${Number(s.amount || 0).toLocaleString('th-TH', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}</span>
          </div>
          <p class="text-xs font-bold text-zinc-700">🛍️ ${escapeHtml(s.orderTitle)}</p>
          <div class="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-zinc-500">
            ${s.transferAt ? `<span>🕒 เวลาโอน: ${escapeHtml(s.transferAt)}</span>` : ''}
            ${createdText ? `<span>📥 ส่งเข้าระบบ: ${escapeHtml(createdText)}</span>` : ''}
          </div>
          ${s.note ? `<p class="text-xs text-zinc-600 bg-cream-50 rounded-xl px-2.5 py-1.5 border border-cream-200">📝 ${escapeHtml(s.note)}</p>` : ''}

          <div class="flex flex-wrap items-center gap-1.5 pt-1.5">
            ${isOwner && !s.createdMemberUsername ? `
              <button type="button" onclick="verifySlipAndCreateMember('${escapeHtml(s.id)}')" class="px-3 py-1.5 rounded-xl bg-gradient-to-r from-studio-purple to-purple-700 hover:opacity-95 text-white text-xs font-extrabold shadow-xs">
                ✨ ยืนยันสลิป & สร้างรหัสสมาชิกเลย
              </button>
            ` : ''}
            ${s.status !== 'verified' ? `
              <button type="button" onclick="updateSlipStatus('${escapeHtml(s.id)}', 'verified')" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs">
                ✅ ยืนยันรับยอด
              </button>
            ` : ''}
            ${isOwner && s.status === 'verified' && !s.ledgerRecorded ? `
              <button type="button" onclick="recordSlipToDailyLedger('${escapeHtml(s.id)}')" class="px-3 py-1.5 rounded-xl bg-amber-300 hover:bg-amber-200 text-studio-black text-xs font-extrabold">
                💰 ลงบัญชีรายวัน 33.48M
              </button>
            ` : ''}
            ${s.ledgerRecorded ? `<span class="text-[11px] font-bold text-emerald-700 px-2">✓ ลงบัญชีรายวันแล้ว</span>` : ''}
            ${s.status !== 'rejected' ? `
              <button type="button" onclick="updateSlipStatus('${escapeHtml(s.id)}', 'rejected')" class="px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold">
                ❌ ปฏิเสธ
              </button>
            ` : ''}
            <button type="button" onclick="deleteSlipItem('${escapeHtml(s.id)}')" class="px-2.5 py-1.5 rounded-xl bg-cream-100 hover:bg-rose-50 text-zinc-500 hover:text-rose-600 text-xs font-bold ml-auto">
              🗑️ ลบ
            </button>
          </div>
          ${s.createdMemberUsername ? `
            <div class="mt-2 p-2.5 rounded-xl bg-purple-50 border border-purple-200 flex flex-wrap items-center justify-between gap-2">
              <div class="text-xs text-studio-indigo">
                <span class="font-extrabold text-studio-purple">🎉 สร้างรหัสสมาชิกแล้ว:</span>
                <span class="font-mono font-bold ml-1">ผู้ใช้: ${escapeHtml(s.createdMemberUsername)}</span>
                <span class="mx-1 text-zinc-400">|</span>
                <span class="font-mono font-bold">รหัสผ่าน: ${escapeHtml(s.createdMemberPin)}</span>
              </div>
              <button type="button" onclick="copySlipMemberWelcomeMessage('${escapeHtml(s.id)}')" class="px-3 py-1.5 rounded-xl bg-amber-300 hover:bg-amber-200 text-studio-black text-xs font-extrabold shadow-xs">
                📋 ก๊อปข้อความส่งลูกค้า
              </button>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');
}

function openSlipLightbox(slipId) {
  const slip = slipList.find(s => s.id === slipId);
  if (!slip || !slip.slipImage) return;
  const img = document.getElementById('slipLightboxImage');
  const cap = document.getElementById('slipLightboxCaption');
  if (img) img.src = slip.slipImage;
  if (cap) cap.textContent = `${slip.customerName} • ${slip.orderTitle} • ฿${Number(slip.amount || 0).toLocaleString('th-TH')}`;
  document.getElementById('slipLightboxModal')?.classList.remove('hidden');
}

function closeSlipLightbox() {
  document.getElementById('slipLightboxModal')?.classList.add('hidden');
}

async function updateSlipStatus(slipId, newStatus) {
  if (!isCloudSyncEnabled()) return;
  const acctId = getCurrentCloudAccountId();
  try {
    const url = `${cloudSyncCfg.dbUrl}/dq_rooms/${cloudSyncCfg.roomId}/slips/${acctId}/${slipId}/status.json`;
    const res = await fetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newStatus)
    });
    if (res.ok) {
      const target = slipList.find(s => s.id === slipId);
      if (target) target.status = newStatus;
      updateSlipUnreadBadge();
      renderSlipInboxList();
      showToast(newStatus === 'verified' ? '✅ ยืนยันรับยอดสลิปเรียบร้อย!' : 'อัปเดตสถานะสลิปแล้ว');
    }
  } catch (e) {
    showToast('อัปเดตสถานะไม่สำเร็จ กรุณาลองใหม่');
  }
}

async function recordSlipToDailyLedger(slipId) {
  const slip = slipList.find(s => s.id === slipId);
  if (!slip) return;
  if (typeof retirementState !== 'undefined' && retirementState) {
    if (!Array.isArray(retirementState.dailyLedger)) retirementState.dailyLedger = [];
    const todayIso = new Date().toISOString().slice(0, 10);
    retirementState.dailyLedger.unshift({
      id: 'slip_' + Date.now(),
      date: todayIso,
      category: 'content',
      note: `สลิปลูกค้า: ${slip.customerName} (${slip.orderTitle})`,
      amount: Number(slip.amount) || 0
    });
    if (typeof saveRetirementState === 'function') saveRetirementState();
  }
  if (isCloudSyncEnabled()) {
    const acctId = getCurrentCloudAccountId();
    try {
      await fetch(`${cloudSyncCfg.dbUrl}/dq_rooms/${cloudSyncCfg.roomId}/slips/${acctId}/${slipId}/ledgerRecorded.json`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(true)
      });
    } catch (e) {}
  }
  slip.ledgerRecorded = true;
  renderSlipInboxList();
  showToast(`💰 บันทึกยอด ฿${Number(slip.amount).toLocaleString('th-TH')} ลงบัญชีรายวันเรียบร้อย!`);
}

async function deleteSlipItem(slipId) {
  if (!confirm('ต้องการลบสลิปรายการนี้ใช่หรือไม่?')) return;
  if (!isCloudSyncEnabled()) return;
  const acctId = getCurrentCloudAccountId();
  try {
    const res = await fetch(`${cloudSyncCfg.dbUrl}/dq_rooms/${cloudSyncCfg.roomId}/slips/${acctId}/${slipId}.json`, {
      method: 'DELETE'
    });
    if (res.ok) {
      slipList = slipList.filter(s => s.id !== slipId);
      updateSlipUnreadBadge();
      renderSlipInboxList();
      showToast('ลบรายการสลิปแล้ว');
    }
  } catch (e) {
    showToast('ลบไม่สำเร็จ กรุณาลองใหม่');
  }
}

// =========================================================================
// 1-CLICK: VERIFY SLIP + CREATE MEMBER ACCOUNT + COPY WELCOME MESSAGE
// =========================================================================
function buildMemberWelcomeText(displayName, username, pin) {
  const appUrl = window.location.origin + window.location.pathname;
  return [
    `🎉 ยืนยันการโอนเงินเรียบร้อยแล้วค่ะ คุณ${displayName}!`,
    `ยินดีต้อนรับเข้าสู่ Creator Studio DAILY QUEEN 🌙✨`,
    ``,
    `🌐 ลิงก์เข้าใช้งาน (เปิดได้ทั้งมือถือ แท็บเล็ต และคอม):`,
    appUrl,
    ``,
    `👤 ชื่อผู้ใช้ (แท็บ "สมาชิก"): ${username}`,
    `🔑 รหัสผ่านเข้าใช้งาน: ${pin}`,
    ``,
    `💡 วิธีเข้าใช้งาน:`,
    `1. กดเปิดลิงก์ด้านบน แล้วเลือกแท็บ "สมาชิก"`,
    `2. กรอกชื่อผู้ใช้และรหัสผ่านด้านบนเพื่อเข้าสู่ระบบ`,
    `3. สามารถเปลี่ยนรหัสผ่านเองได้หลังเข้าสู่ระบบ และข้อมูลจะซิงก์ตรงกันทุกเครื่องแบบเรียลไทม์ค่ะ ✨`
  ].join('\n');
}

function generateUniqueMemberUsername(customerName) {
  const existing = new Set((authConfig.members || []).map(m => String(m.username || '').toLowerCase()));
  const asciiBase = String(customerName || '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 10);
  const prefix = asciiBase.length >= 3 ? asciiBase : 'dq';
  for (let i = 0; i < 30; i++) {
    const suffix = String(Math.floor(100 + Math.random() * 900));
    const candidate = `${prefix}${suffix}`;
    if (!existing.has(candidate)) return candidate;
  }
  return `dq${Date.now().toString().slice(-5)}`;
}

function generateEasyMemberPin() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

async function verifySlipAndCreateMember(slipId) {
  if (typeof isOwnerUser !== 'function' || !isOwnerUser()) {
    showToast('เฉพาะเจ้าของเท่านั้นที่สร้างรหัสสมาชิกได้');
    return;
  }
  const slip = slipList.find(s => s.id === slipId);
  if (!slip) return;

  const displayName = (slip.customerName || 'ลูกค้า VIP').trim();
  const username = generateUniqueMemberUsername(displayName);
  const pin = generateEasyMemberPin();

  // 1. Add member to authConfig and sync to cloud immediately
  if (!Array.isArray(authConfig.members)) authConfig.members = [];
  const newMember = {
    id: 'mem_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
    displayName,
    username,
    pin,
    active: true,
    createdAt: new Date().toISOString()
  };
  authConfig.members.push(newMember);
  if (typeof saveAuthConfig === 'function') saveAuthConfig();
  if (typeof pushAuthToCloud === 'function') await pushAuthToCloud();

  // 2. Mark slip verified + store created member credentials on the slip record
  slip.status = 'verified';
  slip.createdMemberUsername = username;
  slip.createdMemberPin = pin;

  if (typeof isCloudSyncEnabled === 'function' && isCloudSyncEnabled()) {
    const acctId = getCurrentCloudAccountId();
    try {
      await fetch(`${cloudSyncCfg.dbUrl}/dq_rooms/${cloudSyncCfg.roomId}/slips/${acctId}/${slipId}.json`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'verified',
          createdMemberUsername: username,
          createdMemberPin: pin
        })
      });
    } catch (e) {}
  }

  updateSlipUnreadBadge();
  renderSlipInboxList();

  // 3. Copy ready-to-send welcome message directly to clipboard
  const msg = buildMemberWelcomeText(displayName, username, pin);
  copyToClipboard(msg, `✨ ยืนยันสลิป & สร้างรหัส "${username}" แล้ว! คัดลอกข้อความพร้อมส่งให้ลูกค้าในแชทได้เลย`);
}

function copySlipMemberWelcomeMessage(slipId) {
  const slip = slipList.find(s => s.id === slipId);
  if (!slip || !slip.createdMemberUsername) return;
  const msg = buildMemberWelcomeText(slip.customerName || 'ลูกค้า', slip.createdMemberUsername, slip.createdMemberPin || '');
  copyToClipboard(msg, `📋 คัดลอกข้อความส่งรหัสให้ "${slip.customerName}" แล้ว! กดวางส่งใน LINE / แชทได้เลย`);
}

// =========================================================================
// CUSTOMER PUBLIC SLIP SUBMISSION MODE (?slip=<acctId>&name=<displayName>)
// =========================================================================
function compressSlipImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 960;
        let w = img.width;
        let h = img.height;
        if (w > maxSide || h > maxSide) {
          const ratio = Math.min(maxSide / w, maxSide / h);
          w = Math.round(w * ratio);
          h = Math.round(h * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.onerror = () => reject(new Error('ไม่สามารถอ่านรูปภาพได้'));
      img.src = ev.target.result;
    };
    reader.onerror = () => reject(new Error('ไม่สามารถเปิดไฟล์ได้'));
    reader.readAsDataURL(file);
  });
}

async function handleCustomerSlipFileChange(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const preview = document.getElementById('custSlipPreviewImg');
  const placeholder = document.getElementById('custSlipUploadPlaceholder');
  try {
    customerCompressedSlipDataUrl = await compressSlipImageFile(file);
    if (preview) {
      preview.src = customerCompressedSlipDataUrl;
      preview.classList.remove('hidden');
    }
    if (placeholder) placeholder.classList.add('hidden');
  } catch (err) {
    alert('ไม่สามารถอ่านไฟล์รูปสลิปได้ กรุณาลองเลือกรูปใหม่อีกครั้ง');
  }
}

async function handleCustomerSlipFormSubmit(e) {
  e.preventDefault();
  const params = new URLSearchParams(window.location.search);
  const targetAcctId = (params.get('slip') || 'owner').replace(/[^a-zA-Z0-9_-]/g, '') || 'owner';
  const targetRoom = (params.get('room') || cloudSyncCfg.roomId || DEFAULT_CLOUD_ROOM_ID).replace(/[^a-zA-Z0-9_-]/g, '');

  const customerName = (document.getElementById('custSlipNameInput')?.value || '').trim();
  const orderTitle = (document.getElementById('custSlipOrderInput')?.value || '').trim();
  const amount = Number(document.getElementById('custSlipAmountInput')?.value || 0);
  const transferAt = (document.getElementById('custSlipTimeInput')?.value || '').trim();
  const note = (document.getElementById('custSlipNoteInput')?.value || '').trim();
  const submitBtn = document.getElementById('custSlipSubmitBtn');
  const errBox = document.getElementById('custSlipErrorBox');

  if (errBox) errBox.classList.add('hidden');

  if (!customerName || !orderTitle || !(amount > 0)) {
    if (errBox) {
      errBox.textContent = 'กรุณากรอกชื่อลูกค้า รายการสั่งซื้อ และยอดโอนให้ครบถ้วน';
      errBox.classList.remove('hidden');
    }
    return;
  }

  if (!customerCompressedSlipDataUrl) {
    if (errBox) {
      errBox.textContent = 'กรุณาแนบรูปสลิปการโอนเงินก่อนกดส่ง';
      errBox.classList.remove('hidden');
    }
    return;
  }

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = '⏳ กำลังส่งสลิปเข้าหลังบ้าน...';
  }

  try {
    if (typeof resolveWorkingCloudDbUrl === 'function' && !cloudDbReachable) {
      await resolveWorkingCloudDbUrl();
    }
    const dbUrl = cloudSyncCfg.dbUrl || DEFAULT_CLOUD_DB_URL;
    const url = `${dbUrl}/dq_rooms/${targetRoom}/slips/${targetAcctId}.json`;
    const payload = {
      customerName,
      orderTitle,
      amount,
      transferAt,
      note,
      slipImage: customerCompressedSlipDataUrl,
      status: 'pending',
      createdAt: Date.now(),
      ledgerRecorded: false
    };

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    document.getElementById('custSlipFormCard')?.classList.add('hidden');
    const receipt = document.getElementById('custSlipSuccessCard');
    const summaryEl = document.getElementById('custSlipSuccessSummary');
    if (summaryEl) {
      summaryEl.innerHTML = `
        <div><strong>ผู้โอน:</strong> ${escapeHtml(customerName)}</div>
        <div><strong>รายการ:</strong> ${escapeHtml(orderTitle)}</div>
        <div><strong>ยอดโอน:</strong> ฿${amount.toLocaleString('th-TH', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}</div>
        ${transferAt ? `<div><strong>เวลาโอน:</strong> ${escapeHtml(transferAt)}</div>` : ''}
      `;
    }
    if (receipt) receipt.classList.remove('hidden');
  } catch (err) {
    if (errBox) {
      errBox.textContent = 'ส่งสลิปไม่สำเร็จ (ระบบคลาวด์ยังไม่ได้เปิดใช้งานฐานข้อมูล หรือสัญญาณอินเทอร์เน็ตขัดข้อง กรุณาลองใหม่อีกครั้ง)';
      errBox.classList.remove('hidden');
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = '📤 ส่งสลิปแจ้งโอนเงิน';
    }
  }
}

function resetCustomerSlipForm() {
  customerCompressedSlipDataUrl = '';
  document.getElementById('custSlipForm')?.reset();
  document.getElementById('custSlipPreviewImg')?.classList.add('hidden');
  document.getElementById('custSlipUploadPlaceholder')?.classList.remove('hidden');
  document.getElementById('custSlipSuccessCard')?.classList.add('hidden');
  document.getElementById('custSlipFormCard')?.classList.remove('hidden');
  const timeInp = document.getElementById('custSlipTimeInput');
  if (timeInp) {
    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    timeInp.value = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
  }
}

function initCustomerSlipPublicModeIfRequested() {
  try {
    const params = new URLSearchParams(window.location.search);
    const slipAcct = params.get('slip');
    if (!slipAcct) return false;

    const targetName = params.get('name') || (slipAcct === 'owner' ? 'เจ้าของ (DAILY QUEEN)' : 'สมาชิก DAILY QUEEN');
    document.getElementById('authLoginOverlay')?.classList.add('hidden');
    document.querySelector('header')?.classList.add('hidden');
    document.querySelector('main')?.classList.add('hidden');
    document.getElementById('mascotCompanionWidget')?.classList.add('hidden');

    const page = document.getElementById('customerSlipPublicPage');
    const recipientEl = document.getElementById('custSlipRecipientName');
    const timeInp = document.getElementById('custSlipTimeInput');
    if (recipientEl) recipientEl.textContent = targetName;
    if (timeInp) {
      const now = new Date();
      const pad = n => String(n).padStart(2, '0');
      timeInp.value = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
    }
    if (page) page.classList.remove('hidden');
    return true;
  } catch (e) {
    return false;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initCustomerSlipPublicModeIfRequested();
});

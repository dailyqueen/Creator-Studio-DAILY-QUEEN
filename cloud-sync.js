// =========================================================================
// Creator Studio DAILY QUEEN — Real-Time Cross-Device Cloud Sync Engine
// Auto-connects to dedicated Firebase Realtime Database (creator-studio-dq-live)
// Syncs authConfig (Owner & Members) + Per-Account Projects, Analytics,
// Retirement, Image Library & Real-Time Customer Slips across ALL devices via SSE
// =========================================================================

const CLOUD_CFG_STORAGE_KEY = 'creator_studio_dq_cloud_cfg_v2';
const DEFAULT_CLOUD_DB_URL = 'https://creator-studio-dq-live-default-rtdb.asia-southeast1.firebasedatabase.app';
const FALLBACK_CLOUD_DB_URL = 'https://creator-studio-dq-live-default-rtdb.firebaseio.com';
const DEFAULT_CLOUD_ROOM_ID = 'daily-queen-main';
const CLOUD_CLIENT_ID = 'dq_' + Math.random().toString(36).slice(2, 10) + '_' + Date.now().toString(36);

let cloudSyncCfg = {
  dbUrl: DEFAULT_CLOUD_DB_URL,
  roomId: DEFAULT_CLOUD_ROOM_ID,
  lastSyncAt: '',
  disabledByUser: false
};

let cloudPushTimer = null;
let cloudIsPulling = false;
let cloudDbReachable = false;

// Active Server-Sent Events (SSE) streams for instant real-time updates
let authEventSource = null;
let accountEventSource = null;
let activeAccountStreamId = null;

function loadCloudSyncConfig() {
  try {
    const raw = localStorage.getItem(CLOUD_CFG_STORAGE_KEY) || localStorage.getItem('creator_studio_dq_cloud_cfg_v1');
    if (raw) {
      const parsed = JSON.parse(raw);
      const savedUrl = (parsed.dbUrl || '').replace(/\/+$/, '');
      cloudSyncCfg = {
        dbUrl: parsed.disabledByUser ? '' : (savedUrl || DEFAULT_CLOUD_DB_URL),
        roomId: (parsed.roomId || DEFAULT_CLOUD_ROOM_ID).replace(/[^a-zA-Z0-9_-]/g, '') || DEFAULT_CLOUD_ROOM_ID,
        lastSyncAt: parsed.lastSyncAt || '',
        disabledByUser: Boolean(parsed.disabledByUser)
      };
    } else {
      cloudSyncCfg = {
        dbUrl: DEFAULT_CLOUD_DB_URL,
        roomId: DEFAULT_CLOUD_ROOM_ID,
        lastSyncAt: '',
        disabledByUser: false
      };
    }
  } catch (e) {
    cloudSyncCfg = {
      dbUrl: DEFAULT_CLOUD_DB_URL,
      roomId: DEFAULT_CLOUD_ROOM_ID,
      lastSyncAt: '',
      disabledByUser: false
    };
  }
}

function saveCloudSyncConfig() {
  try {
    localStorage.setItem(CLOUD_CFG_STORAGE_KEY, JSON.stringify(cloudSyncCfg));
  } catch (e) {}
}

function isCloudSyncEnabled() {
  return Boolean(
    !cloudSyncCfg.disabledByUser &&
    cloudSyncCfg.dbUrl &&
    /^https:\/\/.+(firebaseio\.com|firebasedatabase\.app)/i.test(cloudSyncCfg.dbUrl) &&
    cloudSyncCfg.roomId
  );
}

function getCurrentCloudAccountId() {
  if (typeof currentSession !== 'undefined' && currentSession && currentSession.role === 'member' && currentSession.userId) {
    return `member_${currentSession.userId}`;
  }
  return 'owner';
}

function updateCloudSyncBadgeUI(stateText, isConnected) {
  const btn = document.getElementById('cloudSyncStatusBtn');
  const txt = document.getElementById('cloudSyncStatusText');
  if (!btn || !txt) return;
  if (isConnected) {
    btn.className = 'inline-flex items-center gap-1 px-2.5 py-2 text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-xl transition-colors whitespace-nowrap';
    txt.textContent = stateText || 'เรียลไทม์ ✓';
  } else {
    btn.className = 'inline-flex items-center gap-1 px-2.5 py-2 text-xs font-bold text-studio-indigo hover:text-studio-purple bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-xl transition-colors whitespace-nowrap';
    txt.textContent = stateText || 'คลาวด์';
  }
}

// Auto-probe Singapore vs US region URL if default DB hasn't responded yet
async function resolveWorkingCloudDbUrl() {
  if (!isCloudSyncEnabled()) return false;
  const candidates = [cloudSyncCfg.dbUrl];
  if (cloudSyncCfg.dbUrl === DEFAULT_CLOUD_DB_URL) {
    candidates.push(FALLBACK_CLOUD_DB_URL);
  }
  for (const url of candidates) {
    try {
      const res = await fetch(`${url}/dq_rooms/${cloudSyncCfg.roomId}/_ping.json`, { method: 'GET' });
      if (res.ok) {
        if (cloudSyncCfg.dbUrl !== url) {
          cloudSyncCfg.dbUrl = url;
          saveCloudSyncConfig();
        }
        cloudDbReachable = true;
        return true;
      }
    } catch (e) {}
  }
  cloudDbReachable = false;
  return false;
}

function openCloudSyncModal() {
  const urlInp = document.getElementById('cloudDbUrlInput');
  const roomInp = document.getElementById('cloudRoomIdInput');
  const banner = document.getElementById('cloudSyncStateBanner');
  if (urlInp) urlInp.value = cloudSyncCfg.dbUrl || DEFAULT_CLOUD_DB_URL;
  if (roomInp) roomInp.value = cloudSyncCfg.roomId || DEFAULT_CLOUD_ROOM_ID;

  if (banner) {
    if (isCloudSyncEnabled() && cloudDbReachable) {
      banner.className = 'rounded-2xl p-3.5 border text-xs font-bold bg-emerald-50 border-emerald-200 text-emerald-800';
      banner.textContent = `🟢 เชื่อมต่อคลาวด์เรียลไทม์แล้ว (ห้อง: ${cloudSyncCfg.roomId})${cloudSyncCfg.lastSyncAt ? ` • ซิงก์ล่าสุด ${cloudSyncCfg.lastSyncAt}` : ''} — ทุกเครื่องซิงก์ตรงกันทันที`;
    } else if (isCloudSyncEnabled()) {
      banner.className = 'rounded-2xl p-3.5 border text-xs font-bold bg-amber-50 border-amber-200 text-amber-900';
      banner.textContent = '⏳ ตั้งค่า URL คลาวด์ไว้แล้ว แต่ฐานข้อมูล Firebase ยังไม่เปิดรับการเชื่อมต่อ (กรุณาเปิด Create Database ใน Firebase Console หรือตรวจสอบสิทธิ์ .read/.write)';
    } else {
      banner.className = 'rounded-2xl p-3.5 border text-xs font-bold bg-amber-50 border-amber-200 text-amber-900';
      banner.textContent = '📱 ขณะนี้ทำงานแบบออฟไลน์ในเครื่องนี้ — ใส่ Firebase Realtime Database URL ด้านล่างเพื่อให้ทุกเครื่องซิงก์ข้อมูลตรงกันแบบเรียลไทม์';
    }
  }

  document.getElementById('cloudSyncModal')?.classList.remove('hidden');
  if (typeof refreshLucideIcons === 'function') refreshLucideIcons();
}

function closeCloudSyncModal() {
  document.getElementById('cloudSyncModal')?.classList.add('hidden');
}

async function handleSaveCloudSyncConfig(e) {
  e.preventDefault();
  const dbUrl = (document.getElementById('cloudDbUrlInput')?.value || '').trim().replace(/\/+$/, '');
  const roomId = (document.getElementById('cloudRoomIdInput')?.value || DEFAULT_CLOUD_ROOM_ID).trim().replace(/[^a-zA-Z0-9_-]/g, '') || DEFAULT_CLOUD_ROOM_ID;

  if (!dbUrl) {
    cloudSyncCfg.dbUrl = '';
    cloudSyncCfg.disabledByUser = true;
    cloudDbReachable = false;
    stopRealtimeStreams();
    saveCloudSyncConfig();
    updateCloudSyncBadgeUI('คลาวด์', false);
    closeCloudSyncModal();
    showToast('ปิดการซิงก์คลาวด์แล้ว (กลับไปเก็บเฉพาะในเครื่องนี้)');
    return;
  }

  if (!/^https:\/\/.+(firebaseio\.com|firebasedatabase\.app)/i.test(dbUrl)) {
    showToast('กรุณาใส่ Firebase Realtime Database URL ที่ถูกต้อง (https://...firebasedatabase.app)');
    return;
  }

  cloudSyncCfg.dbUrl = dbUrl;
  cloudSyncCfg.roomId = roomId;
  cloudSyncCfg.disabledByUser = false;
  saveCloudSyncConfig();

  showToast('☁️ กำลังเชื่อมต่อและซิงก์ข้อมูลแบบเรียลไทม์...');
  const reachable = await resolveWorkingCloudDbUrl();
  if (!reachable) {
    updateCloudSyncBadgeUI('รอเปิด DB', false);
    showToast('เชื่อมต่อฐานข้อมูลไม่ได้ กรุณาตรวจสอบว่ากด Create Database และเปิดสิทธิ์ใน Firebase แล้ว');
    return;
  }

  const ok = await pushAllToCloudNow(true);
  if (ok) {
    startRealtimeStreams();
    if (typeof startSlipRealtimeStream === 'function') startSlipRealtimeStream();
    closeCloudSyncModal();
    showToast('☁️ เชื่อมต่อคลาวด์เรียลไทม์สำเร็จ! ทุกเครื่องซิงก์ตรงกันทันที');
  } else {
    showToast('เชื่อมต่อไม่สำเร็จ กรุณาตรวจสอบสิทธิ์การอ่าน/เขียนของ Firebase');
  }
}

function copyCloudConnectLink() {
  if (!isCloudSyncEnabled()) {
    showToast('กรุณาใส่ Firebase URL และกด "เชื่อมต่อ & ซิงก์เลย" ก่อนคัดลอกลิงก์');
    return;
  }
  const payload = { dbUrl: cloudSyncCfg.dbUrl, roomId: cloudSyncCfg.roomId };
  const encoded = encodeBase64Unicode(JSON.stringify(payload));
  const baseUrl = window.location.origin + window.location.pathname;
  const connectUrl = `${baseUrl}?dq_cloud=${encodeURIComponent(encoded)}`;
  copyToClipboard(connectUrl, 'คัดลอกลิงก์เชื่อมอุปกรณ์อื่นแล้ว! ส่งเปิดบนมือถือ แท็บเล็ต หรือคอมเครื่องอื่นได้เลย');
}

function processCloudConnectFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('dq_cloud');
    if (!raw) return false;
    const decoded = JSON.parse(decodeBase64Unicode(raw));
    if (decoded?.dbUrl && decoded?.roomId) {
      cloudSyncCfg.dbUrl = String(decoded.dbUrl).replace(/\/+$/, '');
      cloudSyncCfg.roomId = String(decoded.roomId).replace(/[^a-zA-Z0-9_-]/g, '') || DEFAULT_CLOUD_ROOM_ID;
      cloudSyncCfg.disabledByUser = false;
      saveCloudSyncConfig();
      const cleanUrl = window.location.origin + window.location.pathname;
      window.history.replaceState({}, document.title, cleanUrl);
      return true;
    }
  } catch (err) {
    console.warn('Cloud link decode warning:', err);
  }
  return false;
}

// =========================================================================
// PUSH & PULL FUNCTIONS
// =========================================================================
async function pushAuthToCloud() {
  if (!isCloudSyncEnabled() || cloudIsPulling) return false;
  try {
    const url = `${cloudSyncCfg.dbUrl}/dq_rooms/${cloudSyncCfg.roomId}/auth.json`;
    const res = await fetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...authConfig,
        updatedAt: Date.now(),
        clientId: CLOUD_CLIENT_ID
      })
    });
    if (res.ok) cloudDbReachable = true;
    return res.ok;
  } catch (e) {
    return false;
  }
}

async function pushAccountDataToCloud() {
  if (!isCloudSyncEnabled() || cloudIsPulling) return false;
  if (typeof currentSession === 'undefined' || !currentSession) return false;
  const acctId = getCurrentCloudAccountId();
  try {
    updateCloudSyncBadgeUI('กำลังซิงก์...', true);
    const url = `${cloudSyncCfg.dbUrl}/dq_rooms/${cloudSyncCfg.roomId}/accounts/${acctId}.json`;
    const payload = {
      projects: typeof projects !== 'undefined' ? projects : [],
      retirementState: typeof retirementState !== 'undefined' ? retirementState : {},
      analyticsHistory: typeof analyticsHistory !== 'undefined' ? analyticsHistory : {},
      updatedAt: Date.now(),
      clientId: CLOUD_CLIENT_ID
    };
    const res = await fetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      cloudDbReachable = true;
      cloudSyncCfg.lastSyncAt = new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
      saveCloudSyncConfig();
      updateCloudSyncBadgeUI(`เรียลไทม์ ${cloudSyncCfg.lastSyncAt}`, true);
      return true;
    }
  } catch (e) {
    console.warn('Cloud push warning:', e);
  }
  updateCloudSyncBadgeUI('รอซิงก์', false);
  return false;
}

async function pushAllToCloudNow(includeAuth = true) {
  if (!isCloudSyncEnabled()) return false;
  let ok1 = true;
  if (includeAuth) ok1 = await pushAuthToCloud();
  const ok2 = currentSession ? await pushAccountDataToCloud() : true;
  return ok1 && ok2;
}

function scheduleCloudPush(includeAuth = false) {
  if (!isCloudSyncEnabled() || cloudIsPulling) return;
  clearTimeout(cloudPushTimer);
  cloudPushTimer = setTimeout(() => {
    pushAllToCloudNow(includeAuth);
  }, 600);
}

function applyRemoteAuthPayload(data) {
  if (!data || typeof data !== 'object' || !data.ownerPin) return false;
  if (data.clientId && data.clientId === CLOUD_CLIENT_ID) return false;
  cloudIsPulling = true;
  authConfig = {
    ownerName: data.ownerName || 'เจ้าของ (DAILY QUEEN)',
    ownerPin: String(data.ownerPin || '1234'),
    members: Array.isArray(data.members) ? data.members : []
  };
  saveAuthConfig();
  cloudIsPulling = false;
  if (typeof renderQuickMemberChips === 'function') renderQuickMemberChips();
  if (typeof renderMemberManagerList === 'function') {
    const mm = document.getElementById('memberManagerModal');
    if (mm && !mm.classList.contains('hidden')) renderMemberManagerList();
  }
  return true;
}

function applyRemoteAccountPayload(data, showNotice = false) {
  if (!data || typeof data !== 'object') return false;
  if (data.clientId && data.clientId === CLOUD_CLIENT_ID) return false;

  if (typeof hasUnsavedEdits !== 'undefined' && hasUnsavedEdits) {
    if (showNotice && typeof showToast === 'function') {
      showToast('☁️ มีการแก้ไขใหม่จากเครื่องอื่น (กดบันทึกงานนี้ก่อนเพื่อซิงก์ต่อ)');
    }
    return false;
  }

  cloudIsPulling = true;
  if (Array.isArray(data.projects) && data.projects.length > 0) {
    projects = data.projects;
    saveProjects();
  }
  if (data.retirementState && typeof data.retirementState === 'object') {
    retirementState = { ...structuredClone(DEFAULT_RETIREMENT_STATE), ...data.retirementState };
    saveRetirementState();
  }
  if (data.analyticsHistory && typeof data.analyticsHistory === 'object') {
    analyticsHistory = { ...analyticsHistory, ...data.analyticsHistory };
    saveAnalyticsHistory();
  }
  cloudIsPulling = false;

  if (typeof renderCurrentView === 'function') renderCurrentView();
  cloudSyncCfg.lastSyncAt = new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
  saveCloudSyncConfig();
  updateCloudSyncBadgeUI(`เรียลไทม์ ${cloudSyncCfg.lastSyncAt}`, true);
  if (showNotice && typeof showToast === 'function') {
    showToast('☁️ ซิงก์ข้อมูลล่าสุดจากอุปกรณ์อื่นแล้ว!');
  }
  return true;
}

async function pullAuthFromCloud() {
  if (!isCloudSyncEnabled()) return false;
  try {
    const url = `${cloudSyncCfg.dbUrl}/dq_rooms/${cloudSyncCfg.roomId}/auth.json`;
    const res = await fetch(url);
    if (!res.ok) return false;
    cloudDbReachable = true;
    const data = await res.json();
    if (data && typeof data === 'object' && data.ownerPin) {
      applyRemoteAuthPayload({ ...data, clientId: 'initial_pull' });
      return true;
    } else if (data === null) {
      // First time ever on a brand-new database: seed owner auth so members can log in
      await pushAuthToCloud();
      return true;
    }
  } catch (e) {
    cloudIsPulling = false;
  }
  return false;
}

async function pullFromCloudNow(silent = false) {
  if (!isCloudSyncEnabled()) {
    if (!silent) showToast('ยังไม่ได้เชื่อมต่อ Firebase URL');
    return false;
  }
  try {
    updateCloudSyncBadgeUI('กำลังดึง...', true);
    await pullAuthFromCloud();
    if (!currentSession) {
      updateCloudSyncBadgeUI(cloudDbReachable ? 'เรียลไทม์ ✓' : 'รอเปิด DB', cloudDbReachable);
      return cloudDbReachable;
    }
    const acctId = getCurrentCloudAccountId();
    const url = `${cloudSyncCfg.dbUrl}/dq_rooms/${cloudSyncCfg.roomId}/accounts/${acctId}.json`;
    const res = await fetch(url);
    if (res.ok) {
      cloudDbReachable = true;
      const data = await res.json();
      if (data && typeof data === 'object') {
        applyRemoteAccountPayload({ ...data, clientId: 'initial_pull' }, false);
      } else if (data === null) {
        // First time this account connects to cloud -> seed current local data up
        await pushAccountDataToCloud();
      }
      cloudSyncCfg.lastSyncAt = new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
      saveCloudSyncConfig();
      updateCloudSyncBadgeUI(`เรียลไทม์ ${cloudSyncCfg.lastSyncAt}`, true);
      if (!silent) showToast('☁️ ดึงข้อมูลล่าสุดจากคลาวด์เรียบร้อย!');
      return true;
    }
  } catch (e) {
    cloudIsPulling = false;
    console.warn('Cloud pull warning:', e);
  }
  updateCloudSyncBadgeUI('รอเปิด DB', false);
  return false;
}

// =========================================================================
// REAL-TIME SSE (EventSource) STREAMING ACROSS ALL DEVICES
// =========================================================================
function stopRealtimeStreams() {
  if (authEventSource) {
    try { authEventSource.close(); } catch (e) {}
    authEventSource = null;
  }
  if (accountEventSource) {
    try { accountEventSource.close(); } catch (e) {}
    accountEventSource = null;
    activeAccountStreamId = null;
  }
}

function startAuthRealtimeStream() {
  if (!isCloudSyncEnabled() || typeof EventSource === 'undefined') return;
  if (authEventSource) {
    try { authEventSource.close(); } catch (e) {}
  }
  try {
    const url = `${cloudSyncCfg.dbUrl}/dq_rooms/${cloudSyncCfg.roomId}/auth.json`;
    authEventSource = new EventSource(url);
    authEventSource.addEventListener('put', (evt) => {
      try {
        const msg = JSON.parse(evt.data);
        if (msg && msg.path === '/' && msg.data) {
          applyRemoteAuthPayload(msg.data);
        } else if (msg && msg.path && msg.path !== '/') {
          pullAuthFromCloud();
        }
      } catch (e) {}
    });
  } catch (e) {
    console.warn('Auth SSE warning:', e);
  }
}

function startAccountRealtimeStream() {
  if (!isCloudSyncEnabled() || typeof EventSource === 'undefined') return;
  if (typeof currentSession === 'undefined' || !currentSession) return;

  const acctId = getCurrentCloudAccountId();
  if (accountEventSource && activeAccountStreamId === acctId) return;

  if (accountEventSource) {
    try { accountEventSource.close(); } catch (e) {}
    accountEventSource = null;
  }

  activeAccountStreamId = acctId;
  let isFirstPacket = true;
  try {
    const url = `${cloudSyncCfg.dbUrl}/dq_rooms/${cloudSyncCfg.roomId}/accounts/${acctId}.json`;
    accountEventSource = new EventSource(url);
    accountEventSource.addEventListener('put', (evt) => {
      try {
        const msg = JSON.parse(evt.data);
        if (msg && msg.path === '/' && msg.data) {
          applyRemoteAccountPayload(msg.data, !isFirstPacket);
        } else if (msg && msg.path && msg.path !== '/') {
          pullFromCloudNow(true);
        }
        isFirstPacket = false;
      } catch (e) {}
    });
    accountEventSource.addEventListener('patch', () => {
      pullFromCloudNow(true);
    });
  } catch (e) {
    console.warn('Account SSE warning:', e);
  }
}

function startRealtimeStreams() {
  if (!isCloudSyncEnabled() || !cloudDbReachable) return;
  startAuthRealtimeStream();
  startAccountRealtimeStream();
}

// =========================================================================
// HOOK INTO SAVE & ACCOUNT LIFECYCLE
// =========================================================================
function installCloudSyncHooks() {
  const wrapSave = (fnName, includeAuth) => {
    const orig = window[fnName];
    if (typeof orig !== 'function' || orig.__isCloudWrapped) return;
    const wrapped = function (...args) {
      const res = orig.apply(this, args);
      scheduleCloudPush(includeAuth);
      return res;
    };
    wrapped.__isCloudWrapped = true;
    window[fnName] = wrapped;
  };

  wrapSave('saveProjects', false);
  wrapSave('saveRetirementState', false);
  wrapSave('saveAnalyticsHistory', false);
  wrapSave('saveAuthConfig', true);

  const origLoadAcct = window.loadDataForCurrentAccount;
  if (typeof origLoadAcct === 'function' && !origLoadAcct.__isCloudWrapped) {
    const wrappedLoad = function (...args) {
      const res = origLoadAcct.apply(this, args);
      if (isCloudSyncEnabled()) {
        pullFromCloudNow(true).then(() => {
          if (cloudDbReachable) {
            startAccountRealtimeStream();
            if (typeof startSlipRealtimeStream === 'function') startSlipRealtimeStream();
          }
        });
      }
      return res;
    };
    wrappedLoad.__isCloudWrapped = true;
    window.loadDataForCurrentAccount = wrappedLoad;
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && isCloudSyncEnabled() && !hasUnsavedEdits) {
      pullFromCloudNow(true);
      if (typeof pullSlipsNow === 'function') pullSlipsNow(true);
    }
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  loadCloudSyncConfig();
  const connectedViaLink = processCloudConnectFromUrl();
  installCloudSyncHooks();

  if (isCloudSyncEnabled()) {
    updateCloudSyncBadgeUI('กำลังเชื่อม...', true);
    const reachable = await resolveWorkingCloudDbUrl();
    if (reachable) {
      await pullFromCloudNow(true);
      startRealtimeStreams();
      if (typeof startSlipRealtimeStream === 'function') startSlipRealtimeStream();
      if (connectedViaLink) {
        showToast('☁️ เชื่อมต่อเครื่องนี้เข้ากับคลาวด์ DAILY QUEEN เรียบร้อยแล้ว!');
      }
    } else {
      updateCloudSyncBadgeUI('รอเปิด DB', false);
    }
  } else {
    updateCloudSyncBadgeUI('คลาวด์', false);
  }
});

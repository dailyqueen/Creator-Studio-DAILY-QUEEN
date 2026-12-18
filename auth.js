// =========================================================================
// Creator Studio DAILY QUEEN — Authentication & Role-Based Access Control
// Owner (Default PIN: 1234): Full access to ALL 4 tabs + Member Management
// Members: Access ONLY to สตูดิโอ / พร้อมโพสต์เผยแพร่ / สถิติ & PDF
// =========================================================================

const AUTH_STORAGE_KEY = 'creator_studio_dq_auth_config_v1';
const SESSION_LOCAL_KEY = 'creator_studio_dq_session_local_v1';
const SESSION_TEMP_KEY = 'creator_studio_dq_session_temp_v1';

let authConfig = {
  ownerName: 'เจ้าของ (DAILY QUEEN)',
  ownerPin: '1234',
  members: []
};

let currentSession = null; // { role: 'owner' | 'member', userId, displayName, username }
let loginMode = 'owner'; // 'owner' | 'member'

function loadAuthConfig() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      authConfig = {
        ownerName: parsed.ownerName || 'เจ้าของ (DAILY QUEEN)',
        ownerPin: parsed.ownerPin || '1234',
        members: Array.isArray(parsed.members) ? parsed.members : []
      };
    } else {
      saveAuthConfig();
    }
  } catch (err) {
    authConfig = { ownerName: 'เจ้าของ (DAILY QUEEN)', ownerPin: '1234', members: [] };
  }
}

function saveAuthConfig() {
  try {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authConfig));
  } catch (e) {
    showToast('บันทึกข้อมูลสมาชิกไม่สำเร็จ');
  }
}

function loadSavedSession() {
  try {
    const temp = sessionStorage.getItem(SESSION_TEMP_KEY);
    if (temp) return JSON.parse(temp);
    const local = localStorage.getItem(SESSION_LOCAL_KEY);
    if (local) return JSON.parse(local);
  } catch (e) {}
  return null;
}

function saveSession(sessionObj, remember) {
  currentSession = sessionObj;
  try {
    sessionStorage.setItem(SESSION_TEMP_KEY, JSON.stringify(sessionObj));
    if (remember) {
      localStorage.setItem(SESSION_LOCAL_KEY, JSON.stringify(sessionObj));
    } else {
      localStorage.removeItem(SESSION_LOCAL_KEY);
    }
  } catch (e) {}
}

function clearSession() {
  currentSession = null;
  try {
    sessionStorage.removeItem(SESSION_TEMP_KEY);
    localStorage.removeItem(SESSION_LOCAL_KEY);
  } catch (e) {}
}

function isOwnerUser() {
  return currentSession?.role === 'owner';
}

function setLoginMode(mode) {
  loginMode = mode === 'member' ? 'member' : 'owner';
  const ownerBtn = document.getElementById('loginModeOwnerBtn');
  const memberBtn = document.getElementById('loginModeMemberBtn');
  const memberGroup = document.getElementById('loginMemberNameGroup');
  const pinLabel = document.getElementById('loginPinLabel');
  const errEl = document.getElementById('loginErrorMsg');

  if (errEl) errEl.classList.add('hidden');

  if (loginMode === 'owner') {
    if (ownerBtn) ownerBtn.className = 'py-2 rounded-xl text-xs font-extrabold transition-all bg-studio-purple text-white shadow-xs';
    if (memberBtn) memberBtn.className = 'py-2 rounded-xl text-xs font-extrabold transition-all text-zinc-600 hover:bg-white';
    if (memberGroup) memberGroup.classList.add('hidden');
    if (pinLabel) pinLabel.textContent = 'รหัสผ่านเจ้าของ (ตั้งต้น: 1234)';
  } else {
    if (memberBtn) memberBtn.className = 'py-2 rounded-xl text-xs font-extrabold transition-all bg-studio-purple text-white shadow-xs';
    if (ownerBtn) ownerBtn.className = 'py-2 rounded-xl text-xs font-extrabold transition-all text-zinc-600 hover:bg-white';
    if (memberGroup) memberGroup.classList.remove('hidden');
    if (pinLabel) pinLabel.textContent = 'รหัสผ่านสมาชิก';
    renderQuickMemberChips();
  }
}

function renderQuickMemberChips() {
  const wrap = document.getElementById('loginQuickMemberList');
  if (!wrap) return;
  const activeMembers = (authConfig.members || []).filter(m => m.active !== false);
  if (activeMembers.length === 0) {
    wrap.innerHTML = `<span class="text-[11px] text-zinc-400">ยังไม่มีสมาชิกในระบบ (เจ้าของสามารถเพิ่มสมาชิกได้ที่ปุ่ม "สมาชิก" หลังล็อกอิน)</span>`;
    return;
  }
  wrap.innerHTML = activeMembers.map(m => `
    <button
      type="button"
      onclick="pickLoginMemberUsername('${escapeHtml(m.username)}')"
      class="px-2.5 py-1 rounded-full bg-purple-50 hover:bg-purple-100 border border-purple-200 text-[11px] font-bold text-studio-indigo"
    >👤 ${escapeHtml(m.displayName)} (${escapeHtml(m.username)})</button>
  `).join('');
}

function pickLoginMemberUsername(username) {
  const inp = document.getElementById('loginUsernameInput');
  const pinInp = document.getElementById('loginPinInput');
  if (inp) inp.value = username;
  if (pinInp) pinInp.focus();
}

function showLoginError(msg) {
  const errEl = document.getElementById('loginErrorMsg');
  if (!errEl) return;
  errEl.textContent = msg;
  errEl.classList.remove('hidden');
}

async function handleAuthLoginSubmit(e) {
  e.preventDefault();
  const pin = (document.getElementById('loginPinInput')?.value || '').trim();
  const remember = !!document.getElementById('loginRememberCheckbox')?.checked;

  // Always check cloud for latest members / PIN updates if local check doesn't match
  const trySyncAuthIfNeeded = async () => {
    if (typeof isCloudSyncEnabled === 'function' && isCloudSyncEnabled() && typeof pullAuthFromCloud === 'function') {
      if (typeof resolveWorkingCloudDbUrl === 'function' && !cloudDbReachable) {
        await resolveWorkingCloudDbUrl();
      }
      await pullAuthFromCloud();
    }
  };

  if (loginMode === 'owner') {
    if (pin !== String(authConfig.ownerPin)) {
      await trySyncAuthIfNeeded();
    }
    if (pin === String(authConfig.ownerPin)) {
      saveSession({
        role: 'owner',
        userId: 'owner',
        displayName: authConfig.ownerName,
        username: 'owner'
      }, remember);
      hideLoginOverlay();
      if (typeof loadDataForCurrentAccount === 'function') loadDataForCurrentAccount();
      applyRolePermissions();
      if (typeof startAccountRealtimeStream === 'function') startAccountRealtimeStream();
      if (typeof startSlipRealtimeStream === 'function') startSlipRealtimeStream();
      showToast('ยินดีต้อนรับกลับเข้าสตูดิโอ 👑 DAILY QUEEN!');
    } else {
      showLoginError('รหัสผ่านเจ้าของไม่ถูกต้อง (รหัสตั้งต้นคือ 1234)');
    }
    return;
  }

  // Member login
  const uname = (document.getElementById('loginUsernameInput')?.value || '').trim().toLowerCase();
  if (!uname) {
    showLoginError('กรุณากรอกชื่อสมาชิกก่อนเข้าสู่ระบบ');
    return;
  }
  const findMember = () => (authConfig.members || []).find(
    m => m.username.toLowerCase() === uname || m.displayName.toLowerCase() === uname
  );
  let found = findMember();
  if (!found || String(found.pin) !== pin) {
    await trySyncAuthIfNeeded();
    found = findMember();
  }
  if (!found) {
    showLoginError('ไม่พบชื่อสมาชิกนี้ในระบบ (หากเจ้าของเพิ่งเพิ่มชื่อ กรุณาตรวจสอบว่าเชื่อมต่อคลาวด์แล้ว)');
    return;
  }
  if (found.active === false) {
    showLoginError('บัญชีสมาชิกนี้ถูกปิดใช้งานชั่วคราว');
    return;
  }
  if (String(found.pin) !== pin) {
    showLoginError('รหัสผ่านสมาชิกไม่ถูกต้อง');
    return;
  }

  saveSession({
    role: 'member',
    userId: found.id,
    displayName: found.displayName,
    username: found.username
  }, remember);
  hideLoginOverlay();
  if (typeof loadDataForCurrentAccount === 'function') loadDataForCurrentAccount();
  applyRolePermissions();
  if (typeof startAccountRealtimeStream === 'function') startAccountRealtimeStream();
  if (typeof startSlipRealtimeStream === 'function') startSlipRealtimeStream();
  showToast(`เข้าสู่ระบบสมาชิก "${found.displayName}" เรียบร้อย!`);
}

function showLoginOverlay() {
  const overlay = document.getElementById('authLoginOverlay');
  const pinInp = document.getElementById('loginPinInput');
  const errEl = document.getElementById('loginErrorMsg');
  if (pinInp) pinInp.value = '';
  if (errEl) errEl.classList.add('hidden');
  setLoginMode(loginMode);
  if (overlay) overlay.classList.remove('hidden');
}

function hideLoginOverlay() {
  const overlay = document.getElementById('authLoginOverlay');
  if (overlay) overlay.classList.add('hidden');
}

function applyRolePermissions() {
  const isOwner = isOwnerUser();
  const isMember = currentSession?.role === 'member';
  const retTab = document.getElementById('tabBtnRetirement');
  const memberBtn = document.getElementById('memberManagerBtn');
  const memberChangePinBtn = document.getElementById('memberChangePinBtn');
  const resetBtn = document.getElementById('resetDataBtn');
  const badge = document.getElementById('currentUserBadge');

  if (retTab) retTab.classList.toggle('hidden', !isOwner);
  if (memberBtn) memberBtn.classList.toggle('hidden', !isOwner);
  if (memberChangePinBtn) memberChangePinBtn.classList.toggle('hidden', !isMember);
  if (resetBtn) resetBtn.classList.toggle('hidden', !isOwner);

  if (badge && currentSession) {
    badge.textContent = isOwner ? '👑 เจ้าของ' : `👤 ${currentSession.displayName}`;
  }

  // If a member is somehow on the retirement tab, kick them back to studio immediately
  if (!isOwner && currentTab === 'retirement') {
    currentTab = 'studio';
    updateTopTabButtons();
    renderCurrentView();
  }
  refreshLucideIcons();
}

function handleLogoutClick() {
  const doLogout = () => {
    clearSession();
    if (typeof stopRealtimeStreams === 'function') stopRealtimeStreams();
    if (typeof stopSlipRealtimeStream === 'function') stopSlipRealtimeStream();
    showLoginOverlay();
    showToast('ออกจากระบบเรียบร้อยแล้ว');
  };
  if (typeof guardUnsavedNavigation === 'function') {
    guardUnsavedNavigation(doLogout);
  } else {
    doLogout();
  }
}

// =========================================================================
// MEMBER MANAGEMENT MODAL (OWNER ONLY)
// =========================================================================
function openMemberManagerModal() {
  if (!isOwnerUser()) return showToast('เฉพาะเจ้าของเท่านั้นที่จัดการสมาชิกได้');
  renderMemberList();
  const ownerPinInp = document.getElementById('newOwnerPinInput');
  if (ownerPinInp) ownerPinInp.value = '';
  document.getElementById('memberManagerModal')?.classList.remove('hidden');
  refreshLucideIcons();
}

function closeMemberManagerModal() {
  document.getElementById('memberManagerModal')?.classList.add('hidden');
}

function renderMemberList() {
  const container = document.getElementById('memberListContainer');
  const countLbl = document.getElementById('memberCountLabel');
  if (!container) return;
  const list = authConfig.members || [];
  if (countLbl) countLbl.textContent = list.length;

  if (list.length === 0) {
    container.innerHTML = `<p class="text-xs text-zinc-400 italic py-3 text-center bg-cream-50 rounded-2xl border border-cream-200">ยังไม่มีสมาชิกเพิ่มเติม กรอกแบบฟอร์มด้านบนเพื่อเพิ่มสมาชิกใหม่ได้เลย</p>`;
    return;
  }

  container.innerHTML = list.map(m => `
    <div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl border ${m.active !== false ? 'bg-white border-purple-200' : 'bg-zinc-50 border-zinc-200 opacity-70'}">
      <div class="min-w-0">
        <div class="flex items-center gap-1.5">
          <span class="text-xs font-extrabold text-studio-indigo">👤 ${escapeHtml(m.displayName)}</span>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${m.active !== false ? 'bg-emerald-100 text-emerald-800' : 'bg-zinc-200 text-zinc-600'}">
            ${m.active !== false ? 'เปิดใช้งาน' : 'ปิดชั่วคราว'}
          </span>
        </div>
        <p class="text-[11px] text-zinc-500 mt-0.5">
          ชื่อล็อกอิน: <strong class="text-studio-purple">${escapeHtml(m.username)}</strong> • รหัสผ่าน: <strong class="font-mono text-studio-indigo">${escapeHtml(m.pin)}</strong>
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-1.5 shrink-0">
        <button
          type="button"
          onclick="copyMemberCrossDeviceLink('${m.id}')"
          title="ส่งลิงก์นี้ให้สมาชิกเปิดบนมือถือหรือคอมเครื่องไหนก็ได้"
          class="px-2.5 py-1 rounded-lg bg-studio-purple hover:bg-purple-700 text-[11px] font-bold text-white shadow-2xs"
        >🔗 ก๊อปลิงก์ล็อกอินทุกเครื่อง</button>
        <button
          type="button"
          onclick="toggleMemberActive('${m.id}')"
          class="px-2.5 py-1 rounded-lg bg-cream-100 hover:bg-purple-100 text-[11px] font-bold text-studio-indigo"
        >${m.active !== false ? 'ปิดสิทธิ์' : 'เปิดสิทธิ์'}</button>
        <button
          type="button"
          onclick="deleteMemberAccount('${m.id}')"
          class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-[11px] font-bold text-rose-700"
        >ลบ</button>
      </div>
    </div>
  `).join('');
}

function handleAddMemberSubmit(e) {
  e.preventDefault();
  if (!isOwnerUser()) return;
  const displayName = (document.getElementById('newMemberDisplayName')?.value || '').trim();
  const username = (document.getElementById('newMemberUsername')?.value || '').trim();
  const pin = (document.getElementById('newMemberPin')?.value || '').trim();
  if (!displayName || !username || !pin) return;

  const exists = (authConfig.members || []).some(m => m.username.toLowerCase() === username.toLowerCase());
  if (exists) {
    showToast('ชื่อล็อกอินนี้ซ้ำกับสมาชิกที่มีอยู่แล้ว');
    return;
  }

  authConfig.members.push({
    id: 'mem_' + Date.now(),
    displayName,
    username,
    pin,
    active: true,
    createdAt: new Date().toISOString()
  });
  saveAuthConfig();
  document.getElementById('newMemberDisplayName').value = '';
  document.getElementById('newMemberUsername').value = '';
  document.getElementById('newMemberPin').value = '';
  renderMemberList();
  showToast(`เพิ่มสมาชิก "${displayName}" เรียบร้อยแล้ว!`);
}

function toggleMemberActive(memberId) {
  if (!isOwnerUser()) return;
  const m = (authConfig.members || []).find(item => item.id === memberId);
  if (!m) return;
  m.active = m.active === false ? true : false;
  saveAuthConfig();
  renderMemberList();
  showToast(m.active ? `เปิดใช้งาน "${m.displayName}" แล้ว` : `ปิดสิทธิ์ "${m.displayName}" ชั่วคราวแล้ว`);
}

function deleteMemberAccount(memberId) {
  if (!isOwnerUser()) return;
  authConfig.members = (authConfig.members || []).filter(item => item.id !== memberId);
  saveAuthConfig();
  renderMemberList();
  showToast('ลบสมาชิกออกจากระบบแล้ว');
}

function handleChangeOwnerPin(e) {
  e.preventDefault();
  if (!isOwnerUser()) return;
  const newPin = (document.getElementById('newOwnerPinInput')?.value || '').trim();
  if (newPin.length < 4) {
    showToast('กรุณาตั้งรหัสผ่านอย่างน้อย 4 ตัวอักษร');
    return;
  }
  authConfig.ownerPin = newPin;
  saveAuthConfig();
  document.getElementById('newOwnerPinInput').value = '';
  showToast('เปลี่ยนรหัสผ่านเจ้าของเรียบร้อยแล้ว!');
}

// =========================================================================
// MEMBER SELF-SERVICE PASSWORD CHANGE
// =========================================================================
function openMemberChangePinModal() {
  if (currentSession?.role !== 'member') return;
  const sub = document.getElementById('memberChangePinSubtitle');
  if (sub) sub.textContent = `👤 ${currentSession.displayName} (${currentSession.username})`;
  ['memberCurrentPinInput', 'memberNewPinInput', 'memberConfirmPinInput'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.getElementById('memberChangePinError')?.classList.add('hidden');
  document.getElementById('memberChangePinModal')?.classList.remove('hidden');
  refreshLucideIcons();
}

function closeMemberChangePinModal() {
  document.getElementById('memberChangePinModal')?.classList.add('hidden');
}

function showMemberChangePinError(msg) {
  const err = document.getElementById('memberChangePinError');
  if (!err) return;
  err.textContent = msg;
  err.classList.remove('hidden');
}

function handleMemberSelfChangePin(e) {
  e.preventDefault();
  if (currentSession?.role !== 'member') return;

  const curPin = (document.getElementById('memberCurrentPinInput')?.value || '').trim();
  const newPin = (document.getElementById('memberNewPinInput')?.value || '').trim();
  const confirmPin = (document.getElementById('memberConfirmPinInput')?.value || '').trim();

  const member = (authConfig.members || []).find(m => m.id === currentSession.userId);
  if (!member) {
    showMemberChangePinError('ไม่พบข้อมูลบัญชีสมาชิกนี้');
    return;
  }
  if (String(member.pin) !== curPin) {
    showMemberChangePinError('รหัสผ่านปัจจุบันไม่ถูกต้อง');
    return;
  }
  if (newPin.length < 4) {
    showMemberChangePinError('กรุณาตั้งรหัสผ่านใหม่อย่างน้อย 4 ตัวอักษร');
    return;
  }
  if (newPin !== confirmPin) {
    showMemberChangePinError('รหัสผ่านใหม่และการยืนยันไม่ตรงกัน');
    return;
  }

  member.pin = newPin;
  saveAuthConfig();
  closeMemberChangePinModal();
  showToast('เปลี่ยนรหัสผ่านของคุณเรียบร้อยแล้ว!');
}

// =========================================================================
// HARD ENFORCEMENT ON setMainTab (BLOCK MEMBERS FROM RETIREMENT TAB)
// =========================================================================
function installRoleTabGuard() {
  const origSetMainTab = window.setMainTab;
  if (typeof origSetMainTab === 'function' && !origSetMainTab.__isRoleGuarded) {
    const wrapped = function (tabName) {
      if (tabName === 'retirement' && !isOwnerUser()) {
        showToast('หน้าแผนเกษียณ 33.48M สงวนสิทธิ์เฉพาะเจ้าของเท่านั้น');
        return;
      }
      return origSetMainTab.call(this, tabName);
    };
    wrapped.__isRoleGuarded = true;
    window.setMainTab = wrapped;
  }
}

// =========================================================================
// CROSS-DEVICE MEMBER INVITE LINK (?dq_invite=...)
// =========================================================================
function encodeBase64Unicode(str) {
  return btoa(unescape(encodeURIComponent(str)));
}

function decodeBase64Unicode(b64) {
  return decodeURIComponent(escape(atob(b64)));
}

function copyMemberCrossDeviceLink(memberId) {
  const m = (authConfig.members || []).find(item => item.id === memberId);
  if (!m) return;
  const payload = {
    id: m.id,
    displayName: m.displayName,
    username: m.username,
    pin: m.pin,
    active: m.active !== false
  };
  const encoded = encodeBase64Unicode(JSON.stringify(payload));
  const baseUrl = window.location.origin + window.location.pathname;
  const inviteUrl = `${baseUrl}?dq_invite=${encodeURIComponent(encoded)}`;
  copyToClipboard(inviteUrl, `คัดลอกลิงก์ล็อกอินทุกเครื่องของ "${m.displayName}" แล้ว! ส่งให้สมาชิกเปิดบนเครื่องไหนก็ได้เลย`);
}

function processCrossDeviceMemberInvite() {
  try {
    const params = new URLSearchParams(window.location.search);
    const rawInvite = params.get('dq_invite');
    if (!rawInvite) return null;

    const decoded = JSON.parse(decodeBase64Unicode(rawInvite));
    if (!decoded || !decoded.username || !decoded.pin) return null;

    const existingIdx = (authConfig.members || []).findIndex(
      m => m.username.toLowerCase() === decoded.username.toLowerCase()
    );
    const memberObj = {
      id: decoded.id || ('mem_' + Date.now()),
      displayName: decoded.displayName || decoded.username,
      username: decoded.username,
      pin: String(decoded.pin),
      active: decoded.active !== false,
      createdAt: new Date().toISOString()
    };

    if (existingIdx >= 0) {
      authConfig.members[existingIdx] = { ...authConfig.members[existingIdx], ...memberObj };
    } else {
      authConfig.members.push(memberObj);
    }
    saveAuthConfig();

    // Clean ?dq_invite from URL bar without reloading
    const cleanUrl = window.location.origin + window.location.pathname;
    window.history.replaceState({}, document.title, cleanUrl);
    return memberObj;
  } catch (err) {
    console.warn('Invite decode warning:', err);
    return null;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadAuthConfig();
  installRoleTabGuard();

  // If this URL is a Customer Public Slip Submission page (?slip=...), do NOT show the login overlay
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('slip')) {
      hideLoginOverlay();
      return;
    }
  } catch (e) {}

  const invitedMember = processCrossDeviceMemberInvite();
  if (invitedMember) {
    clearSession();
    loginMode = 'member';
    showLoginOverlay();
    const uInp = document.getElementById('loginUsernameInput');
    if (uInp) uInp.value = invitedMember.username;
    showToast(`เพิ่มบัญชี "${invitedMember.displayName}" ลงเครื่องนี้แล้ว! กรอกรหัสผ่านเพื่อเข้าสู่ระบบได้เลย`);
    return;
  }

  const saved = loadSavedSession();
  if (saved && (saved.role === 'owner' || (saved.role === 'member' && authConfig.members.some(m => m.id === saved.userId && m.active !== false)))) {
    currentSession = saved;
    hideLoginOverlay();
    if (typeof loadDataForCurrentAccount === 'function') loadDataForCurrentAccount();
    applyRolePermissions();
  } else {
    clearSession();
    showLoginOverlay();
  }
});

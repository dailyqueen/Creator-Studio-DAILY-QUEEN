// =========================================================================
// Creator Studio DAILY QUEEN — Cross-Device Cloud Sync Engine
// Syncs authConfig (Owner & Members) + Per-Account Projects, Analytics & Retirement
// across Laptop, Mobile, Tablet & Any Browser via Firebase Realtime Database REST API
// =========================================================================

const CLOUD_CFG_STORAGE_KEY = 'creator_studio_dq_cloud_cfg_v1';

let cloudSyncCfg = {
  dbUrl: '',
  roomId: 'daily-queen-studio',
  lastSyncAt: ''
};

let cloudPushTimer = null;
let cloudIsPulling = false;

function loadCloudSyncConfig() {
  try {
    const raw = localStorage.getItem(CLOUD_CFG_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      cloudSyncCfg = {
        dbUrl: (parsed.dbUrl || '').replace(/\/+$/, ''),
        roomId: (parsed.roomId || 'daily-queen-studio').replace(/[^a-zA-Z0-9_-]/g, ''),
        lastSyncAt: parsed.lastSyncAt || ''
      };
    }
  } catch (e) {}
}

function saveCloudSyncConfig() {
  try {
    localStorage.setItem(CLOUD_CFG_STORAGE_KEY, JSON.stringify(cloudSyncCfg));
  } catch (e) {}
}

function isCloudSyncEnabled() {
  return Boolean(cloudSyncCfg.dbUrl && /^https:\/\/.+firebaseio\.com|^https:\/\/.+firebasedatabase\.app/i.test(cloudSyncCfg.dbUrl) && cloudSyncCfg.roomId);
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
    txt.textContent = stateText || 'ซิงก์แล้ว ✓';
  } else {
    btn.className = 'inline-flex items-center gap-1 px-2.5 py-2 text-xs font-bold text-studio-indigo hover:text-studio-purple bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-xl transition-colors whitespace-nowrap';
    txt.textContent = stateText || 'คลาวด์';
  }
}

function openCloudSyncModal() {
  const urlInp = document.getElementById('cloudDbUrlInput');
  const roomInp = document.getElementById('cloudRoomIdInput');
  const banner = document.getElementById('cloudSyncStateBanner');
  if (urlInp) urlInp.value = cloudSyncCfg.dbUrl || '';
  if (roomInp) roomInp.value = cloudSyncCfg.roomId || 'daily-queen-studio';

  if (banner) {
    if (isCloudSyncEnabled()) {
      banner.className = 'rounded-2xl p-3.5 border text-xs font-bold bg-emerald-50 border-emerald-200 text-emerald-800';
      banner.textContent = `✅ เชื่อมต่อคลาวด์แล้ว (ห้อง: ${cloudSyncCfg.roomId})${cloudSyncCfg.lastSyncAt ? ` • ซิงก์ล่าสุด ${cloudSyncCfg.lastSyncAt}` : ''}`;
    } else {
      banner.className = 'rounded-2xl p-3.5 border text-xs font-bold bg-amber-50 border-amber-200 text-amber-900';
      banner.textContent = '📱 ขณะนี้ทำงานแบบออฟไลน์ในเครื่องนี้ — เชื่อมต่อ Firebase Realtime Database URL ด้านล่างเพื่อให้ทุกเครื่องซิงก์ข้อมูลตรงกันแบบเรียลไทม์';
    }
  }

  document.getElementById('cloudSyncModal')?.classList.remove('hidden');
  refreshLucideIcons();
}

function closeCloudSyncModal() {
  document.getElementById('cloudSyncModal')?.classList.add('hidden');
}

async function handleSaveCloudSyncConfig(e) {
  e.preventDefault();
  const dbUrl = (document.getElementById('cloudDbUrlInput')?.value || '').trim().replace(/\/+$/, '');
  const roomId = (document.getElementById('cloudRoomIdInput')?.value || 'daily-queen-studio').trim().replace(/[^a-zA-Z0-9_-]/g, '') || 'daily-queen-studio';

  if (!dbUrl) {
    cloudSyncCfg.dbUrl = '';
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
  saveCloudSyncConfig();

  showToast('☁️ กำลังเชื่อมต่อและซิงก์ข้อมูลกับคลาวด์...');
  const ok = await pushAllToCloudNow(true);
  if (ok) {
    closeCloudSyncModal();
    showToast('☁️ เชื่อมต่อคลาวด์และซิงก์ข้อมูลทุกอุปกรณ์สำเร็จแล้ว!');
  } else {
    showToast('เชื่อมต่อไม่สำเร็จ กรุณาตรวจสอบ URL หรือสิทธิ์การอ่าน/เขียนของ Firebase');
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
      cloudSyncCfg.roomId = String(decoded.roomId).replace(/[^a-zA-Z0-9_-]/g, '') || 'daily-queen-studio';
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

async function pushAuthToCloud() {
  if (!isCloudSyncEnabled() || cloudIsPulling) return false;
  try {
    const url = `${cloudSyncCfg.dbUrl}/dq_rooms/${cloudSyncCfg.roomId}/auth.json`;
    const res = await fetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...authConfig, updatedAt: Date.now() })
    });
    return res.ok;
  } catch (e) {
    return false;
  }
}

async function pushAccountDataToCloud() {
  if (!isCloudSyncEnabled() || cloudIsPulling) return false;
  const acctId = getCurrentCloudAccountId();
  try {
    updateCloudSyncBadgeUI('กำลังซิงก์...', true);
    const url = `${cloudSyncCfg.dbUrl}/dq_rooms/${cloudSyncCfg.roomId}/accounts/${acctId}.json`;
    const payload = {
      projects,
      retirementState,
      analyticsHistory,
      updatedAt: Date.now()
    };
    const res = await fetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      cloudSyncCfg.lastSyncAt = new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
      saveCloudSyncConfig();
      updateCloudSyncBadgeUI(`ซิงก์ ${cloudSyncCfg.lastSyncAt}`, true);
      return true;
    }
  } catch (e) {
    console.warn('Cloud push warning:', e);
  }
  updateCloudSyncBadgeUI('ซิงก์ค้าง', false);
  return false;
}

async function pushAllToCloudNow(includeAuth = true) {
  if (!isCloudSyncEnabled()) return false;
  let ok1 = true;
  if (includeAuth) ok1 = await pushAuthToCloud();
  const ok2 = await pushAccountDataToCloud();
  return ok1 && ok2;
}

function scheduleCloudPush(includeAuth = false) {
  if (!isCloudSyncEnabled() || cloudIsPulling) return;
  clearTimeout(cloudPushTimer);
  cloudPushTimer = setTimeout(() => {
    pushAllToCloudNow(includeAuth);
  }, 800);
}

async function pullAuthFromCloud() {
  if (!isCloudSyncEnabled()) return false;
  try {
    const url = `${cloudSyncCfg.dbUrl}/dq_rooms/${cloudSyncCfg.roomId}/auth.json`;
    const res = await fetch(url);
    if (!res.ok) return false;
    const data = await res.json();
    if (data && typeof data === 'object' && data.ownerPin) {
      cloudIsPulling = true;
      authConfig = {
        ownerName: data.ownerName || 'เจ้าของ (DAILY QUEEN)',
        ownerPin: String(data.ownerPin || '1234'),
        members: Array.isArray(data.members) ? data.members : []
      };
      saveAuthConfig();
      cloudIsPulling = false;
      if (typeof renderQuickMemberChips === 'function') renderQuickMemberChips();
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
    const acctId = getCurrentCloudAccountId();
    const url = `${cloudSyncCfg.dbUrl}/dq_rooms/${cloudSyncCfg.roomId}/accounts/${acctId}.json`;
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      if (data && typeof data === 'object') {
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
        renderCurrentView();
      }
      cloudSyncCfg.lastSyncAt = new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
      saveCloudSyncConfig();
      updateCloudSyncBadgeUI(`ซิงก์ ${cloudSyncCfg.lastSyncAt}`, true);
      if (!silent) showToast('☁️ ดึงข้อมูลล่าสุดจากคลาวด์เรียบร้อย!');
      return true;
    }
  } catch (e) {
    cloudIsPulling = false;
    console.warn('Cloud pull warning:', e);
  }
  updateCloudSyncBadgeUI('ออฟไลน์', false);
  return false;
}

// Wrap save functions so every edit/save pushes to Cloud automatically when connected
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

  // Pull latest data whenever a user switches account or comes back to the tab on mobile/tablet
  const origLoadAcct = window.loadDataForCurrentAccount;
  if (typeof origLoadAcct === 'function' && !origLoadAcct.__isCloudWrapped) {
    const wrappedLoad = function (...args) {
      const res = origLoadAcct.apply(this, args);
      if (isCloudSyncEnabled()) pullFromCloudNow(true);
      return res;
    };
    wrappedLoad.__isCloudWrapped = true;
    window.loadDataForCurrentAccount = wrappedLoad;
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && isCloudSyncEnabled() && !hasUnsavedEdits) {
      pullFromCloudNow(true);
    }
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  loadCloudSyncConfig();
  const connectedViaLink = processCloudConnectFromUrl();
  installCloudSyncHooks();

  if (isCloudSyncEnabled()) {
    updateCloudSyncBadgeUI('ซิงก์แล้ว ✓', true);
    await pullFromCloudNow(true);
    if (connectedViaLink) {
      showToast('☁️ เชื่อมต่อเครื่องนี้เข้ากับคลาวด์ DAILY QUEEN เรียบร้อยแล้ว!');
    }
  } else {
    updateCloudSyncBadgeUI('คลาวด์', false);
  }
});

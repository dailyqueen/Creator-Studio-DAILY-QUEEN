// =========================================================================
// Creator Studio DAILY QUEEN — Quick-Entry Dashboard + Multi-Platform Image & Cover Studio
// 1. Quick-Entry Dashboard Handlers (Studio Overview)
// 2. Multi-Platform Cover & Thumbnail Maker (DistroKid 3000x3000, YouTube, TikTok, MEB E-book, Podcast, IG, FB)
// 3. Batch Multi-Size Export & Save Multi-Cover Pack into Any Project (IndexedDB)
// 4. General Photo Editor (Filters, Brightness/Contrast/Sat/Warmth, Rotate/Flip, Frames)
// =========================================================================

window.quickDashCatId = 'ebook';

function selectQuickDashCategory(catId) {
  window.quickDashCatId = catId;
  renderStudioOverview();
  refreshLucideIcons();
}

function appendSkillTagToInput(inputId, tag) {
  const inp = document.getElementById(inputId);
  if (!inp) return;
  const cur = (inp.value || '').trim();
  const existing = cur.split(',').map(s => s.trim()).filter(Boolean);
  if (existing.includes(tag)) return;
  inp.value = existing.length > 0 ? `${existing.join(', ')}, ${tag}` : tag;
  inp.focus();
}

function handleQuickDashboardCreate(e) {
  e.preventDefault();
  const catId = window.quickDashCatId || 'ebook';
  const title = (document.getElementById('quickDashTitle')?.value || '').trim();
  const episode = (document.getElementById('quickDashEpisode')?.value || '').trim();
  const skills = (document.getElementById('quickDashSkills')?.value || '').trim();
  const note = (document.getElementById('quickDashNote')?.value || '').trim();
  if (!title) return;

  const isEbook = catId === 'ebook';
  const isShortFilm = catId === 'short_film';
  const isStory = catId === 'story';
  const isMV = catId === 'music_mv';
  const defaultCharId = 'char_' + Date.now();
  const defaultLocId = 'loc_' + Date.now();

  const created = {
    id: 'proj_' + Date.now(),
    category: catId,
    title,
    episode: episode || (isMV ? 'ซิงเกิลใหม่' : isEbook ? 'บทที่ 1' : 'ตอนที่ 1'),
    skills,
    updatedAt: 'เมื่อสักครู่',
    characters: [{ id: defaultCharId, type: isStory ? 'ตัวการ์ตูน' : 'คน / มนุษย์', name: 'ตัวละครหลัก #1', prompt: '' }],
    locations: [{ id: defaultLocId, type: 'ในร่ม / ห้อง', name: 'ฉากหลังหลักที่ 1', prompt: '' }],
    publishing: {
      status: 'กำลังทำ',
      cardOpen: true,
      coverMediaId: '',
      coverFileName: '',
      coverAspect: '16:9',
      coverHeadline: title,
      coverPrompt: '',
      caption: note,
      hashtags: '#DailyQueen #CreatorStudio',
      audioTracks: [],
      multiCovers: []
    },
    analytics: { youtubeUrl: '', facebookUrl: '', tiktokUrl: '', viewsToday: 0, viewsMonth: 0, prevMonthViews: 0, viewsYear: 0, ytViews: 0, fbViews: 0, ttViews: 0 },
    ...(isEbook ? { ebookMeta: { subType: 'อีบุ๊กความรู้/แพลนเนอร์', audience: 'อ่านง่าย ลงมือทำได้จริง', platform: 'MEB / PDF' } } : {}),
    ...(isShortFilm ? { shortFilmMeta: { subType: 'เรื่องเล่าประจำวัน', mood: 'อบอุ่น เป็นธรรมชาติ', theme: '' } } : {}),
    ...(isStory ? { storyMeta: { subType: 'นิทานเล่าเรื่อง', ageMood: '0-5 ขวบ • อบอุ่นสดใส', moral: '', musicStylePrompt: '' } } : {}),
    ...(isMV ? { musicStudio: { stylePrompt: '', lyrics: note || '[Intro]\n\n[Verse 1]\n\n[Chorus]\n', timedLines: [] } } : {}),
    scenes: [{
      id: 'sc_' + Date.now() + '_1',
      title: isMV ? 'ฉาก MV ที่ 1 : เปิดเพลง' : isEbook ? 'บทที่ 1 : บทนำ' : 'ฉากที่ 1 : เปิดเรื่อง',
      characterIds: [defaultCharId],
      locationId: defaultLocId,
      prompt916: '',
      prompt169: '',
      dialogue: note,
      lyricCue: isMV ? '[Intro]' : '',
      songLyrics: '',
      extraNote: '',
      isOpen: true
    }]
  };

  projects.unshift(created);
  saveProjects();
  activeCategoryId = catId;
  activeProjectId = created.id;
  studioSubView = 'workspace';
  if (typeof workspaceSubTab !== 'undefined') workspaceSubTab = 'scenes';
  currentTab = 'studio';
  updateTopTabButtons();
  renderCurrentView();
  showToast(`สร้าง "${title}" เรียบร้อยแล้ว!`);
}

// =========================================================================
// OFFICIAL MULTI-PLATFORM COVER SPECIFICATIONS (INCLUDING DISTROKID)
// =========================================================================
const COVER_SIZE_PRESETS = [
  {
    id: 'distrokid_3000',
    platform: 'DistroKid',
    label: '🎵 DistroKid ปกเพลง (3000×3000)',
    shortLabel: 'DistroKid 3000×3000',
    w: 3000,
    h: 3000,
    ar: '1:1',
    aspect: '16:9',
    format: 'jpeg',
    quality: 0.96,
    specNote: 'มาตรฐาน DistroKid / Spotify / Apple Music: 3000×3000 px (1:1), ไฟล์ JPG โหมดสี RGB คมชัด ห้ามใส่ URL/โลโก้สตรีมมิ่ง/ราคาบนปก',
    cleanMusicCover: true
  },
  {
    id: 'yt_16_9',
    platform: 'YouTube',
    label: '📺 YouTube ปกคลิป (1280×720)',
    shortLabel: 'YouTube 1280×720',
    w: 1280,
    h: 720,
    ar: '16:9',
    aspect: '16:9',
    format: 'jpeg',
    quality: 0.92,
    specNote: 'มาตรฐาน YouTube Thumbnail: 1280×720 px (16:9), ขนาดไฟล์ไม่เกิน 2MB, เว้นขอบมุมขวาล่างสำหรับตัวเลขเวลาคลิป'
  },
  {
    id: 'tt_9_16',
    platform: 'TikTok_Reels',
    label: '📱 TikTok / Reels / Shorts (1080×1920)',
    shortLabel: 'TikTok/Reels 1080×1920',
    w: 1080,
    h: 1920,
    ar: '9:16',
    aspect: '9:16',
    format: 'png',
    quality: 0.95,
    specNote: 'มาตรฐานคลิปแนวตั้ง TikTok / IG Reels / YT Shorts: 1080×1920 px (9:16), จัดข้อความให้อยู่โซนกลางปลอดภัยไม่โดนปุ่มบัง'
  },
  {
    id: 'ebook_meb',
    platform: 'MEB_Ebook',
    label: '📚 MEB / Kindle ปกอีบุ๊ก (1600×2560)',
    shortLabel: 'E-book 1600×2560',
    w: 1600,
    h: 2560,
    ar: '5:8',
    aspect: '9:16',
    format: 'jpeg',
    quality: 0.95,
    specNote: 'มาตรฐานปกอีบุ๊ก MEB / Ookbee / Amazon KDP: 1600×2560 px (สัดส่วน 1:1.6), RGB คมชัดพร้อมพิมพ์และวางขาย'
  },
  {
    id: 'podcast_3000',
    platform: 'Podcast',
    label: '🎙️ Apple / Spotify Podcast (3000×3000)',
    shortLabel: 'Podcast 3000×3000',
    w: 3000,
    h: 3000,
    ar: '1:1',
    aspect: '16:9',
    format: 'jpeg',
    quality: 0.95,
    specNote: 'มาตรฐาน Apple Podcasts & Spotify: 3000×3000 px (1:1), ไฟล์ JPG/PNG โหมดสี RGB (ขั้นต่ำ 1400×1400)'
  },
  {
    id: 'ig_4_5',
    platform: 'IG_Lemon8',
    label: '📸 IG Feed / Lemon8 (1080×1350)',
    shortLabel: 'IG/Lemon8 1080×1350',
    w: 1080,
    h: 1350,
    ar: '4:5',
    aspect: '9:16',
    format: 'jpeg',
    quality: 0.94,
    specNote: 'มาตรฐานภาพแนวตั้งเต็มฟีด Instagram & Lemon8: 1080×1350 px (4:5)'
  },
  {
    id: 'fb_banner',
    platform: 'Facebook',
    label: '📘 Facebook โพสต์ / แชร์ลิงก์ (1200×630)',
    shortLabel: 'Facebook 1200×630',
    w: 1200,
    h: 630,
    ar: '1.91:1',
    aspect: '16:9',
    format: 'png',
    quality: 0.94,
    specNote: 'มาตรฐาน Facebook Post & OG Cover: 1200×630 px (1.91:1), ภาพคมชัดไม่โดนตัดขอบ'
  },
  {
    id: 'yt_banner',
    platform: 'YouTube_Banner',
    label: '🖼️ YouTube แบนเนอร์ช่อง (2560×1440)',
    shortLabel: 'YT Banner 2560×1440',
    w: 2560,
    h: 1440,
    ar: '16:9',
    aspect: '16:9',
    format: 'png',
    quality: 0.94,
    specNote: 'มาตรฐาน YouTube Channel Art: 2560×1440 px (Safe Area กลาง 1546×423 px แสดงผลครบทั้งมือถือและทีวี)'
  }
];

const PLATFORM_BUNDLES = [
  { id: 'music_bundle', label: '🎵 ชุดปล่อยเพลง (DistroKid + YT + TikTok)', ids: ['distrokid_3000', 'yt_16_9', 'tt_9_16'] },
  { id: 'video_bundle', label: '🎬 ชุดคลิปทุกช่อง (YT + TikTok + IG + FB)', ids: ['yt_16_9', 'tt_9_16', 'ig_4_5', 'fb_banner'] },
  { id: 'ebook_bundle', label: '📚 ชุดอีบุ๊ก (MEB + IG + FB)', ids: ['ebook_meb', 'ig_4_5', 'fb_banner'] },
  { id: 'podcast_bundle', label: '🎙️ ชุดพอดแคสต์ (Podcast 3000 + YT + TikTok)', ids: ['podcast_3000', 'yt_16_9', 'tt_9_16'] }
];

const COVER_THEME_PRESETS = [
  { id: 'dq_moon', name: '🌙 DAILY QUEEN แสงจันทร์', c1: '#211B33', c2: '#4C3575', c3: '#9D80D6', accent: '#FDE68A' },
  { id: 'ebook_clean', name: '📚 อีบุ๊กมินิมอล', c1: '#312E81', c2: '#6366F1', c3: '#C7D2FE', accent: '#FEF08A' },
  { id: 'music_mv', name: '🎵 เสียงเพลง & MV', c1: '#1E1B4B', c2: '#7E22CE', c3: '#EC4899', accent: '#FDE047' },
  { id: 'podcast_warm', name: '🎙️ พอดแคสต์อบอุ่น', c1: '#0F172A', c2: '#0E7490', c3: '#38BDF8', accent: '#FDE68A' },
  { id: 'beauty_pink', name: '💄 คอนเทนต์บิวตี้สดใส', c1: '#831843', c2: '#DB2777', c3: '#F9A8D4', accent: '#FEF9C3' },
  { id: 'short_film', name: '🎬 หนังสั้นฟิล์ม 35mm', c1: '#064E3B', c2: '#0F766E', c3: '#5EEAD4', accent: '#FDE68A' },
  { id: 'kids_story', name: '🧸 นิทาน/เพลงเด็กพาสเทล', c1: '#B45309', c2: '#F59E0B', c3: '#FDE68A', accent: '#FFFFFF' }
];

const PHOTO_FILTERS = [
  { id: 'none', name: 'ต้นฉบับ', b: 100, c: 100, s: 100, sepia: 0, blur: 0 },
  { id: 'bright', name: 'สดใสเกาหลี', b: 112, c: 106, s: 118, sepia: 0, blur: 0 },
  { id: 'lavender', name: 'ลาเวนเดอร์ฝัน', b: 106, c: 96, s: 112, sepia: 14, blur: 0 },
  { id: 'warm', name: 'โทนอุ่นละมุน', b: 105, c: 104, s: 110, sepia: 28, blur: 0 },
  { id: 'vintage', name: 'ฟิล์ม 35mm', b: 96, c: 116, s: 86, sepia: 36, blur: 0 },
  { id: 'bw', name: 'ขาวดำมินิมอล', b: 104, c: 120, s: 0, sepia: 0, blur: 0 }
];

let imgStudioState = {
  mode: 'cover_maker', // 'cover_maker' | 'photo_editor'
  sizePresetId: 'distrokid_3000',
  selectedMultiIds: ['distrokid_3000', 'yt_16_9', 'tt_9_16'],
  themeId: 'dq_moon',
  badgeText: 'DAILY QUEEN 🌙',
  headline: 'ดาวดวงเดิมในคืนฝนพรำ',
  subtitle: 'DAILY QUEEN',
  artistName: 'DAILY QUEEN',
  distrokidCleanMode: true,
  textPos: 'center', // 'top' | 'center' | 'bottom'
  fontSize: 82,
  textColor: '#FFFFFF',
  textShadow: true,
  sticker: '🌙🦋',
  dimmer: 30,
  // Photo editor controls
  brightness: 100,
  contrast: 100,
  saturation: 100,
  sepia: 0,
  blur: 0,
  rotation: 0,
  flipH: false,
  cropRatio: 'orig',
  frameStyle: 'none',
  watermarkText: '',
  targetProjectId: ''
};

let imgStudioUploadedImage = null;

// =========================================================================
// PERSONAL IMAGE LIBRARY (PER-ACCOUNT METADATA + INDEXEDDB BLOBS)
// =========================================================================
const IMAGE_LIB_BASE_KEY = 'creator_studio_dq_image_library_v1';
let imageLibrarySearch = '';
let imageLibraryTagFilter = 'all';

function getImageLibraryStorageKey() {
  if (typeof currentSession !== 'undefined' && currentSession && currentSession.role === 'member' && currentSession.userId) {
    return `${IMAGE_LIB_BASE_KEY}_member_${currentSession.userId}`;
  }
  return IMAGE_LIB_BASE_KEY;
}

function loadImageLibrary() {
  try {
    const raw = localStorage.getItem(getImageLibraryStorageKey());
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveImageLibrary(items) {
  try {
    localStorage.setItem(getImageLibraryStorageKey(), JSON.stringify(items));
  } catch (e) {
    showToast('บันทึกคลังรูปภาพไม่สำเร็จ');
  }
}

async function handleUploadToImageLibrary(event) {
  const files = Array.from(event.target.files || []);
  if (files.length === 0) return;
  const tag = document.getElementById('imgLibUploadTag')?.value || 'ทั่วไป';
  const lib = loadImageLibrary();
  try {
    for (const file of files) {
      const mediaId = `imglib_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      await saveMediaBlob(mediaId, file);
      lib.unshift({
        id: 'il_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
        mediaId,
        name: file.name.replace(/\.[^/.]+$/, ''),
        fileName: file.name,
        tag,
        size: file.size,
        addedAt: new Date().toLocaleDateString('th-TH')
      });
    }
    saveImageLibrary(lib);
    renderImageStudioView();
    refreshLucideIcons();
    hydrateMediaElements();
    showToast(`เพิ่มรูปเข้าคลังภาพ ${files.length} รูปเรียบร้อย!`);
  } catch (err) {
    console.error(err);
    showToast('ไม่สามารถเพิ่มรูปเข้าคลังได้');
  }
  event.target.value = '';
}

async function useLibraryImageInStudio(mediaId, name) {
  const url = await getMediaBlobUrl(mediaId);
  if (!url) return showToast('ไม่พบไฟล์รูปนี้ในเครื่อง');
  const img = new Image();
  img.onload = () => {
    imgStudioUploadedImage = img;
    renderImageStudioView();
    refreshLucideIcons();
    hydrateMediaElements();
    showToast(`โหลดรูป "${name}" เข้าหน้าแต่งภาพแล้ว!`);
  };
  img.src = url;
}

async function applyLibraryImageToProjectCover(mediaId, fileName) {
  const proj = projects.find(p => p.id === imgStudioState.targetProjectId);
  if (!proj) return showToast('กรุณาเลือกโปรเจกต์เป้าหมายก่อน');
  const pub = ensureProjectPublishing(proj);
  pub.coverMediaId = mediaId;
  pub.coverFileName = fileName || 'cover.jpg';
  proj.updatedAt = 'เมื่อสักครู่';
  saveProjects();
  showToast(`ตั้งรูปจากคลังเป็นหน้าปกของ "${proj.title}" เรียบร้อย!`);
}

async function deleteLibraryImage(itemId) {
  const lib = loadImageLibrary();
  const target = lib.find(x => x.id === itemId);
  if (target?.mediaId) {
    await deleteMediaBlob(target.mediaId);
  }
  saveImageLibrary(lib.filter(x => x.id !== itemId));
  renderImageStudioView();
  refreshLucideIcons();
  hydrateMediaElements();
  showToast('ลบรูปออกจากคลังแล้ว');
}

function openImageStudioForProject(projId) {
  imgStudioState.targetProjectId = projId;
  imgStudioState.mode = 'cover_maker';
  currentTab = 'image_studio';
  updateTopTabButtons();
  pullProjectIntoCoverStudio();
  // Also auto-load project's existing cover image if available
  const proj = projects.find(p => p.id === projId);
  if (proj?.publishing?.coverMediaId) {
    getMediaBlobUrl(proj.publishing.coverMediaId).then(url => {
      if (!url) return;
      const img = new Image();
      img.onload = () => {
        imgStudioUploadedImage = img;
        redrawImageStudioCanvas();
      };
      img.src = url;
    });
  }
}

// =========================================================================
// REUSABLE IMAGE LIBRARY PICKER MODAL
// =========================================================================
let imgPickerTargetMode = 'studio_canvas'; // 'studio_canvas' | 'project_cover'
let imgPickerTargetProjId = '';
let imgPickerTag = 'all';

function openImageLibraryPicker(mode, projId = '') {
  imgPickerTargetMode = mode || 'studio_canvas';
  imgPickerTargetProjId = projId || activeProjectId || imgStudioState.targetProjectId || '';
  imgPickerTag = 'all';

  const titleEl = document.getElementById('imgPickerModalTitle');
  if (titleEl) {
    titleEl.textContent = mode === 'project_cover'
      ? 'เลือกภาพหน้าปกจากคลังรูปภาพของฉัน'
      : 'เลือกรูปภาพจากคลังมาแต่ง / ทำปก';
  }
  const searchEl = document.getElementById('imgPickerSearchInput');
  if (searchEl) searchEl.value = '';

  renderImageLibraryPickerGrid();
  document.getElementById('imageLibraryPickerModal')?.classList.remove('hidden');
  refreshLucideIcons();
}

function closeImageLibraryPicker() {
  document.getElementById('imageLibraryPickerModal')?.classList.add('hidden');
}

function setImgPickerTag(tag) {
  imgPickerTag = tag;
  renderImageLibraryPickerGrid();
}

function renderImageLibraryPickerGrid() {
  const tagWrap = document.getElementById('imgPickerTagFilters');
  const grid = document.getElementById('imgPickerGrid');
  if (!grid) return;

  if (tagWrap) {
    tagWrap.innerHTML = ['all', 'พื้นหลัง', 'ตัวละคร/ตัวเอง', 'หน้าปก', 'ทั่วไป'].map(t => `
      <button
        type="button"
        onclick="setImgPickerTag('${t}')"
        class="px-2.5 py-1 rounded-lg text-[11px] font-bold ${
          imgPickerTag === t ? 'bg-studio-purple text-white' : 'bg-cream-100 text-zinc-600 hover:bg-purple-50'
        }"
      >${t === 'all' ? 'ทั้งหมด' : t}</button>
    `).join('');
  }

  const allItems = loadImageLibrary();
  const q = (document.getElementById('imgPickerSearchInput')?.value || '').trim().toLowerCase();
  const filtered = allItems.filter(item => {
    if (imgPickerTag !== 'all' && item.tag !== imgPickerTag) return false;
    if (!q) return true;
    return (item.name || '').toLowerCase().includes(q) || (item.tag || '').toLowerCase().includes(q);
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full flex flex-col items-center justify-center py-10 text-center text-xs text-zinc-500 bg-cream-50 rounded-2xl border border-dashed border-purple-300">
        <p class="font-bold text-studio-indigo mb-1">${allItems.length === 0 ? 'ยังไม่มีรูปภาพในคลังของคุณ' : 'ไม่พบรูปภาพที่ค้นหา'}</p>
        <p class="text-[11px] text-zinc-400">กดปุ่ม "+ เพิ่มรูปเข้าคลัง" มุมขวาบนเพื่ออัปโหลดรูปเก็บไว้ใช้งานได้เลย</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <button
      type="button"
      onclick="selectImageFromLibraryPicker('${item.mediaId}', '${escapeHtml(item.name)}', '${escapeHtml(item.fileName)}')"
      class="text-left bg-cream-50 hover:bg-purple-50 rounded-2xl p-2 border-2 border-cream-200 hover:border-studio-purple transition-all flex flex-col gap-1.5 group"
    >
      <div class="relative aspect-square w-full rounded-xl overflow-hidden bg-white border border-cream-200">
        <img data-media-cover-id="${item.mediaId}" alt="${escapeHtml(item.name)}" class="hidden w-full h-full object-cover group-hover:scale-105 transition-transform" />
        <span class="absolute top-1 left-1 px-2 py-0.5 rounded-full bg-black/60 text-white text-[9px] font-bold">${escapeHtml(item.tag)}</span>
      </div>
      <p class="text-[11px] font-bold text-studio-indigo truncate w-full">${escapeHtml(item.name)}</p>
    </button>
  `).join('');

  hydrateMediaElements();
}

async function handleUploadInsidePicker(event) {
  const files = Array.from(event.target.files || []);
  if (files.length === 0) return;
  const lib = loadImageLibrary();
  try {
    for (const file of files) {
      const mediaId = `imglib_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      await saveMediaBlob(mediaId, file);
      lib.unshift({
        id: 'il_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
        mediaId,
        name: file.name.replace(/\.[^/.]+$/, ''),
        fileName: file.name,
        tag: imgPickerTag !== 'all' ? imgPickerTag : 'ทั่วไป',
        size: file.size,
        addedAt: new Date().toLocaleDateString('th-TH')
      });
    }
    saveImageLibrary(lib);
    renderImageLibraryPickerGrid();
    showToast(`เพิ่มรูปเข้าคลัง ${files.length} รูปแล้ว! คลิกที่รูปเพื่อเลือกใช้ได้เลย`);
  } catch (err) {
    showToast('ไม่สามารถเพิ่มรูปเข้าคลังได้');
  }
  event.target.value = '';
}

async function selectImageFromLibraryPicker(mediaId, name, fileName) {
  closeImageLibraryPicker();
  if (imgPickerTargetMode === 'project_cover') {
    const proj = projects.find(p => p.id === imgPickerTargetProjId);
    if (!proj) return;
    const pub = ensureProjectPublishing(proj);
    pub.coverMediaId = mediaId;
    pub.coverFileName = fileName || `${name}.jpg`;
    proj.updatedAt = 'เมื่อสักครู่';
    saveProjects();
    renderCurrentView();
    showToast(`เลือกหน้าปก "${name}" จากคลังเข้าโปรเจกต์ "${proj.title}" แล้ว!`);
    return;
  }
  // Load into Image & Cover Studio canvas
  await useLibraryImageInStudio(mediaId, name);
}

function renderImageLibrarySection() {
  const allItems = loadImageLibrary();
  const q = (imageLibrarySearch || '').trim().toLowerCase();
  const filtered = allItems.filter(item => {
    if (imageLibraryTagFilter !== 'all' && item.tag !== imageLibraryTagFilter) return false;
    if (!q) return true;
    return (item.name || '').toLowerCase().includes(q) || (item.tag || '').toLowerCase().includes(q);
  });

  return `
    <section class="mt-6 bg-white/95 rounded-3xl p-5 border-2 border-purple-200 shadow-xs space-y-4">
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-cream-200">
        <div>
          <h3 class="font-extrabold text-base text-studio-indigo flex items-center gap-2">
            <span>🖼️</span>
            <span>คลังรูปภาพของฉัน (${allItems.length} รูป) — ค้นหาและกดดึงไปแต่งปก/แต่งรูปได้ใน 1 คลิก</span>
          </h3>
          <p class="text-xs text-zinc-500 mt-0.5">เก็บรูปพื้นหลัง รูปตัวเอง ตัวละคร หรือภาพประกอบไว้ที่นี่เพื่อหยิบใช้ซ้ำได้ทุกโปรเจกต์</p>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <select id="imgLibUploadTag" class="px-2.5 py-2 rounded-xl bg-cream-50 border border-cream-200 text-xs font-bold text-studio-indigo">
            <option value="พื้นหลัง">หมวด: พื้นหลัง</option>
            <option value="ตัวละคร/ตัวเอง">หมวด: ตัวละคร/ตัวเอง</option>
            <option value="หน้าปก">หมวด: หน้าปก</option>
            <option value="ทั่วไป">หมวด: ทั่วไป</option>
          </select>
          <label class="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-studio-purple to-fuchsia-600 hover:opacity-95 text-white text-xs font-extrabold shadow-xs">
            <i data-lucide="image-plus" class="w-4 h-4"></i>
            <span>+ เพิ่มรูปเข้าคลัง (เลือกได้หลายรูป)</span>
            <input type="file" accept="image/*" multiple onchange="handleUploadToImageLibrary(event)" class="hidden" />
          </label>
        </div>
      </div>

      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div class="relative flex-1 max-w-sm">
          <i data-lucide="search" class="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"></i>
          <input
            type="text"
            value="${escapeHtml(imageLibrarySearch)}"
            oninput="imageLibrarySearch = this.value; renderImageStudioView(); refreshLucideIcons(); hydrateMediaElements();"
            placeholder="ค้นหาชื่อรูปภาพในคลัง..."
            class="w-full pl-9 pr-3 py-1.5 rounded-xl bg-cream-50 border border-cream-200 text-xs focus:outline-none focus:border-studio-purple"
          />
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${['all', 'พื้นหลัง', 'ตัวละคร/ตัวเอง', 'หน้าปก', 'ทั่วไป'].map(tag => `
            <button
              type="button"
              onclick="imageLibraryTagFilter = '${tag}'; renderImageStudioView(); refreshLucideIcons(); hydrateMediaElements();"
              class="px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                imageLibraryTagFilter === tag ? 'bg-studio-purple text-white' : 'bg-cream-100 text-zinc-600 hover:bg-purple-50'
              }"
            >${tag === 'all' ? 'ทั้งหมด' : tag}</button>
          `).join('')}
        </div>
      </div>

      ${filtered.length === 0 ? `
        <div class="bg-cream-50/80 rounded-2xl p-6 border border-dashed border-purple-300 text-center text-xs text-zinc-500">
          ${allItems.length === 0
            ? 'ยังไม่มีรูปภาพในคลัง กดปุ่ม "+ เพิ่มรูปเข้าคลัง" ด้านบนเพื่ออัปโหลดรูปที่ใช้งานบ่อยได้เลย'
            : 'ไม่พบรูปภาพที่ตรงกับคำค้นหาหรือหมวดที่เลือก'}
        </div>
      ` : `
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          ${filtered.map(item => `
            <div class="bg-cream-50 rounded-2xl p-2 border border-cream-200 hover:border-purple-300 transition-all flex flex-col justify-between gap-2">
              <div class="relative aspect-square rounded-xl overflow-hidden bg-white border border-cream-200">
                <img data-media-cover-id="${item.mediaId}" alt="${escapeHtml(item.name)}" class="hidden w-full h-full object-cover" />
                <span class="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-full bg-black/60 text-white text-[9px] font-bold">${escapeHtml(item.tag)}</span>
              </div>
              <div class="space-y-1.5">
                <p class="text-[11px] font-bold text-studio-indigo truncate" title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</p>
                <div class="flex items-center gap-1">
                  <button
                    type="button"
                    onclick="useLibraryImageInStudio('${item.mediaId}', '${escapeHtml(item.name)}')"
                    class="flex-1 py-1 rounded-lg bg-studio-purple hover:bg-purple-700 text-white text-[10px] font-bold"
                  >ใช้แต่งภาพ</button>
                  <button
                    type="button"
                    onclick="applyLibraryImageToProjectCover('${item.mediaId}', '${escapeHtml(item.fileName)}')"
                    title="ตั้งเป็นปกโปรเจกต์ที่เลือก"
                    class="px-2 py-1 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-800 text-[10px] font-bold"
                  >ทำปก</button>
                  <button
                    type="button"
                    onclick="deleteLibraryImage('${item.id}')"
                    title="ลบรูป"
                    class="px-1.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 text-[10px] font-bold"
                  >✕</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `}
    </section>
  `;
}

function renderImageStudioView() {
  const root = document.getElementById('appRoot');
  const isCover = imgStudioState.mode === 'cover_maker';
  if (!imgStudioState.targetProjectId && projects.length > 0) {
    imgStudioState.targetProjectId = projects[0].id;
  }
  const activePreset = COVER_SIZE_PRESETS.find(p => p.id === imgStudioState.sizePresetId) || COVER_SIZE_PRESETS[0];

  root.innerHTML = `
    <section class="mb-5 kawaii-hero-banner text-white rounded-3xl p-5 sm:p-6 border-2 border-purple-300/40">
      <span class="pointer-events-none select-none absolute top-3 right-10 text-xl opacity-80 cute-twinkle">🌙</span>
      <span class="pointer-events-none select-none absolute bottom-2 right-1/3 text-lg opacity-70 cute-float-slow">🦋</span>
      <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-amber-200/40 text-amber-200 text-xs font-bold mb-2">
            <i data-lucide="palette" class="w-3.5 h-3.5"></i>
            <span>สตูดิโอสร้างปกหลายแพลตฟอร์ม (รวม DistroKid 3000×3000) & แต่งรูปภาพ</span>
          </span>
          <h2 class="text-2xl font-extrabold">สร้างปกครั้งเดียว ส่งออกได้หลายขนาดตรงสเปกทุกแพลตฟอร์ม 🎨</h2>
          <p class="text-xs text-purple-100/90 mt-1">
            รองรับ DistroKid 3000×3000 (RGB JPG), YouTube 1280×720, TikTok/Reels 1080×1920, MEB E-book 1600×2560, Podcast 3000×3000, IG 4:5, Facebook และแต่งรูปทั่วไป
          </p>
        </div>

        <div class="inline-flex bg-white/15 p-1 rounded-2xl border border-white/25 gap-1 shrink-0">
          <button
            type="button"
            onclick="setImageStudioMode('cover_maker')"
            class="px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${
              isCover ? 'bg-amber-300 text-studio-black shadow-sm' : 'text-white hover:bg-white/15'
            }"
          >🎨 สร้างปกทุกแพลตฟอร์ม</button>
          <button
            type="button"
            onclick="setImageStudioMode('photo_editor')"
            class="px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${
              !isCover ? 'bg-amber-300 text-studio-black shadow-sm' : 'text-white hover:bg-white/15'
            }"
          >✨ แต่งรูปภาพทั่วไป</button>
        </div>
      </div>
    </section>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <!-- Left Controls Column -->
      <div class="lg:col-span-5 bg-white/95 rounded-3xl p-5 border-2 border-purple-200 shadow-xs space-y-4">
        <!-- Quick Pull from Any Studio Project -->
        ${isCover ? `
          <div class="bg-amber-50/80 rounded-2xl p-3 border border-amber-200 space-y-2">
            <label class="block text-[11px] font-extrabold text-amber-950">📥 ดึงข้อมูลจากผลงานในสตูดิโอมาสร้างปกอัตโนมัติ:</label>
            <div class="flex gap-2">
              <select
                id="coverSourceProjectSelect"
                onchange="imgStudioState.targetProjectId = this.value"
                class="flex-1 px-2.5 py-1.5 rounded-xl bg-white border border-amber-200 text-xs font-bold text-studio-indigo"
              >
                ${projects.map(p => {
                  const c = CATEGORIES.find(x => x.id === p.category);
                  return `<option value="${p.id}" ${imgStudioState.targetProjectId === p.id ? 'selected' : ''}>${c?.emoji || ''} ${escapeHtml(p.title)}</option>`;
                }).join('')}
              </select>
              <button
                type="button"
                onclick="pullProjectIntoCoverStudio()"
                class="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-studio-black text-xs font-extrabold whitespace-nowrap"
              >ดึงชื่อเรื่องมาใส่</button>
            </div>
          </div>
        ` : ''}

        <!-- Upload Photo -->
        <div class="bg-purple-50/70 rounded-2xl p-3.5 border border-purple-200 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p class="text-xs font-extrabold text-studio-indigo">${isCover ? '🖼️ รูปพื้นหลังปก (ไม่บังคับ)' : '📷 อัปโหลดรูปภาพที่ต้องการแต่ง'}</p>
            <p class="text-[11px] text-zinc-500">${imgStudioUploadedImage ? `โหลดรูปแล้ว (${imgStudioUploadedImage.width}×${imgStudioUploadedImage.height} px) ✓` : 'รองรับ JPG, PNG, WebP'}</p>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onclick="openImageLibraryPicker('studio_canvas')"
              class="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-300 hover:bg-amber-200 text-studio-black text-xs font-extrabold shadow-2xs"
            >
              <span>🖼️ เลือกจากคลังภาพ</span>
            </button>
            <label class="cursor-pointer inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-studio-purple hover:bg-purple-700 text-white text-xs font-bold shadow-xs">
              <i data-lucide="upload" class="w-3.5 h-3.5"></i>
              <span>${imgStudioUploadedImage ? 'อัปโหลดใหม่' : 'อัปโหลดจากเครื่อง'}</span>
              <input type="file" accept="image/*" onchange="handleImageStudioUpload(event)" class="hidden" />
            </label>
            ${imgStudioUploadedImage ? `
              <button type="button" onclick="clearImageStudioUpload()" class="px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold">ลบรูป</button>
            ` : ''}
          </div>
        </div>

        ${isCover ? renderCoverMakerControls(activePreset) : renderPhotoEditorControls()}
      </div>

      <!-- Right Live Canvas Preview & Multi-Platform Export -->
      <div class="lg:col-span-7 space-y-4">
        <div class="bg-white/95 rounded-3xl p-5 border-2 border-purple-200 shadow-xs space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="font-extrabold text-sm text-studio-indigo flex items-center gap-1.5">
                <i data-lucide="eye" class="w-4 h-4 text-studio-purple"></i>
                <span>พรีวิวขนาดจริง: ${isCover ? `${activePreset.label}` : 'โหมดแต่งรูปภาพ'}</span>
              </h3>
              ${isCover ? `<p class="text-[11px] text-purple-700 font-medium mt-0.5">${activePreset.specNote}</p>` : ''}
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onclick="downloadStudioCanvas('jpeg')"
                class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-studio-black hover:bg-zinc-800 text-amber-300 text-xs font-extrabold shadow-xs"
              >
                <i data-lucide="download" class="w-3.5 h-3.5"></i>
                <span>โหลด JPG (${isCover ? `${activePreset.w}×${activePreset.h}` : 'คมชัด'})</span>
              </button>
              <button
                type="button"
                onclick="downloadStudioCanvas('png')"
                class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cream-100 hover:bg-purple-100 border border-cream-200 text-studio-indigo text-xs font-bold"
              >
                <span>โหลด PNG</span>
              </button>
            </div>
          </div>

          <div class="bg-cream-50 rounded-2xl p-4 border border-cream-200 flex items-center justify-center min-h-[320px]">
            <canvas
              id="imageStudioCanvas"
              class="max-w-full max-h-[460px] rounded-xl shadow-lg border border-purple-200/70"
            ></canvas>
          </div>

          ${isCover ? `
            <!-- Multi-Platform Batch Export & Save Pack -->
            <div class="bg-purple-50/75 rounded-2xl p-4 border-2 border-purple-200 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-xs font-extrabold text-studio-indigo flex items-center gap-1.5">
                  <span>🚀</span>
                  <span>สร้าง & ส่งออกหลายแพลตฟอร์มพร้อมกัน (${imgStudioState.selectedMultiIds.length} ขนาดที่เลือก)</span>
                </span>
                <div class="flex flex-wrap gap-1">
                  ${PLATFORM_BUNDLES.map(b => `
                    <button
                      type="button"
                      onclick="applyPlatformBundle('${b.id}')"
                      class="px-2 py-1 rounded-lg bg-white hover:bg-purple-100 border border-purple-200 text-[10px] font-bold text-studio-indigo"
                    >${b.label}</button>
                  `).join('')}
                </div>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                ${COVER_SIZE_PRESETS.map(p => {
                  const checked = imgStudioState.selectedMultiIds.includes(p.id);
                  return `
                    <label class="cursor-pointer flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-bold transition-all ${
                      checked ? 'bg-studio-purple text-white border-studio-purple' : 'bg-white text-zinc-700 border-cream-200 hover:bg-purple-50'
                    }">
                      <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleMultiPlatformId('${p.id}')" class="accent-amber-300" />
                      <span class="truncate">${p.shortLabel}</span>
                    </label>
                  `;
                }).join('')}
              </div>

              <div class="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onclick="exportAllSelectedPlatformCovers()"
                  class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#231D34] via-studio-purple to-purple-600 hover:opacity-95 text-white text-xs font-extrabold shadow-sm"
                >
                  <i data-lucide="layers" class="w-3.5 h-3.5"></i>
                  <span>⬇️ ดาวน์โหลดทุกขนาดที่เลือกพร้อมกัน (${imgStudioState.selectedMultiIds.length} ไฟล์)</span>
                </button>
                <button
                  type="button"
                  onclick="saveMultiCoversToProject()"
                  class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs"
                >
                  <i data-lucide="save" class="w-3.5 h-3.5"></i>
                  <span>💾 บันทึกชุดปกทุกขนาดลงโปรเจกต์ที่เลือก</span>
                </button>
              </div>
            </div>
          ` : `
            <!-- Single Photo Save to Project Cover -->
            <div class="bg-emerald-50/75 rounded-2xl p-3.5 border border-emerald-200 flex flex-col sm:flex-row sm:items-center gap-2.5">
              <span class="text-xs font-extrabold text-emerald-900 shrink-0">💾 บันทึกภาพนี้เป็นปกโปรเจกต์:</span>
              <select
                onchange="imgStudioState.targetProjectId = this.value"
                class="flex-1 px-3 py-2 rounded-xl bg-white border border-emerald-200 text-xs font-bold text-studio-indigo"
              >
                ${projects.map(p => {
                  const c = CATEGORIES.find(x => x.id === p.category);
                  return `<option value="${p.id}" ${imgStudioState.targetProjectId === p.id ? 'selected' : ''}>${c?.emoji || ''} ${escapeHtml(p.title)}</option>`;
                }).join('')}
              </select>
              <button
                type="button"
                onclick="saveCanvasToProjectCover()"
                class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs whitespace-nowrap"
              >ใช้เป็นปกโปรเจกต์นี้ ✓</button>
            </div>
          `}
        </div>

        <!-- Quick AI Image Prompt Builder -->
        <div class="bg-white/95 rounded-3xl p-5 border border-cream-200 shadow-2xs space-y-3">
          <div class="flex items-center justify-between gap-2">
            <h4 class="font-extrabold text-sm text-studio-indigo flex items-center gap-1.5">
              <span>✨</span>
              <span>ตัวช่วยสร้าง Prompt เจนภาพปก AI (ตรงสัดส่วน ${activePreset.ar})</span>
            </h4>
            <button
              type="button"
              onclick="copyGeneratedCoverPrompt()"
              class="px-3 py-1.5 rounded-xl bg-studio-purple hover:bg-purple-700 text-white text-xs font-bold"
            >📋 ก๊อป Prompt</button>
          </div>
          <p id="aiCoverPromptPreview" class="text-xs font-mono bg-cream-50 p-3 rounded-xl border border-cream-200 text-studio-indigo leading-relaxed"></p>
        </div>
      </div>
    </div>

    <!-- Searchable Personal Image Library -->
    ${renderImageLibrarySection()}
  `;

  requestAnimationFrame(() => {
    redrawImageStudioCanvas();
    updateAiCoverPromptPreview();
    hydrateMediaElements();
  });
}

function renderCoverMakerControls(activePreset) {
  const isDistroKid = activePreset.id === 'distrokid_3000';
  return `
    <div class="space-y-3.5">
      <div>
        <label class="block text-[11px] font-bold text-zinc-600 mb-1">1. เลือกขนาดปกแพลตฟอร์มเพื่อพรีวิว</label>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          ${COVER_SIZE_PRESETS.map(p => `
            <button
              type="button"
              onclick="updateImgStudio('sizePresetId', '${p.id}', true)"
              class="px-2.5 py-2 rounded-xl text-[11px] font-bold border text-left transition-all ${
                imgStudioState.sizePresetId === p.id
                  ? 'bg-studio-purple text-white border-studio-purple shadow-2xs'
                  : 'bg-cream-50 hover:bg-purple-50 text-studio-indigo border-cream-200'
              }"
            >${p.label}</button>
          `).join('')}
        </div>
      </div>

      ${isDistroKid ? `
        <div class="bg-emerald-50/90 rounded-2xl p-3 border border-emerald-200 space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[11px] font-extrabold text-emerald-900">✅ กฎมาตรฐานปกเพลง DistroKid (3000×3000 px)</span>
            <label class="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-900 cursor-pointer">
              <input type="checkbox" ${imgStudioState.distrokidCleanMode ? 'checked' : ''} onchange="updateImgStudio('distrokidCleanMode', this.checked, true)" class="accent-emerald-600" />
              <span>โหมดผ่านตรวจอัตโนมัติ</span>
            </label>
          </div>
          <p class="text-[10px] text-emerald-800 leading-relaxed">
            • ขนาดไฟล์ <strong>3000×3000 px (1:1)</strong> • ไฟล์ <strong>JPG (RGB)</strong> ความละเอียดสูง<br/>
            • โหมดผ่านตรวจอัตโนมัติจะซ่อนป้ายแท็ก/สติกเกอร์ที่ไม่จำเป็น และแสดงเฉพาะ <strong>ชื่อเพลง + ชื่อศิลปิน</strong> ตามกฎ DistroKid / Apple Music / Spotify
          </p>
        </div>
      ` : ''}

      <div>
        <label class="block text-[11px] font-bold text-zinc-600 mb-1">2. ธีมสีตามหมวดหมู่</label>
        <div class="flex flex-wrap gap-1.5">
          ${COVER_THEME_PRESETS.map(t => `
            <button
              type="button"
              onclick="updateImgStudio('themeId', '${t.id}', true)"
              class="px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition-all ${
                imgStudioState.themeId === t.id
                  ? 'bg-studio-black text-amber-300 border-studio-black'
                  : 'bg-cream-50 hover:bg-purple-50 text-studio-indigo border-cream-200'
              }"
            >${t.name}</button>
          `).join('')}
        </div>
      </div>

      <div>
        <label class="block text-[11px] font-bold text-zinc-600 mb-1">${isDistroKid ? 'ชื่อเพลง / ชื่ออัลบั้ม (Song / Album Title)' : 'พาดหัวใหญ่บนปก (ขึ้นบรรทัดใหม่ได้)'}</label>
        <textarea
          rows="2"
          oninput="updateImgStudio('headline', this.value)"
          class="w-full px-3 py-2 rounded-xl bg-cream-50 border border-cream-200 text-sm font-extrabold text-studio-indigo"
        >${escapeHtml(imgStudioState.headline)}</textarea>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div>
          <label class="block text-[11px] font-bold text-zinc-600 mb-1">${isDistroKid ? 'ชื่อศิลปิน (Artist Name)' : 'คำโปรยรอง / ชื่อตอน'}</label>
          <input
            type="text"
            value="${escapeHtml(isDistroKid ? imgStudioState.artistName : imgStudioState.subtitle)}"
            oninput="updateImgStudio('${isDistroKid ? 'artistName' : 'subtitle'}', this.value)"
            class="w-full px-3 py-1.5 rounded-xl bg-cream-50 border border-cream-200 text-xs font-bold"
          />
        </div>
        <div>
          <label class="block text-[11px] font-bold text-zinc-600 mb-1">ป้ายแท็กมุมบน (ซ่อนอัตโนมัติบน DistroKid)</label>
          <input
            type="text"
            value="${escapeHtml(imgStudioState.badgeText)}"
            oninput="updateImgStudio('badgeText', this.value)"
            class="w-full px-3 py-1.5 rounded-xl bg-cream-50 border border-cream-200 text-xs font-bold"
          />
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-[11px] font-bold text-zinc-600 mb-1">ขนาดตัวอักษร (${imgStudioState.fontSize}px)</label>
          <input type="range" min="36" max="140" value="${imgStudioState.fontSize}" oninput="updateImgStudio('fontSize', Number(this.value))" class="w-full accent-purple-600" />
        </div>
        <div>
          <label class="block text-[11px] font-bold text-zinc-600 mb-1">ความมืดพื้นหลัง (${imgStudioState.dimmer}%)</label>
          <input type="range" min="0" max="75" value="${imgStudioState.dimmer}" oninput="updateImgStudio('dimmer', Number(this.value))" class="w-full accent-purple-600" />
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div class="flex items-center gap-1">
          <span class="text-[11px] font-bold text-zinc-500 mr-1">ตำแหน่ง:</span>
          ${[{ id: 'top', l: 'บน' }, { id: 'center', l: 'กลาง' }, { id: 'bottom', l: 'ล่าง' }].map(pos => `
            <button type="button" onclick="updateImgStudio('textPos', '${pos.id}', true)" class="px-2.5 py-1 rounded-lg text-[11px] font-bold ${imgStudioState.textPos === pos.id ? 'bg-studio-purple text-white' : 'bg-cream-100 text-zinc-600'}">${pos.l}</button>
          `).join('')}
        </div>
        <div class="flex items-center gap-1.5">
          <select onchange="updateImgStudio('sticker', this.value)" class="px-2 py-1 rounded-lg bg-cream-50 border border-cream-200 text-xs font-bold">
            ${['🌙🦋', '✨👑', '🎵✨', '📚🌙', '🎬🍿', '🧸🌟', '💄🎀', ''].map(st => `
              <option value="${st}" ${imgStudioState.sticker === st ? 'selected' : ''}>${st || 'ไม่มีสติกเกอร์'}</option>
            `).join('')}
          </select>
          ${['#FFFFFF', '#FDE68A', '#FBCFE8', '#1E1B4B'].map(col => `
            <button type="button" onclick="updateImgStudio('textColor', '${col}', true)" style="background:${col}" class="w-6 h-6 rounded-full border-2 ${imgStudioState.textColor === col ? 'border-studio-purple scale-110' : 'border-zinc-300'}"></button>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderPhotoEditorControls() {
  return `
    <div class="space-y-3.5">
      <div>
        <label class="block text-[11px] font-bold text-zinc-600 mb-1">1. ฟิลเตอร์แต่งรูป 1 คลิก</label>
        <div class="flex flex-wrap gap-1.5">
          ${PHOTO_FILTERS.map(f => `
            <button
              type="button"
              onclick="applyPhotoFilterPreset('${f.id}')"
              class="px-3 py-1.5 rounded-xl bg-cream-50 hover:bg-purple-100 border border-cream-200 text-xs font-bold text-studio-indigo"
            >${f.name}</button>
          `).join('')}
        </div>
      </div>

      <div class="space-y-2 bg-cream-50/70 p-3.5 rounded-2xl border border-cream-200">
        <div>
          <div class="flex justify-between text-[11px] font-bold"><span>☀️ ความสว่าง</span><span>${imgStudioState.brightness}%</span></div>
          <input type="range" min="50" max="160" value="${imgStudioState.brightness}" oninput="updateImgStudio('brightness', Number(this.value))" class="w-full accent-purple-600" />
        </div>
        <div>
          <div class="flex justify-between text-[11px] font-bold"><span>🌓 คอนทราสต์</span><span>${imgStudioState.contrast}%</span></div>
          <input type="range" min="50" max="160" value="${imgStudioState.contrast}" oninput="updateImgStudio('contrast', Number(this.value))" class="w-full accent-purple-600" />
        </div>
        <div>
          <div class="flex justify-between text-[11px] font-bold"><span>🎨 ความสดของสี</span><span>${imgStudioState.saturation}%</span></div>
          <input type="range" min="0" max="180" value="${imgStudioState.saturation}" oninput="updateImgStudio('saturation', Number(this.value))" class="w-full accent-purple-600" />
        </div>
        <div>
          <div class="flex justify-between text-[11px] font-bold"><span>🌅 โทนอุ่น / ฟิล์ม</span><span>${imgStudioState.sepia}%</span></div>
          <input type="range" min="0" max="100" value="${imgStudioState.sepia}" oninput="updateImgStudio('sepia', Number(this.value))" class="w-full accent-purple-600" />
        </div>
        <div>
          <div class="flex justify-between text-[11px] font-bold"><span>💧 ความนุ่มนวล (Blur)</span><span>${imgStudioState.blur}px</span></div>
          <input type="range" min="0" max="8" step="0.5" value="${imgStudioState.blur}" oninput="updateImgStudio('blur', Number(this.value))" class="w-full accent-purple-600" />
        </div>
      </div>

      <div class="grid grid-cols-2 gap-2.5">
        <div>
          <label class="block text-[11px] font-bold text-zinc-600 mb-1">ครอปสัดส่วน</label>
          <select onchange="updateImgStudio('cropRatio', this.value, true)" class="w-full px-3 py-1.5 rounded-xl bg-cream-50 border border-cream-200 text-xs font-bold">
            ${[{ id: 'orig', l: 'ตามภาพต้นฉบับ' }, { id: '1:1', l: '1:1 (DistroKid / IG)' }, { id: '16:9', l: '16:9 (YouTube)' }, { id: '9:16', l: '9:16 (TikTok/Reels)' }, { id: '4:5', l: '4:5 (IG/Lemon8)' }].map(r => `
              <option value="${r.id}" ${imgStudioState.cropRatio === r.id ? 'selected' : ''}>${r.l}</option>
            `).join('')}
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-bold text-zinc-600 mb-1">กรอบรูปตกแต่ง</label>
          <select onchange="updateImgStudio('frameStyle', this.value, true)" class="w-full px-3 py-1.5 rounded-xl bg-cream-50 border border-cream-200 text-xs font-bold">
            <option value="none" ${imgStudioState.frameStyle === 'none' ? 'selected' : ''}>ไม่มีกรอบ</option>
            <option value="polaroid" ${imgStudioState.frameStyle === 'polaroid' ? 'selected' : ''}>กรอบขาวโพลารอยด์</option>
            <option value="lavender" ${imgStudioState.frameStyle === 'lavender' ? 'selected' : ''}>กรอบลาเวนเดอร์ 🌙</option>
            <option value="gold" ${imgStudioState.frameStyle === 'gold' ? 'selected' : ''}>กรอบทองหรู ✨</option>
          </select>
        </div>
      </div>

      <div>
        <label class="block text-[11px] font-bold text-zinc-600 mb-1">ข้อความลายน้ำ / แคปชั่นบนรูป (ไม่บังคับ)</label>
        <input
          type="text"
          value="${escapeHtml(imgStudioState.watermarkText)}"
          oninput="updateImgStudio('watermarkText', this.value)"
          placeholder="เช่น @DAILY QUEEN 🌙"
          class="w-full px-3 py-1.5 rounded-xl bg-cream-50 border border-cream-200 text-xs font-bold"
        />
      </div>

      <div class="flex flex-wrap items-center gap-2 pt-1">
        <button type="button" onclick="rotateStudioPhoto()" class="px-3 py-1.5 rounded-xl bg-cream-100 hover:bg-purple-100 text-xs font-bold text-studio-indigo">🔄 หมุน 90°</button>
        <button type="button" onclick="flipStudioPhoto()" class="px-3 py-1.5 rounded-xl bg-cream-100 hover:bg-purple-100 text-xs font-bold text-studio-indigo">↔️ พลิกซ้าย–ขวา</button>
        <button type="button" onclick="resetPhotoEditor()" class="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-xs font-bold text-rose-700 ml-auto">รีเซ็ตค่าแต่งภาพ</button>
      </div>
    </div>
  `;
}

function pullProjectIntoCoverStudio() {
  const proj = projects.find(p => p.id === imgStudioState.targetProjectId);
  if (!proj) return;
  imgStudioState.headline = proj.publishing?.coverHeadline || proj.title || '';
  imgStudioState.subtitle = proj.episode || 'DAILY QUEEN';

  // Auto-pick matching theme & multi-platform bundle based on category
  if (proj.category === 'music_mv') {
    imgStudioState.themeId = 'music_mv';
    imgStudioState.sizePresetId = 'distrokid_3000';
    imgStudioState.selectedMultiIds = ['distrokid_3000', 'yt_16_9', 'tt_9_16'];
  } else if (proj.category === 'ebook') {
    imgStudioState.themeId = 'ebook_clean';
    imgStudioState.sizePresetId = 'ebook_meb';
    imgStudioState.selectedMultiIds = ['ebook_meb', 'ig_4_5', 'fb_banner'];
  } else if (proj.category === 'podcast') {
    imgStudioState.themeId = 'podcast_warm';
    imgStudioState.sizePresetId = 'podcast_3000';
    imgStudioState.selectedMultiIds = ['podcast_3000', 'yt_16_9', 'tt_9_16'];
  } else if (proj.category === 'content') {
    imgStudioState.themeId = 'beauty_pink';
    imgStudioState.sizePresetId = 'tt_9_16';
    imgStudioState.selectedMultiIds = ['tt_9_16', 'ig_4_5', 'fb_banner'];
  } else if (proj.category === 'short_film') {
    imgStudioState.themeId = 'short_film';
    imgStudioState.sizePresetId = 'yt_16_9';
    imgStudioState.selectedMultiIds = ['yt_16_9', 'tt_9_16', 'fb_banner'];
  } else if (proj.category === 'story') {
    imgStudioState.themeId = 'kids_story';
    imgStudioState.sizePresetId = 'yt_16_9';
    imgStudioState.selectedMultiIds = ['yt_16_9', 'tt_9_16', 'distrokid_3000'];
  }

  renderImageStudioView();
  refreshLucideIcons();
  showToast(`ดึงข้อมูล "${proj.title}" พร้อมจัดชุดแพลตฟอร์มให้อัตโนมัติแล้ว!`);
}

function toggleMultiPlatformId(presetId) {
  const idx = imgStudioState.selectedMultiIds.indexOf(presetId);
  if (idx >= 0) {
    if (imgStudioState.selectedMultiIds.length > 1) {
      imgStudioState.selectedMultiIds.splice(idx, 1);
    }
  } else {
    imgStudioState.selectedMultiIds.push(presetId);
  }
  renderImageStudioView();
  refreshLucideIcons();
}

function applyPlatformBundle(bundleId) {
  const b = PLATFORM_BUNDLES.find(x => x.id === bundleId);
  if (!b) return;
  imgStudioState.selectedMultiIds = [...b.ids];
  imgStudioState.sizePresetId = b.ids[0];
  renderImageStudioView();
  refreshLucideIcons();
  showToast(`เลือก ${b.label} แล้ว!`);
}

function setImageStudioMode(mode) {
  imgStudioState.mode = mode;
  renderImageStudioView();
  refreshLucideIcons();
}

function updateImgStudio(key, val, shouldRerender = false) {
  imgStudioState[key] = val;
  if (shouldRerender) {
    renderImageStudioView();
    refreshLucideIcons();
  } else {
    redrawImageStudioCanvas();
    updateAiCoverPromptPreview();
  }
}

function applyPhotoFilterPreset(filterId) {
  const f = PHOTO_FILTERS.find(x => x.id === filterId);
  if (!f) return;
  imgStudioState.brightness = f.b;
  imgStudioState.contrast = f.c;
  imgStudioState.saturation = f.s;
  imgStudioState.sepia = f.sepia;
  imgStudioState.blur = f.blur;
  renderImageStudioView();
  refreshLucideIcons();
}

function rotateStudioPhoto() {
  imgStudioState.rotation = (imgStudioState.rotation + 90) % 360;
  redrawImageStudioCanvas();
}

function flipStudioPhoto() {
  imgStudioState.flipH = !imgStudioState.flipH;
  redrawImageStudioCanvas();
}

function resetPhotoEditor() {
  imgStudioState.brightness = 100;
  imgStudioState.contrast = 100;
  imgStudioState.saturation = 100;
  imgStudioState.sepia = 0;
  imgStudioState.blur = 0;
  imgStudioState.rotation = 0;
  imgStudioState.flipH = false;
  imgStudioState.cropRatio = 'orig';
  imgStudioState.frameStyle = 'none';
  imgStudioState.watermarkText = '';
  renderImageStudioView();
  refreshLucideIcons();
}

function handleImageStudioUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      imgStudioUploadedImage = img;
      renderImageStudioView();
      refreshLucideIcons();
      showToast('โหลดรูปภาพเข้าสตูดิโอแล้ว!');
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
  event.target.value = '';
}

function clearImageStudioUpload() {
  imgStudioUploadedImage = null;
  renderImageStudioView();
  refreshLucideIcons();
}

function drawCoverFitImage(ctx, img, w, h) {
  const imgRatio = img.width / img.height;
  const boxRatio = w / h;
  let sx = 0, sy = 0, sw = img.width, sh = img.height;
  if (imgRatio > boxRatio) {
    sw = img.height * boxRatio;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / boxRatio;
    sy = (img.height - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
}

// Reusable renderer for ANY platform preset (used by live preview + multi-platform batch export!)
function renderCoverToCanvas(canvas, preset) {
  const ctx = canvas.getContext('2d');
  const theme = COVER_THEME_PRESETS.find(t => t.id === imgStudioState.themeId) || COVER_THEME_PRESETS[0];
  canvas.width = preset.w;
  canvas.height = preset.h;
  const W = canvas.width;
  const H = canvas.height;
  const minSide = Math.min(W, H);
  const isCleanDistroKid = preset.cleanMusicCover && imgStudioState.distrokidCleanMode;

  // 1. Background gradient
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, theme.c1);
  grad.addColorStop(0.55, theme.c2);
  grad.addColorStop(1, theme.c3);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // 2. Uploaded background image (cover-fit)
  if (imgStudioUploadedImage) {
    ctx.save();
    drawCoverFitImage(ctx, imgStudioUploadedImage, W, H);
    ctx.restore();
  }

  // 3. Soft dimmer overlay
  if (imgStudioState.dimmer > 0) {
    ctx.fillStyle = `rgba(17, 15, 28, ${imgStudioState.dimmer / 100})`;
    ctx.fillRect(0, 0, W, H);
  }

  // 4. Subtle frame border (skip on DistroKid clean mode — DistroKid prefers full-bleed art)
  const pad = Math.round(minSide * 0.05);
  if (!isCleanDistroKid) {
    ctx.strokeStyle = 'rgba(255,255,255,0.26)';
    ctx.lineWidth = Math.max(4, minSide * 0.005);
    ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);
  }

  // 5. Sticker & Badge (hidden on DistroKid Clean Mode to guarantee 100% approval!)
  if (!isCleanDistroKid) {
    if (imgStudioState.sticker) {
      ctx.font = `${Math.round(minSide * 0.085)}px "Prompt", sans-serif`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      ctx.fillText(imgStudioState.sticker, W - pad * 1.4, pad * 1.3);
    }

    if (imgStudioState.badgeText && imgStudioState.badgeText.trim()) {
      const bFont = Math.round(minSide * 0.036);
      ctx.font = `800 ${bFont}px "Prompt", sans-serif`;
      const bw = ctx.measureText(imgStudioState.badgeText.trim()).width + bFont * 1.8;
      const bh = bFont * 1.85;
      const bx = pad * 1.5;
      const by = pad * 1.4;
      ctx.fillStyle = theme.accent;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, bh / 2);
      ctx.fill();
      ctx.fillStyle = '#1E1B4B';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(imgStudioState.badgeText.trim(), bx + bFont * 0.9, by + bh / 2);
    }
  }

  // 6. Headline + Subtitle / Artist Name (scaled proportionally to minSide so 3000px & 720px look identical!)
  const lines = (imgStudioState.headline || '').split(/\r?\n/).filter(l => l.trim() !== '');
  const fSize = Math.round(imgStudioState.fontSize * (minSide / 1080));
  const lineH = fSize * 1.24;
  const subText = isCleanDistroKid ? (imgStudioState.artistName || imgStudioState.subtitle || '') : (imgStudioState.subtitle || '');
  const totalTextH = lines.length * lineH + (subText.trim() ? fSize * 0.78 : 0);

  let startY = (H - totalTextH) / 2 + fSize * 0.5;
  if (imgStudioState.textPos === 'top') startY = pad * 3.4 + fSize * 0.6;
  if (imgStudioState.textPos === 'bottom') startY = H - pad * 2.0 - totalTextH + fSize * 0.4;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `800 ${fSize}px "Prompt", sans-serif`;
  if (imgStudioState.textShadow) {
    ctx.shadowColor = 'rgba(0,0,0,0.58)';
    ctx.shadowBlur = Math.round(minSide * 0.02);
    ctx.shadowOffsetY = Math.round(minSide * 0.005);
  }
  ctx.fillStyle = imgStudioState.textColor;
  lines.forEach((line, idx) => {
    ctx.fillText(line, W / 2, startY + idx * lineH, W - pad * 3.0);
  });

  if (subText.trim()) {
    ctx.font = `600 ${Math.round(fSize * 0.44)}px "Prompt", sans-serif`;
    ctx.fillStyle = theme.accent;
    ctx.fillText(subText.trim(), W / 2, startY + lines.length * lineH + fSize * 0.28, W - pad * 3.0);
  }
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
}

function redrawImageStudioCanvas() {
  const canvas = document.getElementById('imageStudioCanvas');
  if (!canvas) return;

  if (imgStudioState.mode === 'cover_maker') {
    const preset = COVER_SIZE_PRESETS.find(p => p.id === imgStudioState.sizePresetId) || COVER_SIZE_PRESETS[0];
    renderCoverToCanvas(canvas, preset);
    return;
  }

  // PHOTO EDITOR MODE
  const ctx = canvas.getContext('2d');
  let targetW = 1080;
  let targetH = 1080;
  if (imgStudioUploadedImage) {
    const isRot90 = imgStudioState.rotation === 90 || imgStudioState.rotation === 270;
    const natW = isRot90 ? imgStudioUploadedImage.height : imgStudioUploadedImage.width;
    const natH = isRot90 ? imgStudioUploadedImage.width : imgStudioUploadedImage.height;
    const scale = Math.min(1, 1400 / Math.max(natW, natH));
    targetW = Math.round(natW * scale);
    targetH = Math.round(natH * scale);
  }
  if (imgStudioState.cropRatio === '1:1') { targetW = 1080; targetH = 1080; }
  if (imgStudioState.cropRatio === '16:9') { targetW = 1280; targetH = 720; }
  if (imgStudioState.cropRatio === '9:16') { targetW = 1080; targetH = 1920; }
  if (imgStudioState.cropRatio === '4:5') { targetW = 1080; targetH = 1350; }

  const framePad = imgStudioState.frameStyle === 'none' ? 0 : Math.round(Math.min(targetW, targetH) * 0.055);
  const bottomExtra = imgStudioState.frameStyle === 'polaroid' ? Math.round(framePad * 1.8) : 0;

  canvas.width = targetW + framePad * 2;
  canvas.height = targetH + framePad * 2 + bottomExtra;

  if (imgStudioState.frameStyle === 'polaroid') {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  } else if (imgStudioState.frameStyle === 'lavender') {
    const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    g.addColorStop(0, '#E9D5FF');
    g.addColorStop(1, '#FDE68A');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  } else if (imgStudioState.frameStyle === 'gold') {
    const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    g.addColorStop(0, '#92400E');
    g.addColorStop(0.5, '#FDE047');
    g.addColorStop(1, '#B45309');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  } else {
    ctx.fillStyle = '#F5EEFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  if (!imgStudioUploadedImage) {
    ctx.fillStyle = '#4C3575';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 34px "Prompt", sans-serif';
    ctx.fillText('📷 กรุณาเลือกรูปภาพทางด้านซ้ายเพื่อเริ่มแต่งรูป', canvas.width / 2, canvas.height / 2);
    return;
  }

  ctx.save();
  ctx.beginPath();
  ctx.rect(framePad, framePad, targetW, targetH);
  ctx.clip();

  ctx.filter = `brightness(${imgStudioState.brightness}%) contrast(${imgStudioState.contrast}%) saturate(${imgStudioState.saturation}%) sepia(${imgStudioState.sepia}%) blur(${imgStudioState.blur}px)`;
  ctx.translate(framePad + targetW / 2, framePad + targetH / 2);
  ctx.rotate((imgStudioState.rotation * Math.PI) / 180);
  ctx.scale(imgStudioState.flipH ? -1 : 1, 1);

  const isRot90 = imgStudioState.rotation === 90 || imgStudioState.rotation === 270;
  const drawW = isRot90 ? targetH : targetW;
  const drawH = isRot90 ? targetW : targetH;
  ctx.translate(-drawW / 2, -drawH / 2);
  drawCoverFitImage(ctx, imgStudioUploadedImage, drawW, drawH);
  ctx.restore();

  if (imgStudioState.watermarkText && imgStudioState.watermarkText.trim()) {
    const wf = Math.round(Math.min(canvas.width, canvas.height) * 0.038);
    ctx.font = `700 ${wf}px "Prompt", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillStyle = imgStudioState.frameStyle === 'polaroid' ? '#311B63' : '#FFFFFF';
    if (imgStudioState.frameStyle !== 'polaroid') {
      ctx.shadowColor = 'rgba(0,0,0,0.6)';
      ctx.shadowBlur = 10;
    }
    ctx.fillText(imgStudioState.watermarkText.trim(), canvas.width / 2, canvas.height - Math.max(24, framePad * 0.6));
    ctx.shadowBlur = 0;
  }
}

function downloadStudioCanvas(format) {
  const canvas = document.getElementById('imageStudioCanvas');
  if (!canvas) return;
  const preset = COVER_SIZE_PRESETS.find(p => p.id === imgStudioState.sizePresetId);
  const mime = format === 'jpeg' ? 'image/jpeg' : 'image/png';
  const ext = format === 'jpeg' ? 'jpg' : 'png';
  const base = sanitizeFileName((imgStudioState.headline || 'DAILY_QUEEN').split('\n')[0]);
  const tag = imgStudioState.mode === 'cover_maker' && preset ? `${preset.platform}_${preset.w}x${preset.h}` : 'Edited';
  const link = document.createElement('a');
  link.download = `${base}_${tag}.${ext}`;
  link.href = canvas.toDataURL(mime, preset?.quality || 0.95);
  link.click();
  showToast(`ดาวน์โหลด ${base}_${tag}.${ext} เรียบร้อย!`);
}

async function exportAllSelectedPlatformCovers() {
  const selected = COVER_SIZE_PRESETS.filter(p => imgStudioState.selectedMultiIds.includes(p.id));
  if (selected.length === 0) return showToast('กรุณาเลือกอย่างน้อย 1 แพลตฟอร์ม');

  const offCanvas = document.createElement('canvas');
  const base = sanitizeFileName((imgStudioState.headline || 'DAILY_QUEEN').split('\n')[0]);

  for (let i = 0; i < selected.length; i++) {
    const preset = selected[i];
    renderCoverToCanvas(offCanvas, preset);
    const mime = preset.format === 'jpeg' ? 'image/jpeg' : 'image/png';
    const ext = preset.format === 'jpeg' ? 'jpg' : 'png';
    const link = document.createElement('a');
    link.download = `${base}_${preset.platform}_${preset.w}x${preset.h}.${ext}`;
    link.href = offCanvas.toDataURL(mime, preset.quality || 0.95);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    await new Promise(r => setTimeout(r, 250));
  }
  showToast(`ดาวน์โหลดปกครบทั้ง ${selected.length} แพลตฟอร์มเรียบร้อยแล้ว!`);
}

async function saveMultiCoversToProject() {
  const proj = projects.find(p => p.id === imgStudioState.targetProjectId);
  if (!proj) return showToast('กรุณาเลือกโปรเจกต์ก่อน');
  const selected = COVER_SIZE_PRESETS.filter(p => imgStudioState.selectedMultiIds.includes(p.id));
  if (selected.length === 0) return showToast('กรุณาเลือกอย่างน้อย 1 แพลตฟอร์ม');

  const pub = ensureProjectPublishing(proj);
  if (!Array.isArray(pub.multiCovers)) pub.multiCovers = [];

  const offCanvas = document.createElement('canvas');
  const base = sanitizeFileName(proj.title || 'cover');

  try {
    for (let i = 0; i < selected.length; i++) {
      const preset = selected[i];
      renderCoverToCanvas(offCanvas, preset);
      const mime = preset.format === 'jpeg' ? 'image/jpeg' : 'image/png';
      const ext = preset.format === 'jpeg' ? 'jpg' : 'png';
      const blob = await new Promise(resolve => offCanvas.toBlob(resolve, mime, preset.quality || 0.95));
      if (!blob) continue;

      const mediaId = `mcover_${proj.id}_${preset.id}_${Date.now()}`;
      await saveMediaBlob(mediaId, blob);

      // Replace existing cover for same platform if present
      const existingIdx = pub.multiCovers.findIndex(mc => mc.presetId === preset.id);
      if (existingIdx >= 0 && pub.multiCovers[existingIdx].mediaId) {
        await deleteMediaBlob(pub.multiCovers[existingIdx].mediaId);
        pub.multiCovers.splice(existingIdx, 1);
      }

      const fileName = `${base}_${preset.platform}_${preset.w}x${preset.h}.${ext}`;
      pub.multiCovers.push({
        presetId: preset.id,
        platform: preset.platform,
        label: preset.shortLabel,
        dimensions: `${preset.w}×${preset.h}`,
        mediaId,
        fileName
      });

      // Also set primary cover to the first selected preset
      if (i === 0) {
        pub.coverMediaId = mediaId;
        pub.coverFileName = fileName;
        pub.coverAspect = preset.aspect || '16:9';
        if (imgStudioState.headline?.trim()) {
          pub.coverHeadline = imgStudioState.headline.replace(/\n/g, ' ').trim();
        }
      }
    }

    proj.updatedAt = 'เมื่อสักครู่';
    saveProjects();
    showToast(`บันทึกชุดปก ${selected.length} ขนาดลงโปรเจกต์ "${proj.title}" เรียบร้อย!`);
  } catch (err) {
    console.error(err);
    showToast('บันทึกชุดปกไม่สำเร็จ');
  }
}

async function saveCanvasToProjectCover() {
  const canvas = document.getElementById('imageStudioCanvas');
  const proj = projects.find(p => p.id === imgStudioState.targetProjectId);
  if (!canvas || !proj) return showToast('กรุณาเลือกโปรเจกต์ก่อน');

  canvas.toBlob(async (blob) => {
    if (!blob) return;
    const pub = ensureProjectPublishing(proj);
    try {
      if (pub.coverMediaId) await deleteMediaBlob(pub.coverMediaId);
      const mediaId = `cover_${proj.id}_${Date.now()}`;
      await saveMediaBlob(mediaId, blob);
      pub.coverMediaId = mediaId;
      pub.coverFileName = `cover_${sanitizeFileName(proj.title)}.png`;
      pub.coverAspect = '16:9';
      proj.updatedAt = 'เมื่อสักครู่';
      saveProjects();
      showToast(`บันทึกหน้าปกเข้าโปรเจกต์ "${proj.title}" เรียบร้อย!`);
    } catch (err) {
      showToast('บันทึกหน้าปกไม่สำเร็จ');
    }
  }, 'image/png');
}

function updateAiCoverPromptPreview() {
  const el = document.getElementById('aiCoverPromptPreview');
  if (!el) return;
  const preset = COVER_SIZE_PRESETS.find(p => p.id === imgStudioState.sizePresetId) || COVER_SIZE_PRESETS[0];
  const theme = COVER_THEME_PRESETS.find(t => t.id === imgStudioState.themeId) || COVER_THEME_PRESETS[0];
  const headlineClean = (imgStudioState.headline || 'Creator Studio').replace(/\n/g, ' ').trim();
  const extraRule = preset.cleanMusicCover
    ? ', official album cover artwork for DistroKid Spotify Apple Music, clean square composition, no logos, no URLs, ultra crisp 3000x3000 quality'
    : `, high-converting ${preset.platform} cover art, clear negative space for headline`;
  el.textContent = `Artwork for "${headlineClean}", theme: ${theme.name}, dreamy pastel lavender & moonlight gold aesthetic${extraRule} --ar ${preset.ar}`;
}

function copyGeneratedCoverPrompt() {
  const el = document.getElementById('aiCoverPromptPreview');
  if (!el?.textContent) return;
  copyToClipboard(el.textContent, 'คัดลอก Prompt สร้างภาพปก AI เรียบร้อย!');
}

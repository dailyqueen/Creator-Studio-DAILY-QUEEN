// =========================================================================
// Creator Studio DAILY QUEEN — Extended Studio Tools
// 1. Scene Video Clips & Sequential Editing Preview
// 2. E-book Chapter Compiler & Complete Book Download (.doc / .pdf / .txt)
// 3. Music Lyric Timing Tapper Artifact & Timed MV Prompt Generator
// 4. Ready-to-Post Hub (พร้อมโพสต์เผยแพร่) with Eye-Toggle Selective Copy
// =========================================================================

let workspaceSubTab = 'scenes'; // 'scenes' | 'roster' | 'audio_stems' | 'ebook_compile' | 'lyric_tapper' | 'publish_pack'
let publishHubTab = 'ready'; // 'ready' (พร้อมโพสต์) | 'published' (เผยแพร่แล้ว)
let publishCategoryFilter = 'all';
let publishStatusFilter = 'all';
let sequencePlayingIndex = -1;
let tapperSelectedTrackId = '';

const PUBLISH_FIELDS_META = [
  { key: 'title', label: 'ชื่อเรื่อง / ตอน' },
  { key: 'coverHeadline', label: 'ข้อความหน้าปก' },
  { key: 'caption', label: 'แคปชั่นโพสต์' },
  { key: 'hashtags', label: 'แฮชแท็ก' },
  { key: 'extraScript', label: 'เนื้อเพลงพร้อมเวลา MV / บทสรุป' }
];

function ensurePublishVisibility(pub) {
  if (!pub.visibleFields) {
    pub.visibleFields = {
      title: true,
      coverHeadline: true,
      caption: true,
      hashtags: true,
      extraScript: true
    };
  }
  if (!pub.status) pub.status = 'พร้อมโพสต์';
  if (pub.cardOpen === undefined) pub.cardOpen = true;
  return pub;
}

function setWorkspaceSubTab(tabName) {
  workspaceSubTab = tabName;
  sequencePlayingIndex = -1;
  renderStudioWorkspace();
  refreshLucideIcons();
}

// =========================================================================
// 1. SCENE VIDEO UPLOAD & SEQUENTIAL EDITING TIMELINE
// =========================================================================
async function handleUploadSceneVideo(event, sceneId) {
  const file = event.target.files?.[0];
  if (!file) return;
  const proj = projects.find(p => p.id === activeProjectId);
  const sc = proj?.scenes?.find(s => s.id === sceneId);
  if (!proj || !sc) return;
  try {
    if (sc.videoMediaId) {
      await deleteMediaBlob(sc.videoMediaId);
    }
    const mediaId = `sc_video_${sc.id}_${Date.now()}`;
    await saveMediaBlob(mediaId, file);
    sc.videoMediaId = mediaId;
    sc.videoFileName = file.name;
    sc.videoSize = file.size;
    proj.updatedAt = 'เมื่อสักครู่';
    saveProjects();
    renderStudioWorkspace();
    refreshLucideIcons();
    showToast(`เพิ่มวิดีโอใน "${sc.title}" เรียบร้อย!`);
  } catch (err) {
    console.error(err);
    showToast('ไม่สามารถบันทึกไฟล์วิดีโอฉากนี้ได้');
  }
  event.target.value = '';
}

async function removeSceneVideo(sceneId) {
  const proj = projects.find(p => p.id === activeProjectId);
  const sc = proj?.scenes?.find(s => s.id === sceneId);
  if (!sc?.videoMediaId) return;
  await deleteMediaBlob(sc.videoMediaId);
  sc.videoMediaId = '';
  sc.videoFileName = '';
  sc.videoSize = 0;
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
  showToast('ลบคลิปวิดีโอของฉากนี้แล้ว');
}

function renderVideoSequenceBar(proj) {
  const scenes = proj?.scenes || [];
  const videoScenes = scenes.filter(s => s.videoMediaId);
  const audioScenes = scenes.filter(s => s.audioMediaId);

  return `
    <div class="bg-gradient-to-r from-studio-black via-studio-indigo to-purple-950 text-white rounded-3xl p-4 sm:p-5 border border-purple-400/25 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span class="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-300">
            <i data-lucide="clapperboard" class="w-3.5 h-3.5"></i>
            <span>แถบเรียงฉากตัดต่อวิดีโอ & เสียงพากย์ (${scenes.length} ฉาก • วิดีโอ ${videoScenes.length} • เสียงพากย์ ${audioScenes.length})</span>
          </span>
          <p class="text-xs text-purple-200/85 mt-0.5">อัปโหลดคลิปวิดีโอและเสียงพากย์ในแต่ละฉากด้านล่าง แล้วกดปุ่ม ▲ ▼ เพื่อเรียงลำดับตัดต่อได้เลย</p>
        </div>
        ${videoScenes.length > 0 ? `
          <div class="flex items-center gap-2">
            <button
              type="button"
              onclick="startVideoSequencePreview()"
              class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-studio-black text-xs font-extrabold shadow"
            >
              <i data-lucide="play" class="w-3.5 h-3.5"></i>
              <span>เล่นพรีวิวเรียงฉาก (${videoScenes.length} คลิป)</span>
            </button>
          </div>
        ` : ''}
      </div>

      ${scenes.length > 0 ? `
        <div class="flex items-center gap-2 overflow-x-auto pb-1">
          ${scenes.map((sc, i) => `
            <div class="flex-shrink-0 px-3 py-2 rounded-xl border text-xs ${
              sc.videoMediaId ? 'bg-white/15 border-amber-300/50 text-white' : 'bg-white/5 border-white/15 text-purple-200'
            }">
              <div class="flex items-center gap-1.5 font-bold">
                <span class="w-5 h-5 rounded-md bg-studio-purple text-white text-[10px] flex items-center justify-center">${i + 1}</span>
                <span class="max-w-[140px] truncate">${escapeHtml(sc.title)}</span>
              </div>
              <div class="flex items-center gap-2 mt-1 text-[10px]">
                <span>${sc.videoMediaId ? '🎬 มีคลิปแล้ว' : '⏳ รอคลิป'}</span>
                <span>${sc.audioMediaId ? '🎙️ มีเสียงพากย์' : '🔇 รอเสียง'}</span>
              </div>
            </div>
          `).join('')}
        </div>
      ` : ''}

      <div id="sequencePlayerBox" class="hidden bg-black/50 rounded-2xl p-3 border border-white/15 space-y-2">
        <div class="flex items-center justify-between text-xs">
          <span id="sequenceNowPlayingLabel" class="font-bold text-amber-300">กำลังเล่น...</span>
          <button type="button" onclick="stopVideoSequencePreview()" class="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold">ปิดพรีวิว</button>
        </div>
        <video id="sequencePreviewVideo" controls class="w-full max-h-72 rounded-xl bg-black"></video>
        <audio id="sequencePreviewAudio" class="hidden"></audio>
      </div>
    </div>
  `;
}

async function startVideoSequencePreview() {
  const proj = projects.find(p => p.id === activeProjectId);
  const videoScenes = (proj?.scenes || []).filter(s => s.videoMediaId);
  if (videoScenes.length === 0) return showToast('กรุณาเพิ่มคลิปวิดีโออย่างน้อย 1 ฉากก่อน');

  const box = document.getElementById('sequencePlayerBox');
  const videoEl = document.getElementById('sequencePreviewVideo');
  const audioEl = document.getElementById('sequencePreviewAudio');
  const labelEl = document.getElementById('sequenceNowPlayingLabel');
  if (!box || !videoEl) return;

  box.classList.remove('hidden');
  sequencePlayingIndex = 0;

  async function playAt(idx) {
    if (idx < 0 || idx >= videoScenes.length) {
      labelEl.textContent = 'เล่นครบทุกฉากเรียบร้อยแล้ว ✓';
      if (audioEl) audioEl.pause();
      return;
    }
    const sc = videoScenes[idx];
    const vUrl = await getMediaBlobUrl(sc.videoMediaId);
    const aUrl = sc.audioMediaId ? await getMediaBlobUrl(sc.audioMediaId) : '';
    labelEl.textContent = `กำลังเล่นฉาก ${idx + 1}/${videoScenes.length} : ${sc.title}`;
    videoEl.src = vUrl;
    videoEl.play().catch(() => {});
    if (audioEl) {
      audioEl.pause();
      if (aUrl) {
        audioEl.src = aUrl;
        audioEl.currentTime = 0;
        audioEl.play().catch(() => {});
      }
    }
  }

  videoEl.onended = () => {
    sequencePlayingIndex += 1;
    playAt(sequencePlayingIndex);
  };
  playAt(0);
}

function stopVideoSequencePreview() {
  const box = document.getElementById('sequencePlayerBox');
  const videoEl = document.getElementById('sequencePreviewVideo');
  const audioEl = document.getElementById('sequencePreviewAudio');
  if (videoEl) {
    videoEl.pause();
    videoEl.src = '';
  }
  if (audioEl) {
    audioEl.pause();
    audioEl.src = '';
  }
  if (box) box.classList.add('hidden');
  sequencePlayingIndex = -1;
}

// =========================================================================
// 2. E-BOOK COMPILER & COMPLETE BOOK DOWNLOAD (.doc / .pdf / .txt)
// =========================================================================
function renderEbookCompilerPanel(proj) {
  const chapters = proj.scenes || [];
  const meta = proj.ebookMeta || {};
  const pub = ensureProjectPublishing(proj);
  const totalChars = chapters.reduce((sum, ch) => sum + (ch.dialogue || '').length, 0);
  const totalWordsEst = Math.max(1, Math.round(totalChars / 4.5));

  return `
    <div class="space-y-5">
      <div class="bg-gradient-to-br from-indigo-950 via-studio-indigo to-purple-950 text-white rounded-3xl p-5 sm:p-6 border border-indigo-400/25 space-y-4">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/30 border border-indigo-300/40 text-indigo-200 text-xs font-bold mb-2">
              <i data-lucide="book-open-check" class="w-3.5 h-3.5"></i>
              <span>ห้องรวมเล่มอีบุ๊ก & ส่งออกไฟล์เล่มสมบูรณ์</span>
            </span>
            <h3 class="text-xl font-extrabold">${escapeHtml(proj.title)}</h3>
            <p class="text-xs text-indigo-200 mt-0.5">
              ทั้งหมด ${chapters.length} บท/ตอน • ประมาณ ${totalWordsEst.toLocaleString()} คำ (${totalChars.toLocaleString()} ตัวอักษร)
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onclick="openNewSceneModal()"
              class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold"
            >
              <i data-lucide="plus" class="w-4 h-4"></i>
              <span>+ เพิ่มบท/ตอนใหม่</span>
            </button>
            <button
              type="button"
              onclick="downloadCompiledEbookDoc()"
              class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-studio-black text-xs font-extrabold shadow"
            >
              <i data-lucide="file-text" class="w-4 h-4"></i>
              <span>โหลดเล่มสมบูรณ์ (.doc)</span>
            </button>
            <button
              id="exportEbookPdfBtn"
              type="button"
              onclick="downloadCompiledEbookPdf()"
              class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-studio-black text-xs font-extrabold shadow"
            >
              <i data-lucide="file-down" class="w-4 h-4"></i>
              <span>โหลดเล่มสมบูรณ์ (.pdf)</span>
            </button>
            <button
              type="button"
              onclick="downloadCompiledEbookTxt()"
              class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold"
            >
              <span>.txt</span>
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 bg-white/10 p-3.5 rounded-2xl border border-white/15">
          <div>
            <label class="block text-[11px] text-indigo-200 font-semibold mb-1">ชื่อผู้เขียน (Author)</label>
            <input
              type="text"
              value="${escapeHtml(meta.author || 'DAILY QUEEN')}"
              onchange="updateEbookMeta('author', this.value)"
              class="w-full px-3 py-1.5 rounded-xl bg-black/35 border border-white/20 text-xs text-white font-bold"
            />
          </div>
          <div>
            <label class="block text-[11px] text-indigo-200 font-semibold mb-1">คำโปรยปก / Subtitle</label>
            <input
              type="text"
              value="${escapeHtml(meta.subtitle || proj.episode || '')}"
              onchange="updateEbookMeta('subtitle', this.value)"
              class="w-full px-3 py-1.5 rounded-xl bg-black/35 border border-white/20 text-xs text-white"
            />
          </div>
          <div>
            <label class="block text-[11px] text-indigo-200 font-semibold mb-1">แนบไฟล์เล่มสำเร็จรูป (PDF/EPUB ที่ทำเสร็จแล้ว)</label>
            <div class="flex items-center gap-2">
              <label class="cursor-pointer inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-bold">
                <i data-lucide="upload" class="w-3.5 h-3.5"></i>
                <span>${pub.finalBookMediaId ? 'เปลี่ยนไฟล์' : 'อัปโหลดไฟล์เล่ม'}</span>
                <input type="file" accept=".pdf,.epub,.doc,.docx" onchange="handleUploadFinalBook(event)" class="hidden" />
              </label>
              ${pub.finalBookMediaId ? `
                <a data-media-download-id="${pub.finalBookMediaId}" download="${escapeHtml(pub.finalBookFileName || 'ebook.pdf')}" class="text-xs text-amber-300 underline truncate max-w-[130px]">${escapeHtml(pub.finalBookFileName || 'ดาวน์โหลด')}</a>
                <button type="button" onclick="removeFinalBook()" class="text-rose-300 hover:text-rose-200 text-xs">✕</button>
              ` : `<span class="text-[11px] text-indigo-200/70">ยังไม่ได้แนบ</span>`}
            </div>
          </div>
        </div>
      </div>

      <!-- Compiled Book Preview (Also used for PDF generation) -->
      <div id="compiledEbookPreviewArea" class="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-xs space-y-6">
        <div class="text-center border-b border-cream-200 pb-6 space-y-2">
          ${pub.coverMediaId ? `
            <img data-media-cover-id="${pub.coverMediaId}" alt="ปกหนังสือ" class="hidden w-40 mx-auto rounded-2xl shadow-md mb-4 object-cover" />
          ` : ''}
          <span class="inline-block px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-bold">
            ${escapeHtml(meta.subType || 'อีบุ๊ก')}
          </span>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-studio-indigo">${escapeHtml(proj.title)}</h2>
          <p class="text-sm text-zinc-500">${escapeHtml(meta.subtitle || proj.episode || '')}</p>
          <p class="text-xs font-bold text-studio-purple pt-1">โดย ${escapeHtml(meta.author || 'DAILY QUEEN')}</p>
        </div>

        <!-- Table of Contents -->
        <div class="bg-cream-50 rounded-2xl p-4 border border-cream-200">
          <h4 class="font-extrabold text-sm text-studio-indigo mb-2">สารบัญ (${chapters.length} ตอน)</h4>
          <ol class="list-decimal list-inside space-y-1 text-xs text-zinc-700">
            ${chapters.map(ch => `<li class="font-medium">${escapeHtml(ch.title)}</li>`).join('')}
          </ol>
        </div>

        <!-- All Chapters Compiled -->
        <div class="space-y-6">
          ${chapters.length === 0 ? `
            <p class="text-xs text-zinc-400 italic text-center py-4">ยังไม่มีบท/ตอน กด "+ เพิ่มบท/ตอนใหม่" เพื่อเริ่มเขียนได้เลย</p>
          ` : chapters.map((ch, idx) => `
            <article class="space-y-2 pb-5 border-b border-cream-100 last:border-b-0">
              <div class="flex items-center justify-between gap-2">
                <h4 class="text-base font-extrabold text-studio-indigo">${idx + 1}. ${escapeHtml(ch.title)}</h4>
                <div class="flex items-center gap-1 no-print">
                  <button onclick="moveScene('${ch.id}', -1)" ${idx === 0 ? 'disabled' : ''} class="px-2 py-0.5 rounded bg-cream-100 text-[10px] font-bold disabled:opacity-35">▲</button>
                  <button onclick="moveScene('${ch.id}', 1)" ${idx === chapters.length - 1 ? 'disabled' : ''} class="px-2 py-0.5 rounded bg-cream-100 text-[10px] font-bold disabled:opacity-35">▼</button>
                </div>
              </div>
              <textarea
                rows="4"
                onchange="updateSceneField('${ch.id}', 'dialogue', this.value)"
                placeholder="พิมพ์เนื้อหาของตอนที่ ${idx + 1} ที่นี่..."
                class="w-full px-3.5 py-2.5 rounded-2xl bg-cream-50/70 border border-cream-200 text-sm text-zinc-800 leading-relaxed focus:bg-white focus:outline-none focus:border-studio-purple"
              >${escapeHtml(ch.dialogue || '')}</textarea>
            </article>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function downloadCompiledEbookDoc() {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  const meta = proj.ebookMeta || {};
  const chapters = proj.scenes || [];
  const docHtml = `<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8">
<title>${escapeHtml(proj.title)}</title>
<style>
  body { font-family: 'TH Sarabun New', 'Prompt', sans-serif; line-height: 1.8; color: #1a1a1a; padding: 36px; }
  h1 { text-align: center; color: #1E1B4B; margin-bottom: 6px; }
  .subtitle { text-align: center; color: #555; margin-bottom: 4px; }
  .author { text-align: center; color: #7C3AED; font-weight: bold; margin-bottom: 32px; }
  h2 { color: #1E1B4B; border-bottom: 1px solid #ddd; padding-bottom: 4px; margin-top: 28px; }
  p { white-space: pre-wrap; font-size: 16pt; }
</style>
</head>
<body>
  <h1>${escapeHtml(proj.title)}</h1>
  <div class="subtitle">${escapeHtml(meta.subtitle || proj.episode || '')}</div>
  <div class="author">โดย ${escapeHtml(meta.author || 'DAILY QUEEN')}</div>
  <hr />
  <h2>สารบัญ</h2>
  <ol>${chapters.map(c => `<li>${escapeHtml(c.title)}</li>`).join('')}</ol>
  ${chapters.map((c, i) => `<h2>${i + 1}. ${escapeHtml(c.title)}</h2><p>${escapeHtml(c.dialogue || '')}</p>`).join('')}
</body>
</html>`;
  triggerFileDownload(docHtml, `${sanitizeFileName(proj.title)}_Complete.doc`, 'application/msword;charset=utf-8');
  showToast('ดาวน์โหลดไฟล์อีบุ๊กเล่มสมบูรณ์ (.doc) เรียบร้อย!');
}

function downloadCompiledEbookTxt() {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  const meta = proj.ebookMeta || {};
  const chapters = proj.scenes || [];
  const lines = [
    proj.title,
    meta.subtitle || proj.episode || '',
    `โดย ${meta.author || 'DAILY QUEEN'}`,
    '========================================',
    '',
    ...chapters.flatMap((c, i) => [`[${i + 1}] ${c.title}`, c.dialogue || '', '----------------------------------------', ''])
  ];
  triggerFileDownload(lines.join('\n'), `${sanitizeFileName(proj.title)}_Complete.txt`, 'text/plain;charset=utf-8');
  showToast('ดาวน์โหลดไฟล์ข้อความ (.txt) เรียบร้อย!');
}

async function downloadCompiledEbookPdf() {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  await exportElementToPDF('compiledEbookPreviewArea', 'exportEbookPdfBtn', `Ebook_${sanitizeFileName(proj.title)}`);
}

async function handleUploadFinalBook(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  const pub = ensureProjectPublishing(proj);
  try {
    if (pub.finalBookMediaId) await deleteMediaBlob(pub.finalBookMediaId);
    const mediaId = `book_${proj.id}_${Date.now()}`;
    await saveMediaBlob(mediaId, file);
    pub.finalBookMediaId = mediaId;
    pub.finalBookFileName = file.name;
    saveProjects();
    renderStudioWorkspace();
    refreshLucideIcons();
    showToast(`แนบไฟล์เล่ม "${file.name}" เรียบร้อย!`);
  } catch (err) {
    showToast('ไม่สามารถบันทึกไฟล์หนังสือได้');
  }
  event.target.value = '';
}

async function removeFinalBook() {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj?.publishing?.finalBookMediaId) return;
  await deleteMediaBlob(proj.publishing.finalBookMediaId);
  proj.publishing.finalBookMediaId = '';
  proj.publishing.finalBookFileName = '';
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
  showToast('ลบไฟล์หนังสือที่แนบแล้ว');
}

// =========================================================================
// 3. MUSIC LYRIC TIMING TAPPER ARTIFACT & MV TIMED PROMPT GENERATOR
// =========================================================================
function ensureTimedLyrics(proj) {
  if (!proj.musicStudio) {
    proj.musicStudio = { stylePrompt: '', lyrics: '', timedLines: [] };
  }
  if (!Array.isArray(proj.musicStudio.timedLines)) {
    proj.musicStudio.timedLines = [];
  }
  if (!proj.musicStudio.audioStems) {
    proj.musicStudio.audioStems = { demo: null, vocals: null, instrumental: null, my_voice: null };
  }
  if (!proj.musicStudio.rawVideos) {
    proj.musicStudio.rawVideos = { v916: null, v169: null };
  }
  if (!proj.musicStudio.activeRawRatio) {
    proj.musicStudio.activeRawRatio = '9:16';
  }
  return proj.musicStudio;
}

const MUSIC_AUDIO_STEMS_META = [
  { key: 'demo', icon: '🎧', label: 'เสียง Demo (เพลงเต็ม)', badgeCls: 'bg-purple-100 text-purple-800', borderCls: 'border-purple-200' },
  { key: 'vocals', icon: '🎤', label: 'เฉพาะเสียงร้อง (Vocals)', badgeCls: 'bg-pink-100 text-pink-800', borderCls: 'border-pink-200' },
  { key: 'instrumental', icon: '🎹', label: 'เฉพาะเสียงดนตรี (Instrumental)', badgeCls: 'bg-indigo-100 text-indigo-800', borderCls: 'border-indigo-200' },
  { key: 'my_voice', icon: '🎙️', label: 'เสียงตัวเอง (อัดร้องเอง)', badgeCls: 'bg-amber-100 text-amber-900', borderCls: 'border-amber-300' }
];

async function handleUploadMusicStem(event, stemKey, targetProjId) {
  const file = event.target.files?.[0];
  if (!file) return;
  const proj = projects.find(p => p.id === (targetProjId || activeProjectId));
  if (!proj) return;
  const ms = ensureTimedLyrics(proj);
  try {
    const prev = ms.audioStems[stemKey];
    if (prev?.mediaId) await deleteMediaBlob(prev.mediaId);
    const mediaId = `stem_${stemKey}_${proj.id}_${Date.now()}`;
    await saveMediaBlob(mediaId, file);
    ms.audioStems[stemKey] = {
      mediaId,
      fileName: file.name,
      size: file.size
    };
    proj.updatedAt = 'เมื่อสักครู่';
    saveProjects();
    renderCurrentView();
    const meta = MUSIC_AUDIO_STEMS_META.find(m => m.key === stemKey);
    showToast(`อัปโหลด ${meta?.label || stemKey} เรียบร้อย!`);
  } catch (err) {
    showToast('ไม่สามารถบันทึกไฟล์เสียงได้');
  }
  event.target.value = '';
}

async function removeMusicStem(stemKey, targetProjId) {
  const proj = projects.find(p => p.id === (targetProjId || activeProjectId));
  const ms = proj?.musicStudio;
  if (!ms?.audioStems?.[stemKey]?.mediaId) return;
  await deleteMediaBlob(ms.audioStems[stemKey].mediaId);
  ms.audioStems[stemKey] = null;
  saveProjects();
  renderCurrentView();
  showToast('ลบไฟล์เสียงแทร็กนี้แล้ว');
}

async function handleUploadRawMusicVideo(event, ratioKey, targetProjId) {
  const file = event.target.files?.[0];
  if (!file) return;
  const proj = projects.find(p => p.id === (targetProjId || activeProjectId));
  if (!proj) return;
  const ms = ensureTimedLyrics(proj);
  try {
    const prev = ms.rawVideos[ratioKey];
    if (prev?.mediaId) await deleteMediaBlob(prev.mediaId);
    const mediaId = `rawvid_${ratioKey}_${proj.id}_${Date.now()}`;
    await saveMediaBlob(mediaId, file);
    ms.rawVideos[ratioKey] = {
      mediaId,
      fileName: file.name,
      size: file.size
    };
    ms.activeRawRatio = ratioKey === 'v916' ? '9:16' : '16:9';
    proj.updatedAt = 'เมื่อสักครู่';
    saveProjects();
    renderCurrentView();
    showToast(`อัปโหลดวิดีโอยังไม่ปรับ (${ms.activeRawRatio}) เรียบร้อย!`);
  } catch (err) {
    showToast('ไม่สามารถบันทึกวิดีโอได้');
  }
  event.target.value = '';
}

async function removeRawMusicVideo(ratioKey, targetProjId) {
  const proj = projects.find(p => p.id === (targetProjId || activeProjectId));
  const ms = proj?.musicStudio;
  if (!ms?.rawVideos?.[ratioKey]?.mediaId) return;
  await deleteMediaBlob(ms.rawVideos[ratioKey].mediaId);
  ms.rawVideos[ratioKey] = null;
  saveProjects();
  renderCurrentView();
  showToast('ลบวิดีโอยังไม่ปรับแล้ว');
}

function switchActiveRawMusicRatio(ratioStr) {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  const ms = ensureTimedLyrics(proj);
  ms.activeRawRatio = ratioStr;
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
}

async function handleUploadDualFinalVideo(event, ratioKey, targetProjId) {
  const file = event.target.files?.[0];
  if (!file) return;
  const proj = projects.find(p => p.id === (targetProjId || activeProjectId));
  if (!proj) return;
  const pub = ensurePublishVisibility(ensureProjectPublishing(proj));
  if (!pub.finalVideos) pub.finalVideos = { v916: null, v169: null };
  try {
    const prev = pub.finalVideos[ratioKey];
    if (prev?.mediaId) await deleteMediaBlob(prev.mediaId);
    const mediaId = `finalvid_${ratioKey}_${proj.id}_${Date.now()}`;
    await saveMediaBlob(mediaId, file);
    pub.finalVideos[ratioKey] = {
      mediaId,
      fileName: file.name,
      size: file.size
    };
    // Also mirror to legacy finalVideoMediaId for backwards compatibility
    pub.finalVideoMediaId = mediaId;
    pub.finalVideoFileName = file.name;
    pub.finalVideoSize = file.size;
    proj.updatedAt = 'เมื่อสักครู่';
    saveProjects();
    renderCurrentView();
    showToast(`อัปโหลดวิดีโอพร้อมโพสต์ (${ratioKey === 'v916' ? '9:16' : '16:9'}) เรียบร้อย!`);
  } catch (err) {
    showToast('ไม่สามารถบันทึกวิดีโอพร้อมโพสต์ได้');
  }
  event.target.value = '';
}

async function removeDualFinalVideo(ratioKey, targetProjId) {
  const proj = projects.find(p => p.id === (targetProjId || activeProjectId));
  const pub = proj?.publishing;
  if (!pub?.finalVideos?.[ratioKey]?.mediaId) return;
  await deleteMediaBlob(pub.finalVideos[ratioKey].mediaId);
  pub.finalVideos[ratioKey] = null;
  saveProjects();
  renderCurrentView();
  showToast(`ลบวิดีโอพร้อมโพสต์ (${ratioKey === 'v916' ? '9:16' : '16:9'}) แล้ว`);
}

function renderMusicAudioStemsSection(proj) {
  const ms = ensureTimedLyrics(proj);
  const stems = ms.audioStems;
  return `
    <div class="bg-white rounded-3xl p-5 border-2 border-purple-200 shadow-2xs space-y-3.5">
      <div class="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-cream-200">
        <h3 class="font-extrabold text-sm sm:text-base text-studio-indigo flex items-center gap-2">
          <span>🎚️</span>
          <span>คลังไฟล์เสียงแยกแทร็กของเพลงนี้ (Demo • เสียงร้อง • เสียงดนตรี • เสียงตัวเอง)</span>
        </h3>
        <span class="text-[11px] font-semibold text-zinc-400">รองรับ MP3, WAV, M4A, OGG</span>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        ${MUSIC_AUDIO_STEMS_META.map(meta => {
          const item = stems[meta.key];
          return `
            <div class="bg-cream-50/80 rounded-2xl p-3.5 border-2 ${meta.borderCls} flex flex-col justify-between gap-2.5">
              <div class="flex items-center justify-between gap-1.5">
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${meta.badgeCls}">${meta.icon} ${meta.label}</span>
                ${item ? `
                  <button type="button" onclick="removeMusicStem('${meta.key}', '${proj.id}')" class="text-rose-600 hover:underline text-[11px] font-bold">ลบ</button>
                ` : ''}
              </div>

              ${item ? `
                <div class="space-y-1.5 bg-white p-2.5 rounded-xl border border-cream-200">
                  <div class="flex items-center justify-between gap-1 text-[11px]">
                    <span class="font-bold text-studio-indigo truncate" title="${escapeHtml(item.fileName)}">${escapeHtml(item.fileName)}</span>
                    <a data-media-download-id="${item.mediaId}" download="${escapeHtml(item.fileName)}" class="text-studio-purple font-bold hover:underline shrink-0">โหลด</a>
                  </div>
                  <audio controls data-media-audio-id="${item.mediaId}" class="w-full h-8"></audio>
                  <p class="text-[10px] text-zinc-400">${formatFileSize(item.size)}</p>
                </div>
              ` : `
                <p class="text-[11px] text-zinc-400 py-2 text-center">ยังไม่ได้เพิ่ม${meta.label}</p>
              `}

              <label class="cursor-pointer w-full text-center py-2 px-3 rounded-xl bg-studio-purple hover:bg-purple-700 text-white text-xs font-bold shadow-2xs transition-colors">
                ${item ? 'เปลี่ยนไฟล์เสียง' : `+ เพิ่ม${meta.label}`}
                <input type="file" accept="audio/*" onchange="handleUploadMusicStem(event, '${meta.key}', '${proj.id}')" class="hidden" />
              </label>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderMusicAudioStemsStandaloneTab(proj) {
  const ms = ensureTimedLyrics(proj);
  return `
    <div class="space-y-5">
      ${renderMusicAudioStemsSection(proj)}

      <!-- Style & Lyrics Editor (Cleanly grouped with Audio Stems) -->
      <div class="bg-gradient-to-br from-studio-black via-studio-indigo to-purple-950 text-white rounded-3xl p-5 border border-purple-400/25 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="font-extrabold text-base flex items-center gap-2">
            <i data-lucide="music" class="w-4 h-4 text-amber-300"></i>
            <span>Style เพลง & เนื้อเพลงต้นฉบับ</span>
          </h3>
          <button
            type="button"
            onclick="setWorkspaceSubTab('lyric_tapper')"
            class="px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-studio-black text-xs font-extrabold"
          >ไปหน้าอาร์ติแฟกต์เคาะเวลา →</button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="bg-white/10 rounded-2xl p-3.5 border border-white/15 space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold text-purple-200">Style / Music Prompt</span>
              <button onclick="copyMusicField('stylePrompt')" class="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-[11px] font-semibold">ก๊อป Style</button>
            </div>
            <textarea
              rows="5"
              onchange="updateMusicField('stylePrompt', this.value)"
              placeholder="เช่น Thai T-Pop dreamy Lo-fi R&B, 82 BPM..."
              class="w-full px-3 py-2 rounded-xl bg-black/35 border border-white/15 font-mono text-xs text-purple-100 focus:outline-none"
            >${escapeHtml(ms.stylePrompt || '')}</textarea>
          </div>

          <div class="bg-white/10 rounded-2xl p-3.5 border border-white/15 space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold text-amber-200">เนื้อเพลงต้นฉบับ</span>
              <button onclick="copyMusicField('lyrics')" class="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-[11px] font-semibold">ก๊อปเนื้อเพลง</button>
            </div>
            <textarea
              rows="5"
              onchange="updateMusicField('lyrics', this.value)"
              placeholder="วางเนื้อเพลงทีละบรรทัด..."
              class="w-full px-3 py-2 rounded-xl bg-black/35 border border-white/15 text-xs text-white focus:outline-none leading-relaxed"
            >${escapeHtml(ms.lyrics || '')}</textarea>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderReadyVideosStandaloneTab(proj) {
  const pub = ensurePublishVisibility(ensureProjectPublishing(proj));
  const v916 = pub.finalVideos?.v916 || null;
  const v169 = pub.finalVideos?.v169 || null;
  const isPosted = pub.status === 'โพสต์แล้ว';

  return `
    <div class="bg-white rounded-3xl p-5 sm:p-6 border-2 border-purple-200 shadow-xs space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-cream-200">
        <div>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-[11px] font-bold mb-1">
            <span>🚀</span>
            <span>ช่องวิดีโอพร้อมโพสต์ (แยกครบ 2 ขนาด)</span>
          </span>
          <h3 class="font-extrabold text-base sm:text-lg text-studio-indigo">
            วิดีโอพร้อมโพสต์ของ: "${escapeHtml(proj.title)}"
          </h3>
          <p class="text-xs text-zinc-500 mt-0.5">
            อัปโหลดวิดีโอฉบับสมบูรณ์ที่พร้อมลงโซเชียลทั้งแนวตั้ง 9:16 และแนวนอน 16:9 (ซิงก์ไปแท็บพร้อมโพสต์เผยแพร่อัตโนมัติ)
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          ${isPosted ? `
            <button type="button" onclick="updatePublishStatus('${proj.id}', 'พร้อมโพสต์')" class="px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-extrabold">↩️ ย้ายกลับไปพร้อมโพสต์</button>
          ` : `
            <button type="button" onclick="updatePublishStatus('${proj.id}', 'โพสต์แล้ว')" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs">🌐 ย้ายไปเผยแพร่แล้ว</button>
          `}
          <button type="button" onclick="setWorkspaceSubTab('publish_pack')" class="px-3.5 py-2 rounded-xl bg-cream-100 hover:bg-purple-50 border border-cream-200 text-xs font-bold text-studio-indigo">ไปหน้าปก & แคปชั่น →</button>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${[
          { key: 'v916', icon: '📱', title: 'วิดีโอพร้อมโพสต์ 9:16 (แนวตั้ง)', desc: 'สำหรับ TikTok / IG Reels / YouTube Shorts', btnCls: 'bg-fuchsia-600 hover:bg-fuchsia-700', borderCls: 'border-fuchsia-300', bgCls: 'bg-fuchsia-50/40', item: v916 },
          { key: 'v169', icon: '🖥️', title: 'วิดีโอพร้อมโพสต์ 16:9 (แนวนอน)', desc: 'สำหรับ YouTube / Facebook / MV เต็มจอ', btnCls: 'bg-indigo-600 hover:bg-indigo-700', borderCls: 'border-indigo-300', bgCls: 'bg-indigo-50/40', item: v169 }
        ].map(slot => `
          <div class="${slot.bgCls} rounded-2xl p-4 border-2 ${slot.borderCls} flex flex-col justify-between gap-3">
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h4 class="text-sm font-extrabold text-studio-indigo">${slot.icon} ${slot.title}</h4>
                <p class="text-[11px] text-zinc-500">${slot.desc}</p>
              </div>
              <div class="flex items-center gap-1.5">
                <label class="cursor-pointer inline-flex items-center gap-1 px-3 py-1.5 rounded-xl ${slot.btnCls} text-white text-xs font-bold shadow-xs">
                  <i data-lucide="upload" class="w-3.5 h-3.5"></i>
                  <span>${slot.item ? 'เปลี่ยนวิดีโอ' : '+ อัปโหลดคลิป'}</span>
                  <input type="file" accept="video/*" onchange="handleUploadDualFinalVideo(event, '${slot.key}', '${proj.id}')" class="hidden" />
                </label>
                ${slot.item ? `
                  <button type="button" onclick="removeDualFinalVideo('${slot.key}', '${proj.id}')" class="px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold">ลบ</button>
                ` : ''}
              </div>
            </div>

            ${slot.item ? `
              <div class="bg-white rounded-2xl p-2.5 border border-cream-200 space-y-2">
                <video controls data-media-video-id="${slot.item.mediaId}" class="w-full max-h-72 rounded-xl bg-black"></video>
                <div class="flex items-center justify-between text-xs text-zinc-500 px-1">
                  <span class="truncate font-semibold">🎬 ${escapeHtml(slot.item.fileName)} ${slot.item.size ? `(${formatFileSize(slot.item.size)})` : ''}</span>
                  <a data-media-download-id="${slot.item.mediaId}" download="${escapeHtml(slot.item.fileName)}" class="text-studio-purple font-extrabold hover:underline shrink-0">⬇️ ดาวน์โหลด</a>
                </div>
              </div>
            ` : `
              <label class="cursor-pointer bg-white/85 hover:bg-white rounded-2xl p-8 border-2 border-dashed ${slot.borderCls} text-center transition-colors flex flex-col items-center justify-center gap-1.5">
                <span class="text-2xl">${slot.icon}</span>
                <p class="text-xs font-extrabold text-studio-indigo">คลิกเพื่ออัปโหลด${slot.title}</p>
                <p class="text-[11px] text-zinc-400">รองรับไฟล์ MP4, MOV, WebM</p>
                <input type="file" accept="video/*" onchange="handleUploadDualFinalVideo(event, '${slot.key}', '${proj.id}')" class="hidden" />
              </label>
            `}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function formatLyricTimestamp(seconds) {
  if (seconds === null || seconds === undefined || isNaN(seconds)) return '--:--.--';
  const s = Math.max(0, Number(seconds));
  const mins = Math.floor(s / 60);
  const secs = Math.floor(s % 60);
  const hundredths = Math.floor((s - Math.floor(s)) * 100);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(hundredths).padStart(2, '0')}`;
}

function renderLyricTapperPanel(proj) {
  const ms = ensureTimedLyrics(proj);
  const pub = ensureProjectPublishing(proj);
  const tracks = pub.audioTracks || [];
  const activeTrack = tracks.find(t => t.id === tapperSelectedTrackId) || tracks[0] || null;
  if (activeTrack) tapperSelectedTrackId = activeTrack.id;

  const timedLines = ms.timedLines || [];
  const nextUntappedIdx = timedLines.findIndex(item => item.time === null || item.time === undefined);
  const isMV = proj.category === 'music_mv';
  const isStory = proj.category === 'story';
  const isMusicMode = isMV || isStory;
  const hasArtifact = !!ms.artifactMediaId;
  const activeRawKey = ms.activeRawRatio === '16:9' ? 'v169' : 'v916';
  const rawVid916 = ms.rawVideos?.v916 || null;
  const rawVid169 = ms.rawVideos?.v169 || null;
  const activeRawVid = isMV ? (ms.rawVideos?.[activeRawKey] || null) : null;
  const hasRefVideo = isMV ? !!activeRawVid : !!pub.finalVideoMediaId;
  const refVideoMediaId = isMV ? (activeRawVid?.mediaId || '') : (pub.finalVideoMediaId || '');
  const refVideoFileName = isMV ? (activeRawVid?.fileName || '') : (pub.finalVideoFileName || '');
  const refVideoSize = isMV ? (activeRawVid?.size || 0) : (pub.finalVideoSize || 0);
  const sideBySide = ms.artifactSideBySide !== false;
  const showBuiltInTapper = ms.showBuiltInTapper === true;
  const artifactExpanded = ms.artifactExpanded === true;

  return `
    <div class="space-y-5">
      <!-- Per-Project Custom Artifact Loader (Cleanly separated from Audio Stems!) -->
      <div class="bg-white rounded-3xl p-5 border-2 border-fuchsia-300 shadow-xs space-y-4">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-cream-200">
          <div>
            <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-fuchsia-100 text-fuchsia-800 text-[11px] font-bold mb-1">
              <i data-lucide="puzzle" class="w-3.5 h-3.5"></i>
              <span>อาร์ติแฟกต์ประจำงานนี้ (ใช้ได้ทุกหมวดหมู่ แยกอิสระแต่ละงาน)</span>
            </span>
            <h3 class="font-extrabold text-base text-studio-indigo">
              อาร์ติแฟกต์ของ: "${escapeHtml(proj.title)}"
            </h3>
            <p class="text-xs text-zinc-500 mt-0.5">
              โหลดไฟล์อาร์ติแฟกต์ (.html) เฉพาะงานนี้เข้ามาเปิดใช้งานได้ทันที — แต่ละงาน/แต่ละตอนมีอาร์ติแฟกต์แยกคนละไฟล์กัน
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2 shrink-0">
            ${!isMV ? `
              <label class="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm">
                <i data-lucide="video" class="w-3.5 h-3.5"></i>
                <span>${hasRefVideo ? 'เปลี่ยนวิดีโอเทียบอาร์ติแฟกต์' : '+ ใส่วิดีโอที่ทำเสร็จแล้ว'}</span>
                <input type="file" accept="video/*" onchange="handleUploadFinalVideo(event, '${proj.id}')" class="hidden" />
              </label>
            ` : ''}
            <label class="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-fuchsia-600 to-studio-purple hover:opacity-95 text-white text-xs font-extrabold shadow-sm">
              <i data-lucide="upload" class="w-3.5 h-3.5"></i>
              <span>${hasArtifact ? 'เปลี่ยนไฟล์อาร์ติแฟกต์ (.html)' : '+ โหลดอาร์ติแฟกต์ (.html)'}</span>
              <input type="file" accept=".html,.htm,text/html" onchange="handleUploadProjectArtifact(event)" class="hidden" />
            </label>
            ${hasArtifact && hasRefVideo ? `
              <button
                type="button"
                onclick="toggleArtifactSideBySide()"
                class="px-3 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-300 text-xs font-extrabold text-amber-950"
              >${sideBySide ? 'เรียงบน-ล่าง' : 'วางคู่ซ้าย-ขวา'}</button>
            ` : ''}
            ${hasArtifact ? `
              <a
                data-media-open-id="${ms.artifactMediaId}"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-studio-black hover:bg-zinc-800 text-amber-300 text-xs font-bold"
              >
                <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
                <span>เปิดเต็มจอ</span>
              </a>
              <button
                type="button"
                onclick="toggleArtifactHeight()"
                class="px-3 py-2 rounded-xl bg-cream-100 hover:bg-purple-50 border border-cream-200 text-xs font-bold text-studio-indigo"
              >${artifactExpanded ? 'ย่อความสูง' : 'ขยายจอ'}</button>
              <button
                type="button"
                onclick="removeProjectArtifact()"
                class="px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-xs font-bold text-rose-700"
              >ลบอาร์ติแฟกต์</button>
            ` : ''}
          </div>
        </div>

        <!-- Video Reference (Raw/Unedited 9:16 & 16:9 for Music) + Custom Artifact Side-by-Side / Stacked Area -->
        <div class="grid grid-cols-1 ${hasRefVideo && hasArtifact && sideBySide ? 'lg:grid-cols-12' : ''} gap-4">
          <div class="${hasRefVideo && hasArtifact && sideBySide ? 'lg:col-span-5' : ''} bg-indigo-50/60 rounded-2xl p-3.5 border border-indigo-200 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-extrabold text-studio-indigo flex items-center gap-1.5">
                <i data-lucide="film" class="w-4 h-4 text-indigo-600"></i>
                <span>${isMV ? '🎬 วิดีโอที่ยังไม่ปรับกับอาร์ติแฟกต์ (9:16 & 16:9)' : '🎬 วิดีโอที่ทำเสร็จแล้ว (เปิดดูเทียบปรับบทกับอาร์ติแฟกต์)'}</span>
              </span>
              ${isMV ? `
                <div class="inline-flex bg-white p-0.5 rounded-xl border border-indigo-200 text-[11px] font-extrabold">
                  <button type="button" onclick="switchActiveRawMusicRatio('9:16')" class="px-2.5 py-1 rounded-lg ${ms.activeRawRatio !== '16:9' ? 'bg-fuchsia-600 text-white' : 'text-zinc-600'}">📱 9:16 ${rawVid916 ? '✓' : ''}</button>
                  <button type="button" onclick="switchActiveRawMusicRatio('16:9')" class="px-2.5 py-1 rounded-lg ${ms.activeRawRatio === '16:9' ? 'bg-indigo-600 text-white' : 'text-zinc-600'}">🖥️ 16:9 ${rawVid169 ? '✓' : ''}</button>
                </div>
              ` : ''}
            </div>

            ${isMV ? `
              <div class="flex flex-wrap items-center gap-1.5">
                <label class="cursor-pointer inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-700 text-white text-[11px] font-bold">
                  <span>${rawVid916 ? 'เปลี่ยนคลิปดิบ 9:16' : '+ ใส่วิดีโอยังไม่ปรับ 9:16'}</span>
                  <input type="file" accept="video/*" onchange="handleUploadRawMusicVideo(event, 'v916', '${proj.id}')" class="hidden" />
                </label>
                <label class="cursor-pointer inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold">
                  <span>${rawVid169 ? 'เปลี่ยนคลิปดิบ 16:9' : '+ ใส่วิดีโอยังไม่ปรับ 16:9'}</span>
                  <input type="file" accept="video/*" onchange="handleUploadRawMusicVideo(event, 'v169', '${proj.id}')" class="hidden" />
                </label>
                ${activeRawVid ? `
                  <button type="button" onclick="removeRawMusicVideo('${activeRawKey}', '${proj.id}')" class="px-2 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold ml-auto">ลบคลิป ${ms.activeRawRatio}</button>
                ` : ''}
              </div>
            ` : (hasRefVideo ? `
              <div class="flex items-center justify-end gap-2 text-[11px]">
                <a data-media-download-id="${refVideoMediaId}" download="${escapeHtml(refVideoFileName || 'video.mp4')}" class="text-studio-purple font-bold hover:underline">ดาวน์โหลด</a>
                <button type="button" onclick="removeFinalVideo('${proj.id}')" class="text-rose-600 font-bold hover:underline">ลบวิดีโอ</button>
              </div>
            ` : '')}

            ${hasRefVideo ? `
              <div class="space-y-2">
                <video
                  id="artifactRefVideoPlayer"
                  controls
                  data-media-video-id="${refVideoMediaId}"
                  ontimeupdate="updateArtifactRefVideoTimeLabel(this)"
                  class="w-full ${artifactExpanded ? 'max-h-[560px]' : 'max-h-[380px]'} rounded-xl bg-black"
                ></video>
                <div class="flex flex-wrap items-center justify-between gap-2 bg-white px-3 py-2 rounded-xl border border-indigo-100 text-xs">
                  <div class="flex items-center gap-2">
                    <span id="artifactRefVideoTime" class="font-mono font-extrabold px-2 py-0.5 rounded bg-studio-black text-amber-300">[00:00.00]</span>
                    <button
                      type="button"
                      onclick="copyArtifactRefVideoTimestamp()"
                      class="px-2.5 py-1 rounded-lg bg-indigo-100 hover:bg-indigo-200 text-indigo-800 text-[11px] font-bold"
                    >⏱️ ก๊อปเวลานี้</button>
                  </div>
                  <div class="flex items-center gap-1 text-[11px]">
                    <span class="text-zinc-400">ความเร็ว:</span>
                    ${[0.75, 1, 1.25, 1.5].map(spd => `
                      <button type="button" onclick="setArtifactRefVideoSpeed(${spd})" class="px-1.5 py-0.5 rounded bg-cream-100 hover:bg-purple-100 font-bold text-studio-indigo">${spd}x</button>
                    `).join('')}
                  </div>
                </div>
                <p class="text-[11px] text-zinc-500 truncate">📁 ${escapeHtml(refVideoFileName || 'video.mp4')} ${refVideoSize ? `(${formatFileSize(refVideoSize)})` : ''}</p>
              </div>
            ` : `
              <div class="bg-white/80 rounded-xl p-4 border border-dashed border-indigo-300 text-center">
                <p class="text-xs font-bold text-studio-indigo">${isMV ? `ยังไม่ได้ใส่วิดีโอยังไม่ปรับขนาด ${ms.activeRawRatio}` : '+ กดปุ่ม "+ ใส่วิดีโอที่ทำเสร็จแล้ว" ด้านบน'}</p>
                <p class="text-[11px] text-zinc-400 mt-0.5">เปิดดูวิดีโอเทียบคู่กับอาร์ติแฟกต์เพื่อเช็กจังหวะและปรับบทให้ตรงกันชัดเจน</p>
              </div>
            `}
          </div>

          <!-- Custom Artifact Area -->
          <div class="${hasRefVideo && hasArtifact && sideBySide ? 'lg:col-span-7' : ''}">
            ${hasArtifact ? `
              <div class="space-y-2">
                <div class="flex items-center justify-between text-xs text-zinc-500">
                  <span class="font-bold text-studio-indigo truncate">🧩 ไฟล์อาร์ติแฟกต์ที่โหลดไว้: ${escapeHtml(ms.artifactFileName || 'artifact.html')} ${ms.artifactSize ? `(${formatFileSize(ms.artifactSize)})` : ''}</span>
                  <a data-media-download-id="${ms.artifactMediaId}" download="${escapeHtml(ms.artifactFileName || 'artifact.html')}" class="text-studio-purple font-bold hover:underline shrink-0">ดาวน์โหลดไฟล์นี้</a>
                </div>
                <div class="rounded-2xl overflow-hidden border-2 border-purple-200 bg-white shadow-inner">
                  <iframe
                    data-media-iframe-id="${ms.artifactMediaId}"
                    title="Custom Project Artifact"
                    sandbox="allow-scripts allow-same-origin allow-downloads allow-forms allow-modals allow-popups"
                    class="w-full ${artifactExpanded ? 'h-[760px]' : 'h-[480px]'} bg-white transition-all"
                  ></iframe>
                </div>
              </div>
            ` : `
              <div class="bg-fuchsia-50/50 rounded-2xl p-6 border-2 border-dashed border-fuchsia-300 text-center space-y-2 h-full flex flex-col items-center justify-center">
                <div class="w-11 h-11 rounded-2xl bg-fuchsia-100 text-fuchsia-700 mx-auto flex items-center justify-center">
                  <i data-lucide="file-code-2" class="w-6 h-6"></i>
                </div>
                <p class="text-sm font-extrabold text-studio-indigo">ยังไม่ได้โหลดอาร์ติแฟกต์สำหรับ "${escapeHtml(proj.title)}"</p>
                <p class="text-xs text-zinc-500 max-w-md mx-auto">
                  กดปุ่ม "+ โหลดอาร์ติแฟกต์ (.html)" ด้านบนเพื่อนำเข้าไฟล์อาร์ติแฟกต์ของคุณเองมาเปิดเทียบคู่กับวิดีโอได้ทันที
                </p>
              </div>
            `}
          </div>
        </div>

        ${!isMV ? `
          <!-- Voiceover Script & Audio Studio (For Tales, Short Films, Content, Podcasts, E-books) -->
          <div class="bg-purple-50/70 rounded-2xl p-4 border border-purple-200 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-extrabold text-studio-indigo flex items-center gap-1.5">
                <i data-lucide="mic" class="w-4 h-4 text-studio-purple"></i>
                <span>🎙️ บทพากย์ & ไฟล์เสียงประจำงานนี้ (${tracks.length} ไฟล์)</span>
              </span>
              <div class="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onclick="pullScenesDialogueToVoiceover()"
                  class="px-2.5 py-1.5 rounded-xl bg-white hover:bg-purple-100 border border-purple-200 text-studio-indigo text-[11px] font-bold"
                >ดึงบทพูดจากทุกฉากมารวม</button>
                <button
                  type="button"
                  onclick="copyVoiceoverScript()"
                  class="px-3 py-1.5 rounded-xl bg-studio-black hover:bg-zinc-800 text-amber-300 text-[11px] font-extrabold"
                >📋 ก๊อปบทพากย์ทั้งหมด</button>
                <label class="cursor-pointer inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-studio-purple hover:bg-purple-700 text-white text-[11px] font-bold shadow-xs">
                  <i data-lucide="upload" class="w-3.5 h-3.5"></i>
                  <span>+ เพิ่มไฟล์เสียงพากย์</span>
                  <input type="file" accept="audio/*" multiple onchange="handleUploadProjectAudio(event)" class="hidden" />
                </label>
              </div>
            </div>

            <textarea
              rows="5"
              onchange="updateMusicField('voiceoverScript', this.value)"
              placeholder="พิมพ์หรือวางบทพากย์เต็มเรื่อง (นิทาน, หนังสั้น, เรื่องเล่าประจำวัน, พอดแคสต์, คอนเทนต์) หรือเวลาบทพากย์ที่ได้จากอาร์ติแฟกต์ที่นี่..."
              class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-purple-200 text-xs sm:text-sm text-zinc-800 leading-relaxed focus:outline-none focus:border-studio-purple"
            >${escapeHtml(ms.voiceoverScript || '')}</textarea>

            ${tracks.length > 0 ? `
              <div class="space-y-2">
                ${tracks.map(track => `
                  <div class="bg-white rounded-xl p-3 border border-purple-100 space-y-2">
                    <div class="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value="${escapeHtml(track.title || track.fileName || 'ไฟล์เสียงพากย์')}"
                        onchange="updateProjectAudioTitle('${track.id}', this.value)"
                        class="flex-1 min-w-0 px-2 py-0.5 rounded-lg bg-cream-50 border border-cream-200 text-xs font-bold text-studio-indigo"
                      />
                      <span class="text-[10px] font-semibold text-zinc-400 shrink-0">${formatFileSize(track.size)}</span>
                      <a
                        data-media-download-id="${track.mediaId}"
                        download="${escapeHtml(track.fileName || 'voiceover.mp3')}"
                        class="p-1.5 rounded-lg bg-cream-100 hover:bg-purple-100 text-studio-indigo shrink-0"
                        title="ดาวน์โหลดไฟล์เสียง"
                      ><i data-lucide="download" class="w-3.5 h-3.5"></i></a>
                      <button
                        type="button"
                        onclick="removeProjectAudioTrack('${track.id}')"
                        class="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 shrink-0"
                        title="ลบไฟล์เสียง"
                      ><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                    </div>
                    <audio controls data-media-audio-id="${track.mediaId}" class="w-full h-9"></audio>
                  </div>
                `).join('')}
              </div>
            ` : `
              <p class="text-[11px] text-zinc-500">ยังไม่มีไฟล์เสียงพากย์ กดปุ่ม "+ เพิ่มไฟล์เสียงพากย์" เพื่ออัปโหลดไฟล์ MP3 / WAV / M4A / OGG มาเปิดฟังคู่กับบทพากย์ได้เลย</p>
            `}
          </div>
        ` : ''}

        <!-- Paste Timed Output from Custom Artifact (Available in ALL 6 Categories!) -->
        <div class="bg-cream-50/90 rounded-2xl p-4 border border-cream-200 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-extrabold text-studio-indigo flex items-center gap-1.5">
              <i data-lucide="clipboard-paste" class="w-4 h-4 text-studio-purple"></i>
              <span>${isMusicMode ? 'วางเวลาเนื้อเพลงที่ได้จากอาร์ติแฟกต์ (เพื่อคัดลอกลงพร้อมสร้าง MV)' : 'วางเวลาบทพากย์ / ไทม์โค้ดที่ได้จากอาร์ติแฟกต์ (เพื่อคัดลอกลงพร้อมสร้างฉาก / คลิป)'}</span>
            </span>
            <div class="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onclick="copyMusicField('pastedTimedLyrics')"
                class="px-3 py-1.5 rounded-xl bg-white hover:bg-purple-50 border border-cream-200 text-studio-indigo text-xs font-bold"
              >ก๊อปเฉพาะเวลา</button>
              <button
                type="button"
                onclick="copyTimedLyricsForMV()"
                class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-studio-black hover:bg-zinc-800 text-amber-300 text-xs font-extrabold shadow-xs"
              >
                <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
                <span>${isMusicMode ? 'คัดลอกเวลาเนื้อเพลง + พร้อมสร้าง MV' : 'คัดลอกเวลา + พร้อมสร้างฉาก/คลิป'}</span>
              </button>
              <button
                type="button"
                onclick="generateMVScenesFromTimedLyrics()"
                class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-studio-purple hover:bg-purple-700 text-white text-xs font-bold"
              >
                <i data-lucide="wand-2" class="w-3.5 h-3.5"></i>
                <span>${isMusicMode ? 'ส่งเวลาเข้าฉาก MV อัตโนมัติ' : 'ส่งเวลาเข้าฉากอัตโนมัติ'}</span>
              </button>
            </div>
          </div>
          <textarea
            rows="4"
            onchange="updateMusicField('pastedTimedLyrics', this.value)"
            placeholder="วางข้อความเวลาที่ได้จากอาร์ติแฟกต์ของคุณที่นี่ เช่น&#10;[00:05.20] ท่อนที่ 1 / บทพากย์ช่วงเปิดเรื่อง&#10;[00:12.45] ท่อนที่ 2 / บทพากย์ช่วงถัดไป..."
            class="w-full px-3 py-2 rounded-xl bg-white border border-cream-200 font-mono text-xs text-studio-indigo leading-relaxed focus:outline-none focus:border-studio-purple"
          >${escapeHtml(ms.pastedTimedLyrics || '')}</textarea>
        </div>
      </div>

      ${isMusicMode ? `
      <!-- Style & Raw Lyrics Box -->
      <div class="bg-gradient-to-br from-studio-black via-studio-indigo to-purple-950 text-white rounded-3xl p-5 border border-purple-400/25 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="font-extrabold text-base flex items-center gap-2">
            <i data-lucide="music" class="w-4 h-4 text-amber-300"></i>
            <span>Style เพลง & เนื้อเพลงต้นฉบับ</span>
          </h3>
          <div class="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onclick="toggleBuiltInTapper()"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold"
            >
              <i data-lucide="timer" class="w-3.5 h-3.5"></i>
              <span>${showBuiltInTapper ? 'ซ่อนเครื่องเคาะสำรองในแอป' : 'เปิดเครื่องเคาะสำรองในแอป'}</span>
            </button>
            <button
              type="button"
              onclick="downloadLyricTapperArtifactHtml()"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-studio-black text-xs font-extrabold shadow"
            >
              <i data-lucide="download" class="w-3.5 h-3.5"></i>
              <span>โหลดเทมเพลตอาร์ติแฟกต์ (.html)</span>
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="bg-white/10 rounded-2xl p-3.5 border border-white/15 space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold text-purple-200">Style / Music Prompt</span>
              <button onclick="copyMusicField('stylePrompt')" class="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-[11px] font-semibold">ก๊อป Style</button>
            </div>
            <textarea
              rows="4"
              onchange="updateMusicField('stylePrompt', this.value)"
              placeholder="เช่น Thai T-Pop dreamy Lo-fi R&B, 82 BPM..."
              class="w-full px-3 py-2 rounded-xl bg-black/35 border border-white/15 font-mono text-xs text-purple-100 focus:outline-none"
            >${escapeHtml(ms.stylePrompt || (isStory ? proj.storyMeta?.musicStylePrompt || '' : ''))}</textarea>
          </div>

          <div class="bg-white/10 rounded-2xl p-3.5 border border-white/15 space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold text-amber-200">เนื้อเพลงต้นฉบับ</span>
              <div class="flex items-center gap-1.5">
                <button onclick="copyMusicField('lyrics')" class="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-[11px] font-semibold">ก๊อปเนื้อเพลง</button>
              </div>
            </div>
            <textarea
              rows="4"
              onchange="updateMusicField('lyrics', this.value)"
              placeholder="วางเนื้อเพลงทีละบรรทัด..."
              class="w-full px-3 py-2 rounded-xl bg-black/35 border border-white/15 text-xs text-white focus:outline-none leading-relaxed"
            >${escapeHtml(ms.lyrics || '')}</textarea>
          </div>
        </div>
      </div>

      <!-- Optional Built-In Lyric Tapper (Collapsible) -->
      ${showBuiltInTapper ? `
      <div class="bg-white rounded-3xl p-5 border border-cream-200 shadow-2xs space-y-4">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-cream-200">
          <span class="text-sm font-extrabold text-studio-indigo flex items-center gap-1.5">
            <i data-lucide="timer" class="w-4 h-4 text-studio-purple"></i>
            <span>เครื่องเคาะเวลาสำรองในแอป (กดปุ่มเคาะหรือ Spacebar ตามเสียงร้อง)</span>
          </span>

          <div class="flex flex-wrap items-center gap-2">
            <button onclick="loadLyricsIntoTapper()" class="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold">ดึงเนื้อเพลงเข้าเครื่องเคาะ</button>
            ${tracks.length > 0 ? `
              <select
                onchange="selectTapperTrack(this.value)"
                class="px-3 py-1.5 rounded-xl bg-cream-50 border border-cream-200 text-xs font-bold text-studio-indigo"
              >
                ${tracks.map(t => `<option value="${t.id}" ${activeTrack?.id === t.id ? 'selected' : ''}>🎵 ${escapeHtml(t.title || t.fileName)}</option>`).join('')}
              </select>
            ` : ''}
            <label class="cursor-pointer inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-studio-purple hover:bg-purple-700 text-white text-xs font-bold">
              <i data-lucide="upload" class="w-3.5 h-3.5"></i>
              <span>+ อัปโหลดเพลง</span>
              <input type="file" accept="audio/*" onchange="handleUploadProjectAudio(event)" class="hidden" />
            </label>
          </div>
        </div>

        ${activeTrack ? `
          <div class="bg-purple-50/70 rounded-2xl p-3.5 border border-purple-200 space-y-3">
            <audio id="tapperAudioPlayer" controls data-media-audio-id="${activeTrack.mediaId}" class="w-full h-10"></audio>
            <div class="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onclick="tapCurrentLyricLine()"
                class="flex-1 min-w-[220px] py-3 px-5 rounded-2xl bg-gradient-to-r from-studio-purple via-fuchsia-600 to-pink-600 hover:opacity-95 text-white text-sm font-extrabold shadow-lg active:scale-[0.98] transition-all"
              >
                🥁 เคาะลงเวลาท่อนนี้ (Tap / Spacebar) ${nextUntappedIdx >= 0 ? `— บรรทัดที่ ${nextUntappedIdx + 1}` : '— ครบทุกบรรทัดแล้ว ✓'}
              </button>
              <button type="button" onclick="undoLastLyricTap()" class="px-3.5 py-3 rounded-xl bg-white hover:bg-cream-100 border border-cream-200 text-xs font-bold text-studio-indigo">ย้อนกลับ 1 ท่อน</button>
              <button type="button" onclick="resetLyricTapper()" class="px-3.5 py-3 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-xs font-bold text-rose-700">ล้างเวลา</button>
            </div>
          </div>
        ` : ''}

        <div class="flex flex-wrap items-center justify-end gap-1.5">
          <button type="button" onclick="downloadLyricsLrc()" class="px-3 py-1.5 rounded-xl bg-white hover:bg-purple-50 border border-cream-200 text-xs font-bold text-studio-indigo">โหลด .LRC</button>
          <button type="button" onclick="downloadLyricsSrt()" class="px-3 py-1.5 rounded-xl bg-white hover:bg-purple-50 border border-cream-200 text-xs font-bold text-studio-indigo">โหลด .SRT</button>
        </div>

        ${timedLines.length > 0 ? `
          <div class="space-y-2 max-h-[380px] overflow-y-auto pr-1">
            ${timedLines.map((line, idx) => {
              const isNext = idx === nextUntappedIdx;
              return `
                <div class="flex items-center gap-2 p-2.5 rounded-xl border transition-all ${
                  isNext ? 'bg-purple-50 border-studio-purple ring-2 ring-purple-200' : 'bg-cream-50/60 border-cream-200'
                }">
                  <span class="w-6 text-center text-[11px] font-bold text-zinc-400">${idx + 1}</span>
                  <button
                    type="button"
                    onclick="seekTapperToTime(${line.time === null || line.time === undefined ? 'null' : line.time})"
                    class="px-2.5 py-1 rounded-lg font-mono text-xs font-extrabold ${
                      line.time !== null && line.time !== undefined
                        ? 'bg-studio-black text-amber-300'
                        : 'bg-white border border-cream-200 text-zinc-400'
                    }"
                  >[${formatLyricTimestamp(line.time)}]</button>
                  <input
                    type="text"
                    value="${escapeHtml(line.text)}"
                    onchange="updateTimedLineText(${idx}, this.value)"
                    class="flex-1 min-w-0 px-2.5 py-1 rounded-lg bg-white border border-cream-200 text-xs font-medium text-studio-indigo"
                  />
                  <button
                    type="button"
                    onclick="stampSpecificLyricLine(${idx})"
                    class="px-2 py-1 rounded-lg bg-purple-100 hover:bg-purple-200 text-purple-800 text-[10px] font-bold shrink-0"
                  >ลงเวลานี้</button>
                </div>
              `;
            }).join('')}
          </div>
        ` : ''}
      </div>
      ` : ''}
      ` : ''}
    </div>
  `;
}

function pullScenesDialogueToVoiceover() {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  const ms = ensureTimedLyrics(proj);
  const combined = (proj.scenes || [])
    .map(sc => {
      const parts = [];
      if (sc.dialogue?.trim()) parts.push(`[${sc.title}]\n${sc.dialogue.trim()}`);
      if (sc.songLyrics?.trim()) parts.push(sc.songLyrics.trim());
      return parts.join('\n');
    })
    .filter(Boolean)
    .join('\n\n');
  if (!combined) return showToast('ยังไม่มีบทพูดในฉากต่างๆ');
  ms.voiceoverScript = combined;
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
  showToast('ดึงบทพูดจากทุกฉากมารวมเป็นบทพากย์เรียบร้อย!');
}

function copyVoiceoverScript() {
  const proj = projects.find(p => p.id === activeProjectId);
  const text = proj?.musicStudio?.voiceoverScript || '';
  if (!text.trim()) return showToast('ยังไม่มีข้อความบทพากย์');
  copyToClipboard(text, 'คัดลอกบทพากย์ทั้งหมดเรียบร้อย!');
}

async function handleUploadProjectArtifact(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  const ms = ensureTimedLyrics(proj);
  try {
    if (ms.artifactMediaId) {
      await deleteMediaBlob(ms.artifactMediaId);
    }
    const htmlBlob = new Blob([await file.arrayBuffer()], { type: 'text/html; charset=utf-8' });
    const mediaId = `artifact_${proj.id}_${Date.now()}`;
    await saveMediaBlob(mediaId, htmlBlob);
    ms.artifactMediaId = mediaId;
    ms.artifactFileName = file.name;
    ms.artifactSize = file.size;
    proj.updatedAt = 'เมื่อสักครู่';
    saveProjects();
    renderStudioWorkspace();
    refreshLucideIcons();
    showToast(`โหลดอาร์ติแฟกต์ "${file.name}" เข้าเพลง "${proj.title}" เรียบร้อย!`);
  } catch (err) {
    console.error(err);
    showToast('ไม่สามารถบันทึกไฟล์อาร์ติแฟกต์ได้');
  }
  event.target.value = '';
}

async function removeProjectArtifact() {
  const proj = projects.find(p => p.id === activeProjectId);
  const ms = proj?.musicStudio;
  if (!ms?.artifactMediaId) return;
  await deleteMediaBlob(ms.artifactMediaId);
  ms.artifactMediaId = '';
  ms.artifactFileName = '';
  ms.artifactSize = 0;
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
  showToast('ลบอาร์ติแฟกต์ประจำงานนี้แล้ว');
}

function toggleArtifactHeight() {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  const ms = ensureTimedLyrics(proj);
  ms.artifactExpanded = !ms.artifactExpanded;
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
}

function toggleArtifactSideBySide() {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  const ms = ensureTimedLyrics(proj);
  ms.artifactSideBySide = ms.artifactSideBySide === false ? true : false;
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
}

function updateArtifactRefVideoTimeLabel(videoEl) {
  const lbl = document.getElementById('artifactRefVideoTime');
  if (lbl && videoEl) {
    lbl.textContent = `[${formatLyricTimestamp(videoEl.currentTime)}]`;
  }
}

function copyArtifactRefVideoTimestamp() {
  const videoEl = document.getElementById('artifactRefVideoPlayer');
  if (!videoEl) return;
  const stamp = `[${formatLyricTimestamp(videoEl.currentTime)}]`;
  copyToClipboard(stamp, `คัดลอกเวลาคลิป ${stamp} แล้ว!`);
}

function setArtifactRefVideoSpeed(speed) {
  const videoEl = document.getElementById('artifactRefVideoPlayer');
  if (!videoEl) return;
  videoEl.playbackRate = speed;
  showToast(`ปรับความเร็ววิดีโอเป็น ${speed}x`);
}

function toggleBuiltInTapper() {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  const ms = ensureTimedLyrics(proj);
  ms.showBuiltInTapper = !ms.showBuiltInTapper;
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
}

function selectTapperTrack(trackId) {
  tapperSelectedTrackId = trackId;
  renderStudioWorkspace();
  refreshLucideIcons();
}

function loadLyricsIntoTapper() {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  const ms = ensureTimedLyrics(proj);
  let raw = (ms.lyrics || '').trim();
  if (!raw && proj.category === 'story') {
    raw = (proj.scenes || []).map(s => s.songLyrics || '').filter(Boolean).join('\n');
  }
  if (!raw) return showToast('กรุณากรอกเนื้อเพลงก่อนส่งเข้าเครื่องเคาะ');
  const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  ms.timedLines = lines.map(text => ({ text, time: null }));
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
  showToast(`ดึงเนื้อเพลง ${lines.length} บรรทัดเข้าเครื่องเคาะแล้ว!`);
}

function tapCurrentLyricLine() {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  const ms = ensureTimedLyrics(proj);
  const audioEl = document.getElementById('tapperAudioPlayer');
  if (!audioEl) return showToast('กรุณาอัปโหลดไฟล์เพลงก่อนเคาะเวลา');
  const idx = ms.timedLines.findIndex(item => item.time === null || item.time === undefined);
  if (idx < 0) return showToast('เคาะครบทุกบรรทัดแล้ว!');
  ms.timedLines[idx].time = Number(audioEl.currentTime.toFixed(2));
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
}

function stampSpecificLyricLine(idx) {
  const proj = projects.find(p => p.id === activeProjectId);
  const ms = proj?.musicStudio;
  const audioEl = document.getElementById('tapperAudioPlayer');
  if (!ms?.timedLines?.[idx]) return;
  const t = audioEl ? Number(audioEl.currentTime.toFixed(2)) : 0;
  ms.timedLines[idx].time = t;
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
}

function undoLastLyricTap() {
  const proj = projects.find(p => p.id === activeProjectId);
  const ms = proj?.musicStudio;
  if (!ms?.timedLines) return;
  for (let i = ms.timedLines.length - 1; i >= 0; i--) {
    if (ms.timedLines[i].time !== null && ms.timedLines[i].time !== undefined) {
      ms.timedLines[i].time = null;
      saveProjects();
      renderStudioWorkspace();
      refreshLucideIcons();
      return;
    }
  }
}

function resetLyricTapper() {
  const proj = projects.find(p => p.id === activeProjectId);
  const ms = proj?.musicStudio;
  if (!ms?.timedLines) return;
  ms.timedLines.forEach(item => { item.time = null; });
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
  showToast('ล้างเวลาเคาะทั้งหมดแล้ว');
}

function updateTimedLineText(idx, val) {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj?.musicStudio?.timedLines?.[idx]) return;
  proj.musicStudio.timedLines[idx].text = val;
  saveProjects();
}

function seekTapperToTime(sec) {
  const audioEl = document.getElementById('tapperAudioPlayer');
  if (!audioEl || sec === null || sec === undefined) return;
  audioEl.currentTime = Number(sec);
  audioEl.play().catch(() => {});
}

function buildTimedLyricsText(proj) {
  const ms = proj?.musicStudio;
  if (ms?.pastedTimedLyrics && ms.pastedTimedLyrics.trim()) {
    return ms.pastedTimedLyrics.trim();
  }
  const lines = ms?.timedLines || [];
  if (lines.length === 0) return ms?.lyrics || '';
  return lines.map(l => `[${formatLyricTimestamp(l.time)}] ${l.text}`).join('\n');
}

function copyTimedLyricsForMV() {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  const ms = ensureTimedLyrics(proj);
  const timedText = buildTimedLyricsText(proj);
  if (!timedText.trim()) return showToast('ยังไม่มีเนื้อเพลงหรือเวลาที่เคาะ');

  const chars = (proj.characters || []).map(c => `- ${c.name}: ${c.prompt}`).filter(Boolean).join('\n');
  const locs = (proj.locations || []).map(l => `- ${l.name}: ${l.prompt}`).filter(Boolean).join('\n');
  const combined = [
    `=== MV PRODUCTION SHEET : ${proj.title} ===`,
    ms.stylePrompt ? `[Music Style]\n${ms.stylePrompt}` : '',
    chars ? `[Singer / Characters]\n${chars}` : '',
    locs ? `[MV Locations]\n${locs}` : '',
    `[Timed Lyrics for MV Editing & AI Video]\n${timedText}`
  ].filter(Boolean).join('\n\n');

  copyToClipboard(combined, 'คัดลอกเวลาเนื้อเพลง + ข้อมูลสร้าง MV เรียบร้อย!');
}

function generateMVScenesFromTimedLyrics() {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  const ms = ensureTimedLyrics(proj);

  let lines = [];
  if (ms.pastedTimedLyrics && ms.pastedTimedLyrics.trim()) {
    lines = ms.pastedTimedLyrics
      .split(/\r?\n/)
      .map(l => l.trim())
      .filter(Boolean)
      .map(raw => {
        const match = raw.match(/^\[([^\]]+)\]\s*(.*)$/);
        return match ? { timeLabel: match[1], text: match[2] || raw } : { timeLabel: '', text: raw };
      });
  } else {
    lines = (ms.timedLines || [])
      .filter(l => l.text && !l.text.startsWith('['))
      .map(l => ({ timeLabel: formatLyricTimestamp(l.time), text: l.text }));
  }

  if (lines.length === 0) return showToast('กรุณาวางเวลาเนื้อเพลงที่ได้จากอาร์ติแฟกต์ หรือส่งเนื้อเพลงเข้าเครื่องเคาะก่อน');

  const defaultCharIds = (proj.characters || []).slice(0, 1).map(c => c.id);
  const defaultLocId = (proj.locations || [])[0]?.id || '';

  const newScenes = [];
  for (let i = 0; i < lines.length; i += 2) {
    const chunk = lines.slice(i, i + 2);
    const startTag = chunk[0].timeLabel || `ท่อนที่ ${newScenes.length + 1}`;
    const cueText = chunk.map(c => (c.timeLabel ? `[${c.timeLabel}] ${c.text}` : c.text)).join('\n');
    newScenes.push({
      id: `sc_mv_auto_${Date.now()}_${i}`,
      title: `ฉาก MV ที่ ${newScenes.length + 1} (${startTag})`,
      characterIds: defaultCharIds,
      locationId: defaultLocId,
      lyricCue: cueText,
      dialogue: cueText,
      prompt916: `Vertical 9:16 cinematic music video shot matching mood of "${chunk[0].text}", expressive lighting --ar 9:16`,
      prompt169: `Widescreen 16:9 cinematic music video shot matching mood of "${chunk[0].text}", anamorphic lens --ar 16:9`,
      isOpen: true
    });
  }
  proj.scenes = newScenes;
  saveProjects();
  workspaceSubTab = 'scenes';
  renderStudioWorkspace();
  refreshLucideIcons();
  showToast(`สร้าง ${newScenes.length} ฉาก MV พร้อมเวลาเนื้อเพลงเรียบร้อย!`);
}

function downloadLyricsLrc() {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  const lines = proj.musicStudio?.timedLines || [];
  if (lines.length === 0) return showToast('ยังไม่มีข้อมูลเวลาในเครื่องเคาะ');
  const lrc = `[ti:${proj.title}]\n[ar:DAILY QUEEN]\n` +
    lines.map(l => `[${formatLyricTimestamp(l.time || 0)}]${l.text}`).join('\n');
  triggerFileDownload(lrc, `${sanitizeFileName(proj.title)}.lrc`, 'text/plain;charset=utf-8');
  showToast('ดาวน์โหลดไฟล์ .LRC เรียบร้อย!');
}

function formatSrtTime(sec) {
  const s = Math.max(0, Number(sec || 0));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = Math.floor(s % 60);
  const ms = Math.floor((s - Math.floor(s)) * 1000);
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
}

function downloadLyricsSrt() {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  const lines = proj.musicStudio?.timedLines || [];
  if (lines.length === 0) return showToast('ยังไม่มีข้อมูลเวลาในเครื่องเคาะ');
  const srt = lines.map((l, i) => {
    const start = Number(l.time || 0);
    const nextTime = lines[i + 1]?.time;
    const end = nextTime !== null && nextTime !== undefined && nextTime > start ? nextTime : start + 3.5;
    return `${i + 1}\n${formatSrtTime(start)} --> ${formatSrtTime(end)}\n${l.text}\n`;
  }).join('\n');
  triggerFileDownload(srt, `${sanitizeFileName(proj.title)}.srt`, 'text/plain;charset=utf-8');
  showToast('ดาวน์โหลดไฟล์ซับ .SRT เรียบร้อย!');
}

function downloadLyricTapperArtifactHtml() {
  const proj = projects.find(p => p.id === activeProjectId);
  const title = proj?.title || 'DAILY QUEEN Lyric Tapper';
  const rawLyrics = (proj?.musicStudio?.lyrics || (proj?.scenes || []).map(s => s.songLyrics || '').join('\n')).trim();
  const artifactHtml = `<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Lyric Tapper — ${escapeHtml(title)}</title>
<style>
  body { font-family: 'Prompt', sans-serif; background: #FDFBF7; color: #1E1B4B; max-width: 820px; margin: 24px auto; padding: 0 16px; }
  .card { background: #fff; border: 1px solid #EDE3D0; border-radius: 20px; padding: 20px; margin-bottom: 16px; box-shadow: 0 6px 20px rgba(0,0,0,0.05); }
  button { cursor: pointer; border: none; border-radius: 12px; padding: 10px 16px; font-weight: bold; }
  .tap { width: 100%; padding: 16px; font-size: 16px; background: linear-gradient(90deg, #7C3AED, #EC4899); color: #fff; }
  .line { display: flex; gap: 10px; align-items: center; padding: 8px 10px; border-radius: 10px; border: 1px solid #EDE3D0; margin-bottom: 6px; }
  .line.active { background: #F3E8FF; border-color: #7C3AED; }
  .time { font-family: monospace; background: #111115; color: #FCD34D; padding: 3px 8px; border-radius: 6px; font-size: 12px; }
  textarea { width: 100%; border-radius: 12px; border: 1px solid #ddd; padding: 10px; font-family: inherit; }
</style>
</head>
<body>
  <h2>🎵 อาร์ติแฟกต์เคาะเนื้อเพลง — ${escapeHtml(title)}</h2>
  <div class="card">
    <p>1. เลือกไฟล์เพลง (MP3/WAV/M4A): <input type="file" id="audFile" accept="audio/*" /></p>
    <audio id="player" controls style="width:100%; margin: 10px 0;"></audio>
    <button class="tap" onclick="tapLine()">🥁 เคาะลงเวลาท่อนนี้ (หรือกด Spacebar)</button>
  </div>
  <div class="card">
    <textarea id="raw" rows="5">${escapeHtml(rawLyrics)}</textarea>
    <div style="margin-top:8px; display:flex; gap:8px; flex-wrap:wrap;">
      <button onclick="loadLines()" style="background:#7C3AED;color:#fff;">โหลดเนื้อเพลง</button>
      <button onclick="copyResult()" style="background:#111115;color:#FCD34D;">📋 คัดลอกเนื้อเพลงพร้อมเวลา</button>
      <button onclick="resetTimes()" style="background:#FFE4E6;color:#BE123C;">ล้างเวลา</button>
    </div>
  </div>
  <div class="card" id="list"></div>
<script>
  let items = [];
  const player = document.getElementById('player');
  document.getElementById('audFile').onchange = (e) => {
    const f = e.target.files[0];
    if (f) player.src = URL.createObjectURL(f);
  };
  function fmt(s) {
    if (s === null) return '--:--.--';
    const m = Math.floor(s / 60), sc = Math.floor(s % 60), h = Math.floor((s - Math.floor(s)) * 100);
    return String(m).padStart(2,'0') + ':' + String(sc).padStart(2,'0') + '.' + String(h).padStart(2,'0');
  }
  function loadLines() {
    items = document.getElementById('raw').value.split(/\\r?\\n/).map(t => t.trim()).filter(Boolean).map(text => ({ text, time: null }));
    render();
  }
  function tapLine() {
    const idx = items.findIndex(x => x.time === null);
    if (idx < 0) return alert('เคาะครบทุกบรรทัดแล้ว!');
    items[idx].time = Number(player.currentTime.toFixed(2));
    render();
  }
  function resetTimes() { items.forEach(x => x.time = null); render(); }
  function copyResult() {
    const out = items.map(x => '[' + fmt(x.time) + '] ' + x.text).join('\\n');
    navigator.clipboard.writeText(out).then(() => alert('คัดลอกเนื้อเพลงพร้อมเวลาแล้ว!'));
  }
  function render() {
    const nextIdx = items.findIndex(x => x.time === null);
    document.getElementById('list').innerHTML = items.map((x, i) =>
      '<div class="line ' + (i === nextIdx ? 'active' : '') + '"><span class="time">[' + fmt(x.time) + ']</span><span>' + x.text + '</span></div>'
    ).join('');
  }
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && document.activeElement.tagName !== 'TEXTAREA') { e.preventDefault(); tapLine(); }
  });
  loadLines();
</script>
</body>
</html>`;
  triggerFileDownload(artifactHtml, `Lyric_Tapper_${sanitizeFileName(title)}.html`, 'text/html;charset=utf-8');
  showToast('ดาวน์โหลดอาร์ติแฟกต์เคาะเนื้อเพลง (.html) เรียบร้อย!');
}

// Spacebar shortcut inside app when Lyric Tapper tab is open
document.addEventListener('keydown', (e) => {
  if (
    e.code === 'Space' &&
    currentTab === 'studio' &&
    studioSubView === 'workspace' &&
    workspaceSubTab === 'lyric_tapper' &&
    !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)
  ) {
    const audioEl = document.getElementById('tapperAudioPlayer');
    if (audioEl && !audioEl.paused) {
      e.preventDefault();
      tapCurrentLyricLine();
    }
  }
});

// =========================================================================
// 4. FINAL VIDEO / MV UPLOAD & READY-TO-POST HUB (พร้อมโพสต์เผยแพร่)
// =========================================================================
async function handleUploadFinalVideo(event, targetProjId) {
  const file = event.target.files?.[0];
  if (!file) return;
  const proj = projects.find(p => p.id === (targetProjId || activeProjectId));
  if (!proj) return;
  const pub = ensurePublishVisibility(ensureProjectPublishing(proj));
  try {
    if (pub.finalVideoMediaId) await deleteMediaBlob(pub.finalVideoMediaId);
    const mediaId = `final_vid_${proj.id}_${Date.now()}`;
    await saveMediaBlob(mediaId, file);
    pub.finalVideoMediaId = mediaId;
    pub.finalVideoFileName = file.name;
    pub.finalVideoSize = file.size;
    proj.updatedAt = 'เมื่อสักครู่';
    saveProjects();
    renderCurrentView();
    showToast(`อัปโหลดวิดีโอ/MV พร้อมโพสต์ "${file.name}" เรียบร้อย!`);
  } catch (err) {
    showToast('ไม่สามารถบันทึกวิดีโอได้');
  }
  event.target.value = '';
}

async function removeFinalVideo(targetProjId) {
  const proj = projects.find(p => p.id === (targetProjId || activeProjectId));
  if (!proj?.publishing?.finalVideoMediaId) return;
  await deleteMediaBlob(proj.publishing.finalVideoMediaId);
  proj.publishing.finalVideoMediaId = '';
  proj.publishing.finalVideoFileName = '';
  proj.publishing.finalVideoSize = 0;
  saveProjects();
  renderCurrentView();
  showToast('ลบวิดีโอพร้อมโพสต์แล้ว');
}

function updatePublishStatus(projId, status) {
  const proj = projects.find(p => p.id === projId);
  if (!proj) return;
  const pub = ensurePublishVisibility(ensureProjectPublishing(proj));
  pub.status = status;
  if (status === 'โพสต์แล้ว') {
    pub.publishedAt = new Date().toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' });
  }
  saveProjects();
  renderCurrentView();
  showToast(status === 'โพสต์แล้ว' ? `ย้าย "${proj.title}" ไปหมวดเผยแพร่แล้ว ✓` : `เปลี่ยนสถานะเป็น "${status}" แล้ว`);
}

function setPublishHubTab(tab) {
  publishHubTab = tab === 'published' ? 'published' : 'ready';
  renderPublishHubView();
  refreshLucideIcons();
  hydrateMediaElements();
}

function togglePublishCardEye(projId) {
  const proj = projects.find(p => p.id === projId);
  if (!proj) return;
  const pub = ensurePublishVisibility(ensureProjectPublishing(proj));
  pub.cardOpen = !pub.cardOpen;
  saveProjects();
  renderCurrentView();
}

function togglePublishFieldEye(projId, fieldKey) {
  const proj = projects.find(p => p.id === projId);
  if (!proj) return;
  const pub = ensurePublishVisibility(ensureProjectPublishing(proj));
  pub.visibleFields[fieldKey] = !pub.visibleFields[fieldKey];
  saveProjects();
  renderCurrentView();
}

function setAllPublishFieldsEye(projId, openVal) {
  const proj = projects.find(p => p.id === projId);
  if (!proj) return;
  const pub = ensurePublishVisibility(ensureProjectPublishing(proj));
  PUBLISH_FIELDS_META.forEach(f => { pub.visibleFields[f.key] = openVal; });
  saveProjects();
  renderCurrentView();
}

function getExtraScriptForPublish(proj) {
  if (proj.category === 'music_mv') {
    return buildTimedLyricsText(proj) || proj.musicStudio?.lyrics || '';
  }
  const vo = (proj.musicStudio?.voiceoverScript || '').trim();
  if (vo) return vo;
  if (proj.category === 'story') {
    const lyrics = (proj.scenes || []).map(s => s.songLyrics).filter(Boolean).join('\n');
    const story = (proj.scenes || []).map(s => s.dialogue).filter(Boolean).join('\n');
    return [story, lyrics].filter(Boolean).join('\n\n');
  }
  return (proj.scenes || []).map(s => s.dialogue).filter(Boolean).join('\n');
}

function copySelectedPublishFields(projId) {
  const proj = projects.find(p => p.id === (projId || activeProjectId));
  if (!proj) return;
  const pub = ensurePublishVisibility(ensureProjectPublishing(proj));
  const vis = pub.visibleFields;
  const parts = [];

  if (vis.title) {
    parts.push(`${proj.title}${proj.episode ? ' — ' + proj.episode : ''}`);
  }
  if (vis.coverHeadline && pub.coverHeadline?.trim()) {
    parts.push(`[หน้าปก] ${pub.coverHeadline.trim()}`);
  }
  if (vis.caption && pub.caption?.trim()) {
    parts.push(pub.caption.trim());
  }
  if (vis.hashtags && pub.hashtags?.trim()) {
    parts.push(pub.hashtags.trim());
  }
  if (vis.extraScript) {
    const scriptText = getExtraScriptForPublish(proj).trim();
    if (scriptText) parts.push(`[เนื้อเพลง / บทประกอบ]\n${scriptText}`);
  }

  if (parts.length === 0) return showToast('กรุณาเปิดตาอย่างน้อย 1 ช่องที่มีข้อความก่อนคัดลอก');
  copyToClipboard(parts.join('\n\n'), 'คัดลอกชุดพร้อมโพสต์ (เฉพาะช่องที่เปิดตา) เรียบร้อย!');
}

function setPublishCategoryFilter(catId) {
  publishCategoryFilter = catId;
  renderPublishHubView();
  refreshLucideIcons();
  hydrateMediaElements();
}

function setPublishStatusFilter(status) {
  publishStatusFilter = status;
  renderPublishHubView();
  refreshLucideIcons();
  hydrateMediaElements();
}

function openProjectInStudioFromPublish(projId, subTab = 'publish_pack') {
  const proj = projects.find(p => p.id === projId);
  if (!proj) return;
  currentTab = 'studio';
  studioSubView = 'workspace';
  activeCategoryId = proj.category;
  activeProjectId = proj.id;
  workspaceSubTab = subTab;
  updateTopTabButtons();
  renderCurrentView();
}

function renderPublishHubView() {
  const root = document.getElementById('appRoot');
  const isPublishedView = publishHubTab === 'published';

  const readyList = projects.filter(p => ensurePublishVisibility(ensureProjectPublishing(p)).status !== 'โพสต์แล้ว');
  const publishedList = projects.filter(p => ensurePublishVisibility(ensureProjectPublishing(p)).status === 'โพสต์แล้ว');

  const filtered = getFilteredProjects(publishCategoryFilter === 'all' ? null : publishCategoryFilter).filter(p => {
    const st = ensurePublishVisibility(ensureProjectPublishing(p)).status;
    return isPublishedView ? st === 'โพสต์แล้ว' : st !== 'โพสต์แล้ว';
  });

  root.innerHTML = `
    <section class="mb-5 kawaii-hero-banner text-white rounded-3xl p-5 sm:p-6 border-2 border-purple-300/40">
      <span class="pointer-events-none select-none absolute top-3 right-10 text-xl opacity-80 cute-twinkle">🌙</span>
      <span class="pointer-events-none select-none absolute bottom-2 right-1/3 text-lg opacity-70 cute-float-slow">🦋</span>
      <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-amber-200/40 text-amber-200 text-xs font-bold mb-2">
            <i data-lucide="send" class="w-3.5 h-3.5"></i>
            <span>ศูนย์รวมพร้อมโพสต์ & เผยแพร่แล้ว (แยกชัดเจน 2 หมวด)</span>
          </span>
          <h2 class="text-2xl font-extrabold">
            ${isPublishedView ? '🌐 รายการที่เผยแพร่แล้ว (Published)' : '📦 รายการพร้อมโพสต์ (Ready to Post)'}
          </h2>
          <p class="text-xs text-purple-100/90 mt-1">
            ครบทั้งหน้าปก, วิดีโอพร้อมโพสต์ 2 ขนาด (9:16 & 16:9), ไฟล์เสียง, แคปชั่น, แฮชแท็ก และปุ่มเปิด/ปิดตาเลือกคัดลอกที่เดียว
          </p>
        </div>

        <!-- Distinct 2-Tab Switcher: พร้อมโพสต์ vs เผยแพร่แล้ว -->
        <div class="grid grid-cols-2 gap-2 bg-white/15 p-1.5 rounded-2xl border border-white/25 shrink-0">
          <button
            type="button"
            onclick="setPublishHubTab('ready')"
            class="px-4 py-2.5 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-2 ${
              !isPublishedView ? 'bg-amber-300 text-studio-black shadow-md' : 'text-white hover:bg-white/15'
            }"
          >
            <span>📦 พร้อมโพสต์</span>
            <span class="px-2 py-0.5 rounded-full text-[10px] ${!isPublishedView ? 'bg-studio-black text-amber-300' : 'bg-white/20 text-white'}">${readyList.length}</span>
          </button>
          <button
            type="button"
            onclick="setPublishHubTab('published')"
            class="px-4 py-2.5 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-2 ${
              isPublishedView ? 'bg-emerald-400 text-studio-black shadow-md' : 'text-white hover:bg-white/15'
            }"
          >
            <span>🌐 เผยแพร่แล้ว</span>
            <span class="px-2 py-0.5 rounded-full text-[10px] ${isPublishedView ? 'bg-studio-black text-emerald-300' : 'bg-white/20 text-white'}">${publishedList.length}</span>
          </button>
        </div>
      </div>
    </section>

    <!-- Category Filters -->
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div class="flex flex-wrap items-center gap-1.5">
        <button onclick="setPublishCategoryFilter('all')" class="px-3 py-1.5 rounded-xl text-xs font-bold ${publishCategoryFilter === 'all' ? 'bg-studio-purple text-white' : 'bg-white text-zinc-700 border border-cream-200'}">ทั้งหมด (6 ช่อง)</button>
        ${CATEGORIES.map(c => `
          <button onclick="setPublishCategoryFilter('${c.id}')" class="px-3 py-1.5 rounded-xl text-xs font-bold ${publishCategoryFilter === c.id ? 'bg-studio-purple text-white' : 'bg-white text-zinc-700 border border-cream-200'}">${c.emoji} ${c.name}</button>
        `).join('')}
      </div>
      <span class="text-xs font-bold ${isPublishedView ? 'text-emerald-700' : 'text-amber-800'}">
        กำลังแสดง: ${isPublishedView ? '🌐 เผยแพร่แล้ว' : '📦 พร้อมโพสต์'} (${filtered.length} รายการ)
      </span>
    </div>

    <!-- Cards -->
    <div class="space-y-4">
      ${filtered.length === 0 ? `
        <div class="bg-white rounded-3xl p-8 border border-cream-200 text-center text-xs text-zinc-500">
          ${isPublishedView ? 'ยังไม่มีรายการที่ย้ายไป "เผยแพร่แล้ว" — กดปุ่ม "🚀 ย้ายไปเผยแพร่แล้ว" ที่การ์ดในแท็บพร้อมโพสต์ได้เลย' : 'ไม่มีรายการในแท็บพร้อมโพสต์'}
        </div>
      ` : filtered.map((proj, idx) => {
        const cat = CATEGORIES.find(c => c.id === proj.category) || CATEGORIES[0];
        const pub = ensurePublishVisibility(ensureProjectPublishing(proj));
        const vis = pub.visibleFields;
        const extraScript = getExtraScriptForPublish(proj);
        const isPosted = pub.status === 'โพสต์แล้ว';

        return `
          <div class="bg-white rounded-3xl p-5 border-2 ${isPosted ? 'border-emerald-300' : cat.borderClass} shadow-2xs space-y-4">
            <!-- Card Top Header -->
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div class="flex items-center gap-3 min-w-0">
                <div class="w-11 h-11 rounded-2xl bg-gradient-to-br ${cat.gradient} text-white flex items-center justify-center text-xl shrink-0">
                  <span>${cat.emoji}</span>
                </div>
                <div class="min-w-0">
                  <div class="flex flex-wrap items-center gap-1.5">
                    <span class="px-2 py-0.5 rounded-full ${cat.badgeBg} ${cat.badgeText} text-[10px] font-bold">${cat.name} #${idx + 1}</span>
                    <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                      isPosted ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'
                    }">${isPosted ? `🌐 เผยแพร่แล้ว${pub.publishedAt ? ' • ' + pub.publishedAt : ''}` : '📦 พร้อมโพสต์'}</span>
                  </div>
                  <h3 class="font-extrabold text-base text-studio-indigo truncate mt-0.5">${escapeHtml(proj.title)}</h3>
                  <p class="text-[11px] text-zinc-500 truncate">${escapeHtml(proj.episode || '')}</p>
                </div>
              </div>

              <div class="flex flex-wrap items-center gap-2">
                ${isPosted ? `
                  <button
                    type="button"
                    onclick="updatePublishStatus('${proj.id}', 'พร้อมโพสต์')"
                    class="px-3 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-extrabold"
                  >↩️ ย้ายกลับไปพร้อมโพสต์</button>
                ` : `
                  <button
                    type="button"
                    onclick="updatePublishStatus('${proj.id}', 'โพสต์แล้ว')"
                    class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs"
                  >🚀 ย้ายไปเผยแพร่แล้ว</button>
                `}
                <button
                  type="button"
                  onclick="copySelectedPublishFields('${proj.id}')"
                  class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-studio-purple to-pink-600 hover:opacity-95 text-white text-xs font-extrabold shadow-xs"
                >
                  <i data-lucide="copy-check" class="w-4 h-4"></i>
                  <span>คัดลอกที่เดียว</span>
                </button>
                <button
                  type="button"
                  onclick="openProjectInStudioFromPublish('${proj.id}', 'publish_pack')"
                  class="px-3 py-2 rounded-xl bg-cream-100 hover:bg-purple-50 border border-cream-200 text-xs font-bold text-studio-indigo"
                >แก้ไข</button>
                <button
                  type="button"
                  onclick="togglePublishCardEye('${proj.id}')"
                  title="${pub.cardOpen ? 'ปิดตาพับการ์ด' : 'เปิดตาดูรายละเอียด'}"
                  class="p-2 rounded-xl bg-cream-100 hover:bg-purple-100 border border-cream-200 text-studio-indigo"
                >
                  <i data-lucide="${pub.cardOpen ? 'eye' : 'eye-off'}" class="w-4 h-4"></i>
                </button>
              </div>
            </div>

            ${pub.cardOpen ? `
              <div class="pt-4 border-t border-cream-200 grid grid-cols-1 lg:grid-cols-12 gap-4">
                <!-- Media Column: Cover + Final MV/Video + Audio -->
                <div class="lg:col-span-5 space-y-3">
                  <div class="bg-cream-50 rounded-2xl p-3 border border-cream-200 space-y-2">
                    <div class="flex items-center justify-between gap-2 text-xs font-bold text-studio-indigo">
                      <span>🖼️ หน้าปกคลิป / ปก MV</span>
                      <div class="flex items-center gap-2">
                        <button type="button" onclick="openImageLibraryPicker('project_cover', '${proj.id}')" class="text-[11px] text-amber-800 bg-amber-100 hover:bg-amber-200 px-2 py-0.5 rounded-lg font-extrabold">เลือกจากคลัง</button>
                        ${pub.coverMediaId ? `<a data-media-download-id="${pub.coverMediaId}" download="${escapeHtml(pub.coverFileName || 'cover.png')}" class="text-studio-purple underline text-[11px]">ดาวน์โหลดปก</a>` : ''}
                      </div>
                    </div>
                    ${pub.coverMediaId ? `
                      <img data-media-cover-id="${pub.coverMediaId}" alt="ปกคลิป" class="hidden w-full max-h-44 object-cover rounded-xl border border-cream-200" />
                    ` : `<p class="text-[11px] text-zinc-400">ยังไม่ได้อัปโหลดปก (กด "สร้าง & แต่งภาพ" หรือ "แก้ไขในสตูดิโอ" เพื่อเพิ่มปก)</p>`}
                    ${(pub.multiCovers || []).length > 0 ? `
                      <div class="pt-2 border-t border-cream-200 space-y-1">
                        <span class="text-[10px] font-extrabold text-studio-purple">ชุดปกหลายแพลตฟอร์ม (${pub.multiCovers.length} ขนาด):</span>
                        <div class="flex flex-wrap gap-1">
                          ${pub.multiCovers.map(mc => `
                            <a
                              data-media-download-id="${mc.mediaId}"
                              download="${escapeHtml(mc.fileName || 'cover.jpg')}"
                              class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white hover:bg-purple-100 border border-purple-200 text-[10px] font-bold text-studio-indigo"
                            >⬇️ ${escapeHtml(mc.label)}</a>
                          `).join('')}
                        </div>
                      </div>
                    ` : ''}
                  </div>

                  <div class="bg-cream-50 rounded-2xl p-3 border border-cream-200 space-y-2.5">
                    <div class="flex flex-wrap items-center justify-between gap-1 text-xs font-bold text-studio-indigo">
                      <span>🎬 วิดีโอ MV / คลิปพร้อมโพสต์ (9:16 & 16:9)</span>
                      <div class="flex items-center gap-1.5">
                        <label class="cursor-pointer text-[10px] bg-fuchsia-100 hover:bg-fuchsia-200 text-fuchsia-800 px-2 py-0.5 rounded-lg font-extrabold">
                          + 9:16
                          <input type="file" accept="video/*" onchange="handleUploadDualFinalVideo(event, 'v916', '${proj.id}')" class="hidden" />
                        </label>
                        <label class="cursor-pointer text-[10px] bg-indigo-100 hover:bg-indigo-200 text-indigo-800 px-2 py-0.5 rounded-lg font-extrabold">
                          + 16:9
                          <input type="file" accept="video/*" onchange="handleUploadDualFinalVideo(event, 'v169', '${proj.id}')" class="hidden" />
                        </label>
                      </div>
                    </div>

                    ${(pub.finalVideos?.v916 || pub.finalVideos?.v169) ? `
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        ${[
                          { k: 'v916', label: '📱 แนวตั้ง 9:16', item: pub.finalVideos?.v916 },
                          { k: 'v169', label: '🖥️ แนวนอน 16:9', item: pub.finalVideos?.v169 }
                        ].map(v => v.item ? `
                          <div class="bg-white rounded-xl p-2 border border-cream-200 space-y-1">
                            <div class="flex items-center justify-between text-[10px] font-bold">
                              <span class="text-studio-indigo">${v.label}</span>
                              <div class="flex items-center gap-1.5">
                                <a data-media-download-id="${v.item.mediaId}" download="${escapeHtml(v.item.fileName)}" class="text-studio-purple underline">โหลด</a>
                                <button onclick="removeDualFinalVideo('${v.k}', '${proj.id}')" class="text-rose-600">ลบ</button>
                              </div>
                            </div>
                            <video controls data-media-video-id="${v.item.mediaId}" class="w-full max-h-36 rounded-lg bg-black"></video>
                          </div>
                        ` : `
                          <div class="bg-white/60 rounded-xl p-3 border border-dashed border-cream-200 flex items-center justify-center text-[10px] text-zinc-400">
                            ยังไม่มี ${v.label}
                          </div>
                        `).join('')}
                      </div>
                    ` : (pub.finalVideoMediaId ? `
                      <video controls data-media-video-id="${pub.finalVideoMediaId}" class="w-full max-h-44 rounded-xl bg-black"></video>
                      <div class="flex items-center justify-between text-[11px] text-zinc-500">
                        <span class="truncate">${escapeHtml(pub.finalVideoFileName || 'video.mp4')}</span>
                        <div class="flex items-center gap-2 shrink-0">
                          <a data-media-download-id="${pub.finalVideoMediaId}" download="${escapeHtml(pub.finalVideoFileName || 'video.mp4')}" class="text-studio-purple font-bold underline">โหลดคลิป</a>
                          <button onclick="removeFinalVideo('${proj.id}')" class="text-rose-600 font-bold">ลบ</button>
                        </div>
                      </div>
                    ` : `<p class="text-[11px] text-zinc-400">ยังไม่ได้อัปโหลดวิดีโอ MV/คลิปพร้อมโพสต์ (รองรับทั้ง 9:16 และ 16:9)</p>`)}
                  </div>

                  <div class="bg-purple-50/60 rounded-2xl p-3 border border-purple-200 space-y-2">
                    <div class="flex items-center justify-between text-xs font-bold text-studio-indigo">
                      <span>🎵 ไฟล์เสียง (${(pub.audioTracks || []).length})</span>
                      <label class="cursor-pointer text-[11px] text-studio-purple font-bold hover:underline">
                        + เพิ่มไฟล์เสียง
                        <input type="file" accept="audio/*" multiple onchange="handleUploadProjectAudio(event, '${proj.id}')" class="hidden" />
                      </label>
                    </div>
                    ${(pub.audioTracks || []).length > 0 ? pub.audioTracks.slice(0, 2).map(t => `
                      <div class="space-y-1">
                        <p class="text-[11px] font-semibold text-studio-indigo truncate">${escapeHtml(t.title || t.fileName)}</p>
                        <audio controls data-media-audio-id="${t.mediaId}" class="w-full h-8"></audio>
                      </div>
                    `).join('') : `<p class="text-[11px] text-zinc-400">ยังไม่ได้อัปโหลดไฟล์เสียง</p>`}
                  </div>

                  <!-- Post-Publish Episode/Clip Links Box (Synced Directly to Analytics — No Duplication!) -->
                  <div class="bg-emerald-50/75 rounded-2xl p-3 border-2 ${isPosted ? 'border-emerald-300' : 'border-emerald-200/70'} space-y-2">
                    <div class="flex flex-wrap items-center justify-between gap-1.5">
                      <span class="text-xs font-extrabold text-emerald-950">🔗 ลิงก์ตอน/คลิปที่ลงแล้ว (เชื่อมสถิติอัตโนมัติ)</span>
                      <button
                        type="button"
                        onclick="runAutoSyncSingleProject('${proj.id}')"
                        class="px-2 py-0.5 rounded-lg bg-studio-black text-amber-300 text-[10px] font-extrabold"
                      >⚡ วิเคราะห์ยอดทันที</button>
                    </div>
                    <div class="space-y-1.5">
                      <div class="flex items-center gap-1.5">
                        <span class="w-6 text-[10px] font-extrabold text-red-600">YT</span>
                        <input type="text" value="${escapeHtml(proj.analytics?.youtubeUrl || '')}" onchange="handleAnalyticsUrlChanged('${proj.id}', 'youtubeUrl', this.value)" placeholder="วางลิงก์ YouTube ของตอน/คลิปนี้..." class="flex-1 px-2 py-1 rounded-lg bg-white border border-emerald-200 text-[11px]" />
                        <span class="text-[10px] font-extrabold text-studio-indigo shrink-0">${formatCompactNumber(proj.analytics?.ytViews || 0)}</span>
                      </div>
                      <div class="flex items-center gap-1.5">
                        <span class="w-6 text-[10px] font-extrabold text-zinc-900">TT</span>
                        <input type="text" value="${escapeHtml(proj.analytics?.tiktokUrl || '')}" onchange="handleAnalyticsUrlChanged('${proj.id}', 'tiktokUrl', this.value)" placeholder="วางลิงก์ TikTok / Reels..." class="flex-1 px-2 py-1 rounded-lg bg-white border border-emerald-200 text-[11px]" />
                        <span class="text-[10px] font-extrabold text-studio-indigo shrink-0">${formatCompactNumber(proj.analytics?.ttViews || 0)}</span>
                      </div>
                      <div class="flex items-center gap-1.5">
                        <span class="w-6 text-[10px] font-extrabold text-blue-600">FB</span>
                        <input type="text" value="${escapeHtml(proj.analytics?.facebookUrl || '')}" onchange="handleAnalyticsUrlChanged('${proj.id}', 'facebookUrl', this.value)" placeholder="วางลิงก์ Facebook..." class="flex-1 px-2 py-1 rounded-lg bg-white border border-emerald-200 text-[11px]" />
                        <span class="text-[10px] font-extrabold text-studio-indigo shrink-0">${formatCompactNumber(proj.analytics?.fbViews || 0)}</span>
                      </div>
                      <div class="flex items-center gap-1.5">
                        <span class="w-6 text-[10px] font-extrabold text-purple-700">อื่นๆ</span>
                        <input type="text" value="${escapeHtml(proj.analytics?.distroUrl || '')}" onchange="handleAnalyticsUrlChanged('${proj.id}', 'distroUrl', this.value)" placeholder="ลิงก์ DistroKid / Spotify / MEB..." class="flex-1 px-2 py-1 rounded-lg bg-white border border-emerald-200 text-[11px]" />
                      </div>
                    </div>
                    <div class="flex items-center justify-between pt-1 text-[10px]">
                      <span class="font-bold text-emerald-800">
                        รวมยอด: <strong>${Number(proj.analytics?.viewsYear || 0).toLocaleString()} วิว</strong> ${proj.analytics?.lastSyncedAt ? `• ${escapeHtml(proj.analytics.lastSyncedAt)}` : ''}
                      </span>
                      <button type="button" onclick="jumpToProjectAnalytics('${proj.category}')" class="text-studio-purple font-extrabold hover:underline">📊 ดูสรุปสถิติ →</button>
                    </div>
                  </div>
                </div>

                <!-- Eye-Toggle Selective Copy Column -->
                <div class="lg:col-span-7 space-y-2.5">
                  <div class="flex flex-wrap items-center justify-between gap-2 bg-purple-50/70 px-3 py-2 rounded-xl border border-purple-200">
                    <span class="text-xs font-extrabold text-studio-indigo">เลือกเปิดตา / ปิดตา เฉพาะส่วนที่ต้องการคัดลอก:</span>
                    <div class="flex items-center gap-1.5">
                      <button type="button" onclick="setAllPublishFieldsEye('${proj.id}', true)" class="px-2 py-0.5 rounded bg-white text-[11px] font-bold text-studio-purple border border-purple-200">เปิดตาหมด</button>
                      <button type="button" onclick="setAllPublishFieldsEye('${proj.id}', false)" class="px-2 py-0.5 rounded bg-white text-[11px] font-bold text-zinc-500 border border-cream-200">ปิดตาหมด</button>
                    </div>
                  </div>

                  ${PUBLISH_FIELDS_META.map(f => {
                    const isOpenField = !!vis[f.key];
                    let valText = '';
                    if (f.key === 'title') valText = `${proj.title}${proj.episode ? ' — ' + proj.episode : ''}`;
                    if (f.key === 'coverHeadline') valText = pub.coverHeadline || '(ยังไม่ได้กรอกข้อความบนปก)';
                    if (f.key === 'caption') valText = pub.caption || '(ยังไม่ได้กรอกแคปชั่น)';
                    if (f.key === 'hashtags') valText = pub.hashtags || '(ยังไม่ได้กรอกแฮชแท็ก)';
                    if (f.key === 'extraScript') valText = extraScript || '(ยังไม่มีเนื้อเพลงหรือบทพูด)';

                    return `
                      <div class="rounded-2xl border p-3 transition-all ${
                        isOpenField ? 'bg-white border-purple-200' : 'bg-cream-50/60 border-cream-200 opacity-65'
                      }">
                        <div class="flex items-center justify-between gap-2">
                          <span class="text-xs font-extrabold text-studio-indigo">${f.label}</span>
                          <button
                            type="button"
                            onclick="togglePublishFieldEye('${proj.id}', '${f.key}')"
                            class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                              isOpenField ? 'bg-purple-100 text-purple-800' : 'bg-zinc-200 text-zinc-600'
                            }"
                          >
                            <i data-lucide="${isOpenField ? 'eye' : 'eye-off'}" class="w-3.5 h-3.5"></i>
                            <span>${isOpenField ? 'เปิดตา (รวมในชุดก๊อป)' : 'ปิดตา (ไม่ก๊อป)'}</span>
                          </button>
                        </div>
                        ${isOpenField ? `
                          <p class="mt-2 text-xs text-zinc-700 whitespace-pre-wrap leading-relaxed max-h-28 overflow-y-auto">${escapeHtml(valText)}</p>
                        ` : ''}
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// Utility helpers
function sanitizeFileName(name) {
  return (name || 'file').replace(/[\\/:*?"<>|]/g, '_').slice(0, 60);
}

function triggerFileDownload(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// =========================================================================
// 5. EXPLICIT SAVE BUTTON & STRICT UNSAVED-CHANGES NAVIGATION GUARD
// =========================================================================
let hasUnsavedEdits = false;
let pendingGuardedNavigation = null;

function updateGlobalSaveButtonUI(state, timeLabel) {
  const btn = document.getElementById('globalSaveBtn');
  const txt = document.getElementById('globalSaveBtnText');
  if (!btn || !txt) return;

  if (state === 'dirty') {
    btn.className = 'inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-extrabold text-studio-black bg-amber-400 hover:bg-amber-300 ring-2 ring-amber-200 rounded-xl shadow-sm transition-all whitespace-nowrap';
    txt.textContent = 'บันทึกการแก้ไข *';
  } else if (state === 'saved') {
    btn.className = 'inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-xs transition-all whitespace-nowrap';
    txt.textContent = timeLabel ? `บันทึกแล้ว ${timeLabel}` : 'บันทึกแล้ว ✓';
  } else {
    btn.className = 'inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-xs transition-all whitespace-nowrap';
    txt.textContent = 'บันทึก';
  }
}

function markUnsavedChanges() {
  hasUnsavedEdits = true;
  updateGlobalSaveButtonUI('dirty');
}

function saveAllChangesNow() {
  // Commit any currently focused input/textarea before saving
  const activeEl = document.activeElement;
  if (activeEl && ['INPUT', 'TEXTAREA', 'SELECT'].includes(activeEl.tagName)) {
    activeEl.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // Update active project's timestamp if inside workspace
  const proj = projects.find(p => p.id === activeProjectId);
  if (proj && currentTab === 'studio') {
    const nowTime = new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
    proj.updatedAt = `วันนี้ ${nowTime}`;
  }

  saveProjects();
  saveRetirementState();
  hasUnsavedEdits = false;

  const stamp = new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
  updateGlobalSaveButtonUI('saved', stamp);
  showToast(`บันทึกข้อมูลทั้งหมดเรียบร้อยแล้ว! (${stamp})`);
}

function guardUnsavedNavigation(actionFn) {
  if (!hasUnsavedEdits) {
    actionFn();
    return;
  }
  pendingGuardedNavigation = actionFn;
  const modal = document.getElementById('unsavedGuardModal');
  if (modal) {
    modal.classList.remove('hidden');
    refreshLucideIcons();
  }
}

function closeUnsavedGuardModal() {
  pendingGuardedNavigation = null;
  const modal = document.getElementById('unsavedGuardModal');
  if (modal) modal.classList.add('hidden');
}

function saveAndProceedPendingNavigation() {
  const nextFn = pendingGuardedNavigation;
  closeUnsavedGuardModal();
  saveAllChangesNow();
  if (typeof nextFn === 'function') {
    nextFn();
  }
}

// Wrap all navigation functions so user cannot leave a page while edits are unsaved
function installUnsavedNavigationGuards() {
  const guardedNames = [
    'setMainTab',
    'backToStudioOverview',
    'openCategoryWorkspace',
    'switchWorkspaceCategory',
    'selectWorkspaceProject',
    'setWorkspaceSubTab',
    'openProjectInStudioFromPublish',
    'jumpToProjectAnalytics',
    'setFinancePeriodMode',
    'handlePickFinanceDate',
    'stepSelectedDate',
    'jumpToTodayDate',
    'handleSelectMonthKey',
    'selectRetirementYear',
    'openDailyRecordForDate'
  ];

  guardedNames.forEach((fnName) => {
    const origFn = window[fnName];
    if (typeof origFn !== 'function' || origFn.__isUnsavedGuarded) return;
    const wrapped = function (...args) {
      guardUnsavedNavigation(() => origFn.apply(this, args));
    };
    wrapped.__isUnsavedGuarded = true;
    window[fnName] = wrapped;
  });
}

// Detect edits anywhere inside #appRoot so Save button highlights immediately
document.addEventListener('DOMContentLoaded', () => {
  installUnsavedNavigationGuards();

  const root = document.getElementById('appRoot');
  if (root) {
    root.addEventListener('input', (e) => {
      const target = e.target;
      if (!target || !['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (currentTab === 'image_studio') return;
      if (['financeDatePicker', 'quickDashTitle', 'quickDashEpisode', 'quickDashSkills', 'quickDashNote'].includes(target.id) || target.type === 'checkbox') return;
      markUnsavedChanges();
    });
  }
});

// Browser-level warning if user tries to close tab or reload with unsaved edits
window.addEventListener('beforeunload', (e) => {
  if (hasUnsavedEdits) {
    e.preventDefault();
    e.returnValue = 'คุณมีการแก้ไขที่ยังไม่ได้บันทึก กรุณากดบันทึกก่อนออกจากหน้านี้';
  }
});

// Keyboard shortcut: Ctrl+S / Cmd+S to save anytime
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
    e.preventDefault();
    saveAllChangesNow();
  }
});

// =========================================================================
// 6. CUTE MASCOT HELPER INTERACTIONS
// =========================================================================
const CUTE_MASCOT_QUOTES = [
  'สู้ๆ นะควีน! คืนนี้แสงจันทร์เป็นใจ งานปังแน่นอน 🌙🦋',
  'อย่าลืมกดปุ่ม 💾 บันทึก หลังแก้บทเสร็จนะ ✦',
  'สะสมวันละนิด เป้าเกษียณ 33.48 ล้านใกล้แค่เอื้อม 🔮🌙',
  'เก่งมากเลย! ทำทีละตอน ทีละฉาก เดี๋ยวก็ครบเล่มแล้ว 📚🦋',
  'พักจิบน้ำหน่อยนะควีน แล้วมาสร้างผลงานสวยๆ กันต่อ ✿✦'
];
let cuteMascotQuoteIdx = 0;

function cycleCuteMascotQuote() {
  const bubble = document.getElementById('cuteMascotBubble');
  const txt = document.getElementById('cuteMascotText');
  if (!bubble || !txt) return;
  cuteMascotQuoteIdx = (cuteMascotQuoteIdx + 1) % CUTE_MASCOT_QUOTES.length;
  txt.textContent = CUTE_MASCOT_QUOTES[cuteMascotQuoteIdx];
  bubble.classList.remove('hidden');
  bubble.classList.add('flex');
}

function hideCuteMascotBubble() {
  const bubble = document.getElementById('cuteMascotBubble');
  if (bubble) {
    bubble.classList.add('hidden');
    bubble.classList.remove('flex');
  }
}

// =========================================================================
// 7. SCREEN ZOOM (A− / 100% / A+) & WIDE-SCREEN EXPAND / SHRINK CONTROLS
// =========================================================================
const UI_ZOOM_KEY = 'creator_studio_dq_zoom_pct_v1';
const UI_WIDE_KEY = 'creator_studio_dq_wide_mode_v1';
const UI_ZOOM_STEPS = [85, 90, 95, 100, 108, 115, 122, 130];
let currentUiZoomPct = 100;

function applyUiZoom(pct) {
  currentUiZoomPct = Math.max(85, Math.min(130, Number(pct || 100)));
  // Base 17px at 100% so default text is comfortably larger yet proportional
  const basePx = 17 * (currentUiZoomPct / 100);
  document.documentElement.style.fontSize = `${basePx.toFixed(2)}px`;
  const btn = document.getElementById('uiZoomResetBtn');
  if (btn) btn.textContent = `${currentUiZoomPct}%`;
  try {
    localStorage.setItem(UI_ZOOM_KEY, String(currentUiZoomPct));
  } catch (e) {}
}

function adjustUiZoom(deltaStep) {
  let nearestIdx = UI_ZOOM_STEPS.findIndex(v => v >= currentUiZoomPct);
  if (nearestIdx < 0) nearestIdx = UI_ZOOM_STEPS.length - 1;
  const nextIdx = Math.max(0, Math.min(UI_ZOOM_STEPS.length - 1, nearestIdx + deltaStep));
  applyUiZoom(UI_ZOOM_STEPS[nextIdx]);
  showToast(`ปรับขนาดหน้าจอเป็น ${UI_ZOOM_STEPS[nextIdx]}%`);
}

function resetUiZoom() {
  applyUiZoom(100);
  showToast('คืนค่าขนาดหน้าจอมาตรฐาน (100%)');
}

function applyWideScreenMode(isWide) {
  document.body.classList.toggle('dq-wide-mode', !!isWide);
  const btn = document.getElementById('wideModeToggleBtn');
  if (btn) {
    btn.innerHTML = `<i data-lucide="${isWide ? 'minimize-2' : 'maximize-2'}" class="w-3.5 h-3.5"></i>`;
    btn.title = isWide ? 'ย่อความกว้างหน้าจอกลับ' : 'ขยายความกว้างเต็มจอ';
  }
  try {
    localStorage.setItem(UI_WIDE_KEY, isWide ? '1' : '0');
  } catch (e) {}
  refreshLucideIcons();
}

function toggleWideScreenMode() {
  const next = !document.body.classList.contains('dq-wide-mode');
  applyWideScreenMode(next);
  showToast(next ? 'ขยายหน้าจอเต็มความกว้างแล้ว' : 'ย่อหน้าจอกลับขนาดปกติแล้ว');
}

document.addEventListener('DOMContentLoaded', () => {
  const savedZoom = Number(localStorage.getItem(UI_ZOOM_KEY) || 100);
  applyUiZoom(savedZoom);
  const savedWide = localStorage.getItem(UI_WIDE_KEY) === '1';
  if (savedWide) applyWideScreenMode(true);
});

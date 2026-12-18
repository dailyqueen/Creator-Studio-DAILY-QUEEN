// =========================================================================
// Creator Studio DAILY QUEEN — Complete Application Logic (v9.1)
// =========================================================================

// 1. MASTER CONSTANTS: 6 CONTENT CHANNELS & 2570–2575 RETIREMENT ROADMAP
const CATEGORIES = [
  {
    id: 'ebook',
    emoji: '📚',
    name: 'งานเขียน & อีบุ๊ก',
    shortName: 'งานเขียน/อีบุ๊ก',
    icon: 'book-marked',
    colorHex: '#6366F1',
    gradient: 'from-indigo-600 via-violet-700 to-studio-black',
    badgeBg: 'bg-indigo-100',
    badgeText: 'text-indigo-800',
    borderClass: 'border-indigo-300',
    desc: 'วางโครงเรื่องอีบุ๊ก นิยาย บทความ แพลนเนอร์ ต้นฉบับรายบท พร้อม Prompt ภาพประกอบ 9:16 & 16:9'
  },
  {
    id: 'music_mv',
    emoji: '🎵',
    name: 'เสียงเพลง & ดนตรี',
    shortName: 'เสียงเพลง/ดนตรี',
    icon: 'music',
    colorHex: '#8B5CF6',
    gradient: 'from-violet-600 via-purple-800 to-studio-black',
    badgeBg: 'bg-purple-100',
    badgeText: 'text-purple-800',
    borderClass: 'border-purple-300',
    desc: 'แยก Style เพลง + เนื้อเพลง คู่ขนานนักร้อง ฉากหลัง และฉาก MV สำหรับปล่อยสตรีมมิ่ง'
  },
  {
    id: 'podcast',
    emoji: '🎙️',
    name: 'พอดแคสต์',
    shortName: 'พอดแคสต์',
    icon: 'mic',
    colorHex: '#06B6D4',
    gradient: 'from-cyan-500 via-sky-600 to-studio-black',
    badgeBg: 'bg-cyan-100',
    badgeText: 'text-cyan-800',
    borderClass: 'border-cyan-300',
    desc: 'สคริปต์เล่าเรื่อง โฮสต์รายการ และฉากสตูดิโอพอดแคสต์'
  },
  {
    id: 'content',
    emoji: '💄',
    name: 'คอนเทนต์',
    shortName: 'คอนเทนต์',
    icon: 'sparkles',
    colorHex: '#EC4899',
    gradient: 'from-pink-500 via-rose-600 to-studio-black',
    badgeBg: 'bg-pink-100',
    badgeText: 'text-pink-800',
    borderClass: 'border-pink-300',
    desc: 'คอนเทนต์บิวตี้ ไลฟ์สไตล์ รีวิวสินค้า คลิปเปิดฮุก ปักตะกร้า พร็อพฉาก และจุดขาย'
  },
  {
    id: 'short_film',
    emoji: '🎬',
    name: 'หนังสั้น & เรื่องเล่าประจำวัน',
    shortName: 'หนังสั้น/เรื่องเล่า',
    icon: 'film',
    colorHex: '#10B981',
    gradient: 'from-emerald-500 via-teal-600 to-studio-black',
    badgeBg: 'bg-emerald-100',
    badgeText: 'text-emerald-800',
    borderClass: 'border-emerald-300',
    desc: 'หนังสั้นดราม่า อบอุ่น เรื่องเล่าประจำวัน บันทึกชีวิต คลังตัวละคร ฉากหลัง และ Prompt 9:16 & 16:9'
  },
  {
    id: 'story',
    emoji: '🧸',
    name: 'นิทาน/เพลงเด็ก',
    shortName: 'นิทาน/เพลงเด็ก',
    icon: 'book-open',
    colorHex: '#F59E0B',
    gradient: 'from-amber-500 via-orange-600 to-studio-black',
    badgeBg: 'bg-amber-100',
    badgeText: 'text-amber-900',
    borderClass: 'border-amber-300',
    desc: 'นิทานเล่าเรื่อง เพลงเด็กสนุกสนาน และเพลงกล่อมเด็ก (0–6 ขวบ) พร้อมช่องเนื้อร้องและ Style ดนตรีเด็ก'
  }
];

const CHARACTER_TYPES = ['คน / มนุษย์', 'สัตว์', 'ตัวการ์ตูน'];
const LOCATION_TYPES = ['ในร่ม / ห้อง', 'ธรรมชาติ / กลางแจ้ง', 'เมือง / ร้านค้า', 'แฟนตาซี / 3D'];

// Exact 6-Year Roadmap (พ.ศ. 2570 – 2575) — Plan targets unchanged (33,480,000 THB)
const RETIREMENT_ROADMAP = [
  {
    yearBE: 2570,
    yearAD: 2027,
    age: 31,
    days: 365,
    isLeap: false,
    edition: 'ปีที่ 1 : ก้าวแรกสู่เป้าหมายเกษียณ',
    dailyTarget: 3000,
    monthlyTarget: 90000,
    yearlyTarget: 1080000,
    cumulativeTarget: 1080000,
    pillarTasks: {
      pillar_ebook: 'เขียนต้นฉบับสะสม 1 บท หรือ 300–500 คำ/เช้า',
      pillar_music: 'เขียนเนื้อร้อง เรียบเรียงดนตรี บันทึกเสียงรับค่าลิขสิทธิ์',
      pillar_podcast: 'อัดพอดแคสต์สั้น/ยาว วางสคริปต์และลงช่องสม่ำเสมอ',
      pillar_content: 'โพสต์คอนเทนต์รีวิว/ปักตะกร้า 2–3 คลิป/วัน สร้างกระแสเงินสด',
      pillar_short_film: 'วางพล็อตหนังสั้น & เรื่องเล่าประจำวัน ตัดต่อลงช่อง',
      pillar_story: 'ผลิตนิทานก่อนนอนและเพลงเด็กเสริมพัฒนาการต่อเนื่อง'
    }
  },
  {
    yearBE: 2571,
    yearAD: 2028,
    age: 32,
    days: 366,
    isLeap: true,
    leapNote: 'ปีอธิกสุรทิน (มี 29 ก.พ. 2571)',
    edition: 'ปีที่ 2 : ขยายสเกลรายได้ 2 เท่า',
    dailyTarget: 6000,
    monthlyTarget: 180000,
    yearlyTarget: 2160000,
    cumulativeTarget: 3240000,
    pillarTasks: {
      pillar_ebook: 'เขียนต้นฉบับเพิ่ม + โปรโมตคลังอีบุ๊กวางขายระยะยาว',
      pillar_music: 'แต่งเนื้อร้อง / อัดเสียง / สะสมแค็ตตาล็อกเพลงสตรีมมิ่ง',
      pillar_podcast: 'ขยายซีรีส์พอดแคสต์ประจำสัปดาห์และเปิดรับสปอนเซอร์',
      pillar_content: 'โพสต์คอนเทนต์/ปักตะกร้า 3–5 คลิป/วัน ขยายช่องทาง',
      pillar_short_film: 'ขยายซีรีส์หนังสั้นและเรื่องเล่าประจำวันต่อเนื่อง',
      pillar_story: 'ปล่อยตอนใหม่นิทานและเพลงเด็กสม่ำเสมอทุกสัปดาห์'
    }
  },
  {
    yearBE: 2572,
    yearAD: 2029,
    age: 33,
    days: 365,
    isLeap: false,
    edition: 'ปีที่ 3 : เร่งสปีดสินทรัพย์ดิจิทัล',
    dailyTarget: 12000,
    monthlyTarget: 360000,
    yearlyTarget: 4320000,
    cumulativeTarget: 7560000,
    pillarTasks: {
      pillar_ebook: 'ออกเล่มใหม่ + จัดชุด Bundle อีบุ๊กขายดี',
      pillar_music: 'ปล่อยซิงเกิลใหม่ & บริหารค่าลิขสิทธิ์สตรีมมิ่งและ MV',
      pillar_podcast: 'ต่อยอดพอดแคสต์เป็นคลังเสียงและสมาชิกสนับสนุนช่อง',
      pillar_content: 'โพสต์คอนเทนต์ 5+ คลิป / ไลฟ์สดเพิ่มยอดขาย',
      pillar_short_film: 'สร้างฐานแฟนประจำช่องหนังสั้น & เรื่องเล่าประจำวัน',
      pillar_story: 'สร้างเพลย์ลิสต์นิทาน/เพลงเด็กดึงยอดวิวระยะยาว'
    }
  },
  {
    yearBE: 2573,
    yearAD: 2030,
    age: 34,
    days: 365,
    isLeap: false,
    edition: 'ปีที่ 4 : โค้งสุดท้ายก่อนปีเกษียณ',
    dailyTarget: 24000,
    monthlyTarget: 720000,
    yearlyTarget: 8640000,
    cumulativeTarget: 16200000,
    pillarTasks: {
      pillar_ebook: 'ผลิตเล่มใหม่ / ต่อยอดชุดหนังสือทำเงินอัตโนมัติ',
      pillar_music: 'ขยายคลังเพลง & MV รับค่าลิขสิทธิ์สม่ำเสมอทุกเดือน',
      pillar_podcast: 'บริหารช่องพอดแคสต์เป็นแบรนด์หลักและงานรีวิวเสียง',
      pillar_content: 'ขยายฐานลูกค้าประจำ รีวิวและไลฟ์สร้างยอดขายสูง',
      pillar_short_film: 'ผลิตซีรีส์หนังสั้น & เรื่องเล่าประจำวันคุณภาพสูง',
      pillar_story: 'ขยายจักรวาลตัวละครนิทานและเพลงเด็กประจำช่อง'
    }
  },
  {
    yearBE: 2574,
    yearAD: 2031,
    age: 35,
    days: 365,
    isLeap: false,
    edition: 'ปีที่ 5 : บรรลุเป้าหมายเกษียณ 33,480,000 บาท (7 ธ.ค. 2574)',
    dailyTarget: 48000,
    monthlyTarget: 1440000,
    yearlyTarget: 17280000,
    cumulativeTarget: 33480000,
    pillarTasks: {
      pillar_ebook: 'คลังอีบุ๊กสร้าง Passive Income เต็มรูปแบบ',
      pillar_music: 'คลังเพลงและ MV สร้างค่าลิขสิทธิ์รับอิสรภาพทางการเงิน',
      pillar_podcast: 'คลังพอดแคสต์สร้างรายได้ระยะยาวและฐานผู้ฟังเหนียวแน่น',
      pillar_content: 'ระบบขายสินค้า/คอนเทนต์อัตโนมัติ & ไลฟ์ปิดเส้นชัย',
      pillar_short_film: 'ช่องหนังสั้น & เรื่องเล่าประจำวันเติบโตเต็มสเกล',
      pillar_story: 'สตูดิโอนิทาน/เพลงเด็กสร้างรายได้ระยะยาวต่อเนื่อง'
    }
  },
  {
    yearBE: 2575,
    yearAD: 2032,
    age: 36,
    days: 366,
    isLeap: true,
    leapNote: 'ปีอธิกสุรทิน 366 วัน (มีวันที่ 29 กุมภาพันธ์ พ.ศ. 2575)',
    edition: 'ปีที่ 6 : หลังเกษียณอายุ 35 ปี • บริหารพอร์ต & สร้างงานตามใจรัก (366 วัน)',
    dailyTarget: 0,
    monthlyTarget: 0,
    yearlyTarget: 0,
    cumulativeTarget: 33480000,
    pillarTasks: {
      pillar_ebook: 'เขียนนิยาย/อีบุ๊กสร้างสรรค์ตามแรงบันดาลใจ',
      pillar_music: 'แต่งเพลงในสตูดิโอส่วนตัว 366 วันอย่างอิสระ',
      pillar_podcast: 'เล่าเรื่องแบ่งปันประสบการณ์ชีวิตแบบสบายใจ',
      pillar_content: 'คัดสินค้าและคอนเทนต์ที่ชอบรีวิวแบบไม่กดดัน',
      pillar_short_film: 'ผลิตหนังสั้นและเรื่องเล่าประจำวันตามใจรัก',
      pillar_story: 'สร้างนิทานและเพลงเด็กคุณภาพส่งต่อความสุข'
    }
  }
];

const FOUR_PILLARS = [
  { id: 'pillar_ebook', emoji: '📚', label: '📚 1. งานเขียน & อีบุ๊ก', short: 'งานเขียน & อีบุ๊ก', color: '#6366F1' },
  { id: 'pillar_music', emoji: '🎵', label: '🎵 2. เสียงเพลง & ดนตรี', short: 'เสียงเพลง & ดนตรี', color: '#8B5CF6' },
  { id: 'pillar_podcast', emoji: '🎙️', label: '🎙️ 3. พอดแคสต์', short: 'พอดแคสต์', color: '#06B6D4' },
  { id: 'pillar_content', emoji: '💄', label: '💄 4. คอนเทนต์', short: 'คอนเทนต์', color: '#EC4899' },
  { id: 'pillar_short_film', emoji: '🎬', label: '🎬 5. หนังสั้น & เรื่องเล่าประจำวัน', short: 'หนังสั้น & เรื่องเล่า', color: '#10B981' },
  { id: 'pillar_story', emoji: '🧸', label: '🧸 6. นิทาน/เพลงเด็ก', short: 'นิทาน/เพลงเด็ก', color: '#F59E0B' }
];

const THAI_MONTH_NAMES = [
  'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
  'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
];

function toIsoDate(yearAD, month1Based, day) {
  const y = String(yearAD).padStart(4, '0');
  const m = String(month1Based).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getTodayIsoInRange() {
  const now = new Date();
  const iso = toIsoDate(now.getFullYear(), now.getMonth() + 1, now.getDate());
  if (iso < '2027-01-01') return '2027-01-01';
  if (iso > '2032-12-31') return '2032-12-31';
  return iso;
}

function getRoadmapForIsoDate(isoDate) {
  const yearAD = Number((isoDate || '2027-01-01').slice(0, 4));
  const yearBE = yearAD + 543;
  return RETIREMENT_ROADMAP.find(r => r.yearBE === yearBE) || RETIREMENT_ROADMAP[0];
}

function formatThaiFullDate(isoDate) {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate || '-';
  const [yStr, mStr, dStr] = isoDate.split('-');
  const yearAD = Number(yStr);
  const monthIdx = Math.max(0, Math.min(11, Number(mStr) - 1));
  const dayNum = Number(dStr);
  const yearBE = yearAD + 543;
  const dt = new Date(Date.UTC(yearAD, monthIdx, dayNum));
  const weekdays = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'];
  const wd = weekdays[dt.getUTCDay()] || '';
  const leapTag = (yearBE === 2575 && mStr === '02' && dayNum === 29) ? ' ★ วันอธิกสุรทิน 29 ก.พ. 2575' : '';
  return `วัน${wd}ที่ ${dayNum} ${THAI_MONTH_NAMES[monthIdx]} พ.ศ. ${yearBE} (ค.ศ. ${yearAD})${leapTag}`;
}

function makeDailyRecord(isoDate, overrides = {}) {
  const yrObj = getRoadmapForIsoDate(isoDate);
  const defaultIncome = {};
  const defaultChecks = {};
  FOUR_PILLARS.forEach(pl => {
    defaultIncome[pl.id] = 0;
    defaultChecks[pl.id] = false;
  });
  return {
    date: isoDate,
    dailyGoal: yrObj.dailyTarget,
    otherIncome: 0,
    expense: 0,
    transferDone: false,
    transferAmount: yrObj.dailyTarget,
    notes: '',
    winNote: '',
    ...(overrides || {}),
    pillarIncome: {
      ...defaultIncome,
      ...(overrides?.pillarIncome || {})
    },
    pillarChecks: {
      ...defaultChecks,
      ...(overrides?.pillarChecks || {})
    }
  };
}

function computeRecordTotals(rec) {
  const pInc = rec?.pillarIncome || {};
  const pillarSum = FOUR_PILLARS.reduce((sum, pl) => sum + Number(pInc[pl.id] || 0), 0)
    + Number(pInc.pillar_basket || 0);
  const otherInc = Number(rec?.otherIncome || 0);
  const totalIncome = pillarSum + otherInc;
  const expense = Number(rec?.expense || 0);
  const netProfit = totalIncome - expense;
  const goal = Number(rec?.dailyGoal ?? 0);
  const actualTransfer = rec?.transferDone
    ? (Number(rec?.transferAmount) > 0 ? Number(rec.transferAmount) : goal)
    : 0;
  const goalMet = goal > 0 ? actualTransfer >= goal : (netProfit > 0 || !!rec?.transferDone);
  return { pillarSum, otherInc, totalIncome, expense, netProfit, goal, actualTransfer, goalMet };
}

// =========================================================================
// 2. INITIAL SAMPLE DATA
// =========================================================================
const DEFAULT_PROJECTS = [
  {
    id: 'proj_sf_1',
    category: 'short_film',
    shortFilmMeta: {
      subType: 'หนังสั้นดราม่า/อบอุ่น',
      mood: 'อบอุ่น คิดถึงบ้าน แสงเย็น 35mm',
      theme: 'ความทรงจำและความรักของครอบครัวที่ไม่เคยหายไป'
    },
    title: 'ร้านชำสุดท้ายปลายซอย',
    episode: 'ตอนที่ 1 : จดหมายที่ไม่ได้ส่ง',
    updatedAt: 'วันนี้',
    characters: [
      {
        id: 'char_sf_1',
        type: 'คน / มนุษย์',
        name: 'นิน (หลานชายเจ้าของร้าน)',
        prompt: '22-year-old Thai young man, gentle expressive eyes, messy dark hair, wearing a faded cream linen overshirt over a white tee, warm nostalgic cinematic portrait lighting'
      },
      {
        id: 'char_sf_2',
        type: 'คน / มนุษย์',
        name: 'คุณปู่สมชาย',
        prompt: '75-year-old kind Thai grandfather, silver hair, round vintage glasses, wearing a traditional dark blue cotton button-up shirt, warm gentle smile'
      }
    ],
    locations: [
      {
        id: 'loc_sf_1',
        type: 'เมือง / ร้านค้า',
        name: 'ร้านชำไม้เก่าปลายซอยยามเย็น',
        prompt: 'Old nostalgic Thai wooden grocery shop at sunset, shelves filled with vintage glass candy jars, retro tin signs, warm golden hour sunlight filtering through wooden slats, 35mm film grain'
      }
    ],
    analytics: {
      youtubeUrl: 'https://youtube.com/watch?v=shortfilm_ep1',
      facebookUrl: 'https://facebook.com/reel/shortfilm_ep1',
      tiktokUrl: 'https://tiktok.com/@studio/video/shortfilm_ep1',
      viewsToday: 15400,
      viewsMonth: 192000,
      prevMonthViews: 138000,
      viewsYear: 445000,
      ytViews: 165000,
      fbViews: 110000,
      ttViews: 170000
    },
    scenes: [
      {
        id: 'sc_sf_1',
        title: 'ฉากที่ 1 : นินยืนมองร้านชำยามเย็น',
        characterIds: ['char_sf_1'],
        locationId: 'loc_sf_1',
        prompt916: 'Vertical 9:16 medium shot, standing quietly behind the wooden counter, holding a warm cup of tea, emotional reflective expression --ar 9:16',
        prompt169: 'Widescreen 16:9 wide establishing shot, standing quietly behind the wooden counter, emotional reflective expression, cinematic depth of field --ar 16:9',
        dialogue: '(เสียงบรรยาย) บางความทรงจำไม่ได้หายไปไหน... แค่ซ่อนอยู่ในกล่องเหล็กใบเก่าหลังร้านชำที่ไม่มีใครแวะเวียนมาอีกแล้ว',
        isOpen: true
      },
      {
        id: 'sc_sf_2',
        title: 'ฉากที่ 2 : เปิดกล่องขนมปังสังกะสีเจอจดหมาย',
        characterIds: ['char_sf_1', 'char_sf_2'],
        locationId: 'loc_sf_1',
        prompt916: 'Vertical 9:16 close-up over-the-shoulder shot opening a vintage tin biscuit box, finding a faded yellow envelope tied with red thread --ar 9:16',
        prompt169: 'Widescreen 16:9 close-up over-the-shoulder shot opening a vintage tin biscuit box, finding a faded yellow envelope tied with red thread --ar 16:9',
        dialogue: 'นิน (พึมพำเบาๆ): นี่มันลายมือของคุณปู่... ทำไมถึงจ่าหน้าซองถึงบ้านฝั่งตรงข้ามเมื่อ 30 ปีก่อนล่ะ?',
        isOpen: true
      }
    ]
  },
  {
    id: 'proj_sf_2',
    category: 'short_film',
    shortFilmMeta: {
      subType: 'เรื่องเล่าประจำวัน',
      mood: 'เรียบง่าย ผ่อนคลาย เหมือนเพื่อนมานั่งเล่าให้ฟัง',
      theme: 'ความสุขเล็กๆ ที่ซ่อนอยู่ในเช้าวันธรรมดา'
    },
    title: 'เช้าวันฝนพรำกับกาแฟแก้วเดิม',
    episode: 'เรื่องเล่าประจำวัน EP.12 : วันที่ช้าลงอีกนิด',
    updatedAt: 'วันนี้',
    characters: [
      {
        id: 'char_sf_2_1',
        type: 'คน / มนุษย์',
        name: 'ผู้เล่าเรื่อง (มุมมองบุคคลที่ 1)',
        prompt: '28-year-old Thai storyteller in a cozy cream knit sweater, calm gentle smile, natural morning window light, slice-of-life film aesthetic'
      }
    ],
    locations: [
      {
        id: 'loc_sf_2_1',
        type: 'ในร่ม / ห้อง',
        name: 'มุมโต๊ะไม้ริมหน้าต่างเช้าฝนตก',
        prompt: 'Cozy wooden desk beside a rain-streaked window in the morning, steaming ceramic mug of drip coffee, open journal notebook, soft overcast daylight, calm cinematic tones'
      }
    ],
    analytics: {
      youtubeUrl: 'https://youtube.com/shorts/daily_story_12',
      facebookUrl: 'https://facebook.com/reel/daily_story_12',
      tiktokUrl: 'https://tiktok.com/@studio/video/daily_story_12',
      viewsToday: 9200,
      viewsMonth: 118000,
      prevMonthViews: 84000,
      viewsYear: 264000,
      ytViews: 78000,
      fbViews: 64000,
      ttViews: 122000
    },
    scenes: [
      {
        id: 'sc_sf_2_1',
        title: 'ฉากที่ 1 : รินกาแฟร้อนท่ามกลางเสียงฝน',
        characterIds: ['char_sf_2_1'],
        locationId: 'loc_sf_2_1',
        prompt916: 'Vertical 9:16 close-up hands pouring hot black coffee into a handmade ceramic mug, soft steam rising against rainy window --ar 9:16',
        prompt169: 'Widescreen 16:9 atmospheric medium shot pouring hot coffee beside a rainy window, calm morning vibe, shallow depth of field --ar 16:9',
        dialogue: 'วันนี้ตื่นมาพร้อมเสียงฝนตกเบาๆ นอกหน้าต่าง... เลยบอกตัวเองว่าไม่ต้องรีบก็ได้ แค่ชงกาแฟร้อนๆ แล้วให้เวลาตัวเองหายใจลึกๆ สักห้านาทีก็พอแล้ว',
        isOpen: true
      }
    ]
  },
  {
    id: 'proj_st_1',
    category: 'story',
    storyMeta: {
      subType: 'เพลงกล่อมเด็ก',
      ageMood: '0-2 ขวบ • โทนนุ่มนวล อบอุ่น กล่อมนอน',
      moral: 'ช่วยให้เด็กผ่อนคลาย รู้สึกอบอุ่นปลอดภัย และหลับฝันดี',
      musicStylePrompt: 'Soft Thai baby lullaby, 64 BPM, gentle celesta music box, warm harp arpeggios, soothing female whisper-soft vocals, peaceful bedtime atmosphere'
    },
    title: 'กล่อมเจ้ากระต่ายน้อยใต้แสงจันทร์สีน้ำผึ้ง',
    episode: 'เพลงกล่อมเด็ก & นิทานก่อนนอน (1 ฉาก)',
    updatedAt: 'วันนี้',
    characters: [
      {
        id: 'char_st_1',
        type: 'สัตว์',
        name: 'น้องปุยฝ้าย (กระต่ายน้อย)',
        prompt: 'Cute fluffy cream-white baby bunny character, big gentle sleepy eyes, wearing a soft pastel lavender knitted scarf, children storybook watercolor and gouache style'
      },
      {
        id: 'char_st_2',
        type: 'สัตว์',
        name: 'คุณนกฮูกแสงดาว',
        prompt: 'Chubby friendly pastel blue baby owl perched on a branch, wearing a tiny golden star nightcap, soft watercolor children book illustration'
      }
    ],
    locations: [
      {
        id: 'loc_st_1',
        type: 'ธรรมชาติ / กลางแจ้ง',
        name: 'เนินเขาใต้ดวงจันทร์สีน้ำผึ้ง',
        prompt: 'Soft pastel children storybook background, mossy meadow hill under a giant glowing honey-yellow crescent moon, gentle floating fireflies, dreamy starry night sky, watercolor texture'
      }
    ],
    analytics: {
      youtubeUrl: 'https://youtube.com/watch?v=lullaby_honey_moon',
      facebookUrl: 'https://facebook.com/reel/lullaby_honey_moon',
      tiktokUrl: 'https://tiktok.com/@studio/video/lullaby_honey_moon',
      viewsToday: 34500,
      viewsMonth: 412000,
      prevMonthViews: 258000,
      viewsYear: 945000,
      ytViews: 620000,
      fbViews: 145000,
      ttViews: 180000
    },
    scenes: [
      {
        id: 'sc_st_1',
        title: 'ฉากที่ 1 : มองดวงจันทร์สีน้ำผึ้งบนเนินเขา',
        characterIds: ['char_st_1', 'char_st_2'],
        locationId: 'loc_st_1',
        prompt916: 'Vertical 9:16 gentle children book illustration, sitting together peacefully looking up at the glowing moon, yawning softly --ar 9:16',
        prompt169: 'Widescreen 16:9 gentle children book illustration, sitting together peacefully looking up at the glowing moon, yawning softly --ar 16:9',
        dialogue: '(เสียงเล่าเบาๆ ช้าๆ) หลับตาลงนะเจ้าตัวน้อย... ดวงจันทร์ลอยมาส่งยิ้มให้บนฟ้า ลมพัดเอื่อยๆ กล่อมให้ฝันดี',
        songLyrics: '♪ หลับตาลงนะคนดี คืนนี้มีดาวเป็นเพื่อนเล่น\nสายลมพัดเย็นๆ กล่อมเจ้าหลับฝันดีตลอดคืน ♪',
        isOpen: true
      }
    ]
  },
  {
    id: 'proj_st_2',
    category: 'story',
    storyMeta: {
      subType: 'เพลงเด็กสนุกสนาน',
      ageMood: '2-5 ขวบ • สดใส ร่าเริง จังหวะขยับตัวได้',
      moral: 'ฝึกรักการแปรงฟันและดูแลความสะอาดทุกเช้า-ก่อนนอน',
      musicStylePrompt: 'Cheerful Thai kids song, 112 BPM, bouncy xylophone, ukulele, playful handclaps, bright friendly children choir vocals, happy cartoon vibe'
    },
    title: 'เพลงแปรงฟันสนุกกับน้องหมีพุดดิ้ง',
    episode: 'เพลงเด็กเสริมพัฒนาการ EP.04',
    updatedAt: 'วันนี้',
    characters: [
      {
        id: 'char_st_2_1',
        type: 'ตัวการ์ตูน',
        name: 'น้องหมีพุดดิ้ง',
        prompt: 'Cute 3D Pixar-style chubby caramel baby bear wearing yellow striped pajamas, holding a sparkly blue toothbrush, big joyful smile, bright colorful lighting'
      }
    ],
    locations: [
      {
        id: 'loc_st_2_1',
        type: 'ในร่ม / ห้อง',
        name: 'ห้องน้ำสีพาสเทลฟองสบู่ลอยฟุ้ง',
        prompt: 'Cheerful pastel mint and butter-yellow kids bathroom, floating iridescent soap bubbles, cute rubber ducky on sink, bright sunny cartoon 3D render'
      }
    ],
    analytics: {
      youtubeUrl: 'https://youtube.com/watch?v=kids_brush_teeth',
      facebookUrl: 'https://facebook.com/reel/kids_brush_teeth',
      tiktokUrl: 'https://tiktok.com/@studio/video/kids_brush_teeth',
      viewsToday: 26800,
      viewsMonth: 325000,
      prevMonthViews: 240000,
      viewsYear: 710000,
      ytViews: 480000,
      fbViews: 95000,
      ttViews: 135000
    },
    scenes: [
      {
        id: 'sc_st_2_1',
        title: 'ฉากที่ 1 : แปรงขึ้น แปรงลง ฟองฟู่สะอาดใส',
        characterIds: ['char_st_2_1'],
        locationId: 'loc_st_2_1',
        prompt916: 'Vertical 9:16 playful 3D cartoon shot, brushing teeth happily with shiny white bubbles, dancing rhythmically --ar 9:16',
        prompt169: 'Widescreen 16:9 playful 3D cartoon shot, brushing teeth happily in front of mirror with floating sparkling bubbles --ar 16:9',
        dialogue: 'น้องหมีพุดดิ้ง: ตื่นเช้าแล้ว มาแปรงฟันให้สะอาดวิ้งๆ ไปด้วยกันนะเด็กๆ!',
        songLyrics: '♪ แปรงขึ้น แปรงลง ซ้ายขวาให้สะอาด\nฟองฟู่ๆ สนุกจังเลย ฟันขาววิ้งยิ้มแฉ่งทุกวัน ♪',
        isOpen: true
      }
    ]
  },
  {
    id: 'proj_eb_1',
    category: 'ebook',
    ebookMeta: {
      subType: 'อีบุ๊กความรู้/แพลนเนอร์',
      audience: 'วัยทำงาน & ครีเอเตอร์มือใหม่ • อ่านง่าย ลงมือทำได้จริง',
      platform: 'MEB, Gumroad, ขายไฟล์ PDF ตรง'
    },
    title: 'คู่มือวางแผนชีวิต & การเงินฉบับครีเอเตอร์',
    episode: 'เล่มที่ 1 : จาก 0 สู่ระบบสร้างรายได้ 4 เสาหลัก',
    updatedAt: 'วันนี้',
    characters: [
      {
        id: 'char_eb_1',
        type: 'ตัวการ์ตูน',
        name: 'มาสคอตนักวางแผน (น้อนสมุด)',
        prompt: 'Minimal cute 3D editorial illustration of a friendly notebook character with tiny round glasses and a fountain pen, soft lavender and warm cream palette'
      }
    ],
    locations: [
      {
        id: 'loc_eb_1',
        type: 'ในร่ม / ห้อง',
        name: 'โต๊ะทำงานมินิมอลแสงเช้าสำหรับภาพปก',
        prompt: 'Clean aesthetic minimalist flat-lay desk with an open linen planner, pastel purple highlighter, ceramic latte cup, warm morning sunlight shadows, editorial book cover photography'
      }
    ],
    analytics: {
      youtubeUrl: 'https://youtube.com/watch?v=ebook_creator_plan',
      facebookUrl: 'https://facebook.com/post/ebook_creator_plan',
      tiktokUrl: 'https://tiktok.com/@studio/video/ebook_creator_plan',
      viewsToday: 11200,
      viewsMonth: 156000,
      prevMonthViews: 118000,
      viewsYear: 380000,
      ytViews: 110000,
      fbViews: 120000,
      ttViews: 150000
    },
    scenes: [
      {
        id: 'sc_eb_1',
        title: 'บทที่ 1 : เริ่มต้นวางเป้าหมายการเงินแบบไม่กดดัน',
        characterIds: ['char_eb_1'],
        locationId: 'loc_eb_1',
        prompt916: 'Vertical 9:16 aesthetic book cover mockup, clean typography space at top, warm cream and soft purple theme --ar 9:16',
        prompt169: 'Widescreen 16:9 editorial chapter banner illustration, open planner with neat handwritten milestones, calm productive morning light --ar 16:9',
        dialogue: 'การวางแผนชีวิตที่ดีไม่ใช่การบังคับตัวเองให้ทำทุกอย่างสมบูรณ์แบบตั้งแต่วันแรก แต่คือการออกแบบระบบเล็กๆ ที่เราทำซ้ำได้ทุกวันโดยไม่หมดไฟ',
        isOpen: true
      }
    ]
  },
  {
    id: 'proj_af_1',
    category: 'content',
    title: 'รูทีนผิวใส & เครื่องปั่นสมูทตี้พกพา 450ml',
    episode: 'คอนเทนต์เปิดฮุกแก้ปัญหาตอนเช้า (15 วินาที)',
    updatedAt: 'วันนี้',
    characters: [
      {
        id: 'char_af_1',
        type: 'คน / มนุษย์',
        name: 'ครีเอเตอร์สาวสายสุขภาพ',
        prompt: '26-year-old cheerful Thai lifestyle creator, bright natural makeup, ponytail, wearing a clean cream ribbed knit top, friendly energetic expression'
      }
    ],
    locations: [
      {
        id: 'loc_af_1',
        type: 'ในร่ม / ห้อง',
        name: 'เคาน์เตอร์ครัวมินิมอลแสงเช้า',
        prompt: 'Bright minimalist morning kitchen counter, natural sunlight streaming through sheer curtains, bowls of fresh strawberries and bananas, clean white marble surface'
      }
    ],
    analytics: {
      youtubeUrl: 'https://youtube.com/shorts/blender_af_01',
      facebookUrl: 'https://facebook.com/reel/blender_af_01',
      tiktokUrl: 'https://tiktok.com/@studio/video/blender_af_01',
      viewsToday: 7900,
      viewsMonth: 104000,
      prevMonthViews: 126000,
      viewsYear: 210000,
      ytViews: 24000,
      fbViews: 38000,
      ttViews: 148000
    },
    scenes: [
      {
        id: 'sc_af_1',
        title: 'ฉากที่ 1 : ฮุกเปิดคลิปปั่นผลไม้สด 10 วินาที',
        characterIds: ['char_af_1'],
        locationId: 'loc_af_1',
        prompt916: 'Vertical 9:16 commercial product shot, pressing power button on a sleek pastel purple portable blender filled with strawberries and ice, crisp refreshing splash --ar 9:16',
        prompt169: 'Widescreen 16:9 commercial product shot, pressing power button on a sleek pastel purple portable blender filled with strawberries and ice, crisp refreshing splash --ar 16:9',
        dialogue: 'ตื่นสายแต่อยากดื่มสมูทตี้สดทุกเช้า? แค่ใส่ผลไม้กับน้ำแข็ง กดปุ่มเดียวปั่นเนียนละเอียดใน 10 วินาที พกไปทำงานได้สบาย!',
        extraNote: 'จุดขาย: ใบมีด 6 แฉก ชาร์จ Type-C • ปักตะกร้าสีม่วง/ขาว',
        isOpen: true
      }
    ]
  },
  {
    id: 'proj_pd_1',
    category: 'podcast',
    title: 'คืนวันอาทิตย์กับใจที่พักผ่อน',
    episode: 'EP.14 : เลิกเปรียบเทียบตัวเองกับจังหวะชีวิตคนอื่น',
    updatedAt: 'เมื่อวาน',
    characters: [
      {
        id: 'char_pd_1',
        type: 'คน / มนุษย์',
        name: 'โฮสต์พอดแคสต์เสียงอุ่น',
        prompt: 'Calm 30-year-old Thai podcast host wearing studio headphones and a cozy dark charcoal cardigan, speaking gently into a condenser microphone'
      }
    ],
    locations: [
      {
        id: 'loc_pd_1',
        type: 'ในร่ม / ห้อง',
        name: 'มุมสตูดิโอพอดแคสต์คืนฝนพรำ',
        prompt: 'Cozy lo-fi podcast studio desk at night, warm amber table lamp, steaming ceramic mug of herbal tea, soft rain droplets on window glass, deep purple and warm cream aesthetic'
      }
    ],
    analytics: {
      youtubeUrl: 'https://youtube.com/watch?v=sunday_podcast_14',
      facebookUrl: 'https://facebook.com/reel/sunday_podcast_14',
      tiktokUrl: 'https://tiktok.com/@studio/video/sunday_podcast_14',
      viewsToday: 6800,
      viewsMonth: 82000,
      prevMonthViews: 65000,
      viewsYear: 205000,
      ytViews: 122000,
      fbViews: 33000,
      ttViews: 50000
    },
    scenes: [
      {
        id: 'sc_pd_1',
        title: 'ช่วงที่ 1 : เปิดบทสนทนาฮีลใจยามค่ำคืน',
        characterIds: ['char_pd_1'],
        locationId: 'loc_pd_1',
        prompt916: 'Vertical 9:16 intimate portrait shot leaning slightly toward microphone, warm amber rim lighting, peaceful reassuring expression --ar 9:16',
        prompt169: 'Widescreen 16:9 medium shot leaning slightly toward microphone, warm amber rim lighting, peaceful reassuring expression --ar 16:9',
        dialogue: 'สวัสดีครับ คืนนี้ลองวางความคาดหวังลงสักพัก แล้วฟังเสียงหัวใจตัวเองดูบ้างว่าเหนื่อยเกินไปหรือเปล่า',
        isOpen: true
      }
    ]
  },
  {
    id: 'proj_mv_1',
    category: 'music_mv',
    title: 'ดาวดวงเดิมในคืนฝนพรำ',
    episode: 'ซิงเกิลแนว T-Pop / Dreamy Lo-fi R&B',
    updatedAt: 'วันนี้',
    characters: [
      {
        id: 'char_mv_1',
        type: 'คน / มนุษย์',
        name: 'นักร้องนำ (โซล)',
        prompt: '24-year-old Thai indie pop singer, stylish tousled dark hair, wearing an oversized lavender-grey knit sweater and silver headphones around neck, emotional cinematic lighting'
      }
    ],
    locations: [
      {
        id: 'loc_mv_1',
        type: 'ในร่ม / ห้อง',
        name: 'ห้องนั่งเล่นริมกระจกคืนฝนตก',
        prompt: 'Moody aesthetic apartment room beside a floor-to-ceiling rain-streaked glass window at night, soft purple and amber city bokeh lights outside, warm fairy lights'
      }
    ],
    analytics: {
      youtubeUrl: 'https://youtube.com/watch?v=mv_rain_star_01',
      facebookUrl: 'https://facebook.com/reel/mv_rain_star_01',
      tiktokUrl: 'https://tiktok.com/@studio/video/mv_rain_star_01',
      viewsToday: 20400,
      viewsMonth: 249000,
      prevMonthViews: 172000,
      viewsYear: 488000,
      ytViews: 258000,
      fbViews: 80000,
      ttViews: 150000
    },
    musicStudio: {
      stylePrompt: 'Thai T-Pop dreamy Lo-fi R&B ballad, 82 BPM, warm Rhodes electric piano, gentle acoustic guitar, soft rain ambience, emotional duet vocals, nostalgic purple twilight mood',
      lyrics: `[Intro]\n(เสียงฝนพรำคลอเปียโนไฟฟ้าอบอุ่น)\n\n[Verse 1]\nมองออกไปนอกหน้าต่างบานเดิม\nหยดน้ำฝนยังเติมเต็มความเงียบเหงา\n\n[Chorus]\nต่อให้ฟ้าจะมืดมนสักเท่าไร\nยังมีดาวดวงเดิมส่องในหัวใจ\nไม่ว่าเธอจะอยู่ไกลแสนไกล\nเพลงนี้จะคอยกอดเธอไว้... ในคืนฝนพรำ\n\n[Bridge]\nผ่านคืนนี้ไปพร้อมกันนะ\n\n[Outro]\n(เสียงกีตาร์โปร่งค่อยๆ จางลง)`
    },
    scenes: [
      {
        id: 'sc_mv_1',
        title: 'ฉาก MV ที่ 1 : อินโทรริมหน้าต่างยามค่ำคืน',
        characterIds: ['char_mv_1'],
        locationId: 'loc_mv_1',
        lyricCue: '[Intro - Verse 1] มองออกไปนอกหน้าต่างบานเดิม หยดน้ำฝนยังเติมเต็มความเงียบเหงา...',
        prompt916: 'Vertical 9:16 cinematic music video shot, resting chin on hand looking out the rainy window, singing softly, moody film look --ar 9:16',
        prompt169: 'Widescreen 16:9 cinematic music video shot, resting chin on hand looking out the rainy window, singing softly, anamorphic lens flare --ar 16:9',
        isOpen: true
      }
    ]
  }
];

const DEFAULT_RETIREMENT_STATE = {
  selectedYearBE: 2570,
  selectedDate: '2027-01-03',
  periodMode: 'daily', // 'daily' | 'monthly' | 'yearly'
  selectedMonthKey: '2027-01',
  goalAmount: 33480000,
  savedSoFar: 425000,
  dailyRecords: {
    '2027-01-01': makeDailyRecord('2027-01-01', {
      dailyGoal: 3000,
      pillarIncome: { pillar_ebook: 950, pillar_music: 450, pillar_podcast: 300, pillar_content: 1800, pillar_short_film: 550, pillar_story: 450 },
      otherIncome: 0,
      expense: 600,
      transferDone: true,
      transferAmount: 3000,
      pillarChecks: { pillar_ebook: true, pillar_music: false, pillar_podcast: true, pillar_content: true, pillar_short_film: true, pillar_story: true },
      notes: 'ประเดิมวันแรกของปี พ.ศ. 2570 วางโครงเรื่องหนังสั้นร้านชำ เรื่องเล่าประจำวัน และอัดเสียงเพลงกล่อมเด็ก',
      winNote: 'โอนเงินเก็บเกษียณ 3,000 บาทสำเร็จตั้งแต่วันแรก!'
    }),
    '2027-01-02': makeDailyRecord('2027-01-02', {
      dailyGoal: 3000,
      pillarIncome: { pillar_ebook: 1200, pillar_music: 600, pillar_podcast: 400, pillar_content: 2250, pillar_short_film: 600, pillar_story: 550 },
      otherIncome: 200,
      expense: 750,
      transferDone: true,
      transferAmount: 3000,
      pillarChecks: { pillar_ebook: true, pillar_music: true, pillar_podcast: true, pillar_content: true, pillar_short_film: true, pillar_story: true },
      notes: 'ลงคอนเทนต์ 3 คลิป เขียนอีบุ๊กได้ 450 คำ อัดพอดแคสต์ และทำ Prompt 9:16 + 16:9 ครบทุกฉาก',
      winNote: 'ยอดขายอีบุ๊กและคอนเทนต์โตต่อเนื่องทั้ง 6 หมวด'
    }),
    '2027-01-03': makeDailyRecord('2027-01-03', {
      dailyGoal: 3000,
      pillarIncome: { pillar_ebook: 1450, pillar_music: 620, pillar_podcast: 380, pillar_content: 1770, pillar_short_film: 520, pillar_story: 460 },
      otherIncome: 0,
      expense: 450,
      transferDone: true,
      transferAmount: 3000,
      pillarChecks: { pillar_ebook: true, pillar_music: false, pillar_podcast: true, pillar_content: true, pillar_short_film: true, pillar_story: false },
      notes: 'อัปเดตคลังตัวละครและฉากหลังหลัก ตรวจสอบยอดวิวและเตรียมส่งออกรายงาน PDF',
      winNote: 'คุมต้นทุนค่าเครดิต AI ได้ดีมาก กำไรสุทธิเกินเป้า'
    })
  },
  ledger: [
    {
      id: 'tx_1',
      date: '2027-01-03',
      type: 'income',
      pillar: 'pillar_content',
      title: 'รายได้คอนเทนต์ & คอมมิชชันรีวิว (3 คลิป)',
      amount: 1770
    },
    {
      id: 'tx_2',
      date: '2027-01-03',
      type: 'income',
      pillar: 'pillar_ebook',
      title: 'ยอดขายงานเขียน & อีบุ๊กแพลนเนอร์',
      amount: 1450
    },
    {
      id: 'tx_3',
      date: '2027-01-03',
      type: 'income',
      pillar: 'pillar_short_film',
      title: 'รายได้ช่องหนังสั้น & เรื่องเล่าประจำวัน',
      amount: 520
    },
    {
      id: 'tx_4',
      date: '2027-01-03',
      type: 'income',
      pillar: 'pillar_music',
      title: 'ค่าลิขสิทธิ์เสียงเพลง & ดนตรีสตรีมมิ่ง',
      amount: 620
    },
    {
      id: 'tx_5',
      date: '2027-01-03',
      type: 'income',
      pillar: 'pillar_story',
      title: 'รายได้ช่องนิทาน/เพลงเด็ก',
      amount: 460
    },
    {
      id: 'tx_6',
      date: '2027-01-03',
      type: 'income',
      pillar: 'pillar_podcast',
      title: 'รายได้ช่องพอดแคสต์',
      amount: 380
    },
    {
      id: 'tx_7',
      date: '2027-01-03',
      type: 'expense',
      pillar: 'expense_op',
      title: 'ค่าเครดิต AI สร้างภาพ/วิดีโอ & อุปกรณ์',
      amount: 450
    }
  ]
};

// =========================================================================
// 3. STATE & STORAGE MANAGEMENT
// =========================================================================
const STORAGE_KEY_PROJECTS = 'creator_studio_hub_projects_v9';
const STORAGE_KEY_RETIREMENT = 'creator_studio_hub_retirement_v9';
const STORAGE_KEY_ANALYTICS_HISTORY = 'creator_studio_dq_analytics_history_v1';

function getAnalyticsHistoryStorageKey() {
  if (typeof currentSession !== 'undefined' && currentSession && currentSession.role === 'member' && currentSession.userId) {
    return `${STORAGE_KEY_ANALYTICS_HISTORY}_member_${currentSession.userId}`;
  }
  return STORAGE_KEY_ANALYTICS_HISTORY;
}

function getTodayIsoAnyYear() {
  const now = new Date();
  const iso = toIsoDate(now.getFullYear(), now.getMonth() + 1, now.getDate());
  return iso < '2026-01-01' ? '2026-01-01' : iso;
}

let analyticsHistory = {
  periodMode: 'daily', // 'daily' | 'monthly' | 'yearly'
  selectedDate: '2026-12-11',
  selectedMonthKey: '2026-12',
  selectedYearBE: 2569,
  dailySnapshots: {}
};

function loadAnalyticsHistory() {
  const todayIso = getTodayIsoAnyYear();
  try {
    const raw = localStorage.getItem(getAnalyticsHistoryStorageKey());
    if (raw) {
      const parsed = JSON.parse(raw);
      analyticsHistory = {
        periodMode: parsed.periodMode || 'daily',
        selectedDate: (parsed.selectedDate && parsed.selectedDate >= '2026-01-01') ? parsed.selectedDate : todayIso,
        selectedMonthKey: parsed.selectedMonthKey || todayIso.slice(0, 7),
        selectedYearBE: Number(parsed.selectedYearBE || (Number(todayIso.slice(0, 4)) + 543)),
        dailySnapshots: parsed.dailySnapshots || {}
      };
    } else {
      analyticsHistory = {
        periodMode: 'daily',
        selectedDate: todayIso,
        selectedMonthKey: todayIso.slice(0, 7),
        selectedYearBE: Number(todayIso.slice(0, 4)) + 543,
        dailySnapshots: {}
      };
      snapshotCurrentAnalyticsToDate(todayIso, true);
    }
  } catch (e) {
    analyticsHistory = {
      periodMode: 'daily',
      selectedDate: todayIso,
      selectedMonthKey: todayIso.slice(0, 7),
      selectedYearBE: Number(todayIso.slice(0, 4)) + 543,
      dailySnapshots: {}
    };
  }
}

function saveAnalyticsHistory() {
  try {
    localStorage.setItem(getAnalyticsHistoryStorageKey(), JSON.stringify(analyticsHistory));
  } catch (e) {}
}

function snapshotCurrentAnalyticsToDate(isoDate, silent = false) {
  const clean = (isoDate && isoDate >= '2026-01-01') ? isoDate : getTodayIsoAnyYear();
  const byProject = {};
  (projects || []).forEach(p => {
    const an = p.analytics || {};
    byProject[p.id] = {
      title: p.title,
      category: p.category,
      viewsToday: Number(an.viewsToday || 0),
      viewsMonth: Number(an.viewsMonth || 0),
      viewsYear: Number(an.viewsYear || 0),
      ytViews: Number(an.ytViews || 0),
      ttViews: Number(an.ttViews || 0),
      fbViews: Number(an.fbViews || 0)
    };
  });
  analyticsHistory.dailySnapshots[clean] = {
    date: clean,
    byProject,
    savedAt: new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })
  };
  saveAnalyticsHistory();
  if (!silent) {
    renderEconomicAnalyticsView();
    refreshLucideIcons();
    showToast(`💾 บันทึกสถิติวันที่ ${formatThaiFullDate(clean)} ลงคลังประวัติถาวรแล้ว!`);
  }
}

function setAnalyticsPeriodMode(mode) {
  analyticsHistory.periodMode = mode;
  saveAnalyticsHistory();
  renderEconomicAnalyticsView();
  refreshLucideIcons();
}

function handlePickAnalyticsDate(isoDate) {
  if (!isoDate || isoDate < '2026-01-01') return;
  analyticsHistory.selectedDate = isoDate;
  analyticsHistory.selectedMonthKey = isoDate.slice(0, 7);
  analyticsHistory.selectedYearBE = Number(isoDate.slice(0, 4)) + 543;
  saveAnalyticsHistory();
  renderEconomicAnalyticsView();
  refreshLucideIcons();
}

function stepAnalyticsDate(delta) {
  const cur = analyticsHistory.selectedDate || getTodayIsoAnyYear();
  const [y, m, d] = cur.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + delta));
  let nextIso = toIsoDate(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
  if (nextIso < '2026-01-01') nextIso = '2026-01-01';
  handlePickAnalyticsDate(nextIso);
}

function jumpAnalyticsToToday() {
  handlePickAnalyticsDate(getTodayIsoAnyYear());
}

function handlePickAnalyticsMonth(monthKey) {
  if (!monthKey || monthKey < '2026-01') return;
  analyticsHistory.selectedMonthKey = monthKey;
  analyticsHistory.selectedYearBE = Number(monthKey.slice(0, 4)) + 543;
  saveAnalyticsHistory();
  renderEconomicAnalyticsView();
  refreshLucideIcons();
}

function handlePickAnalyticsYearBE(yearBE) {
  const yBE = Math.max(2569, Number(yearBE || 2569));
  analyticsHistory.selectedYearBE = yBE;
  const yAD = yBE - 543;
  analyticsHistory.selectedMonthKey = `${yAD}-${(analyticsHistory.selectedMonthKey || '2026-01').slice(5, 7)}`;
  saveAnalyticsHistory();
  renderEconomicAnalyticsView();
  refreshLucideIcons();
}

function getAnalyticsYearsListBE() {
  const currentYearBE = new Date().getFullYear() + 543;
  let maxBE = Math.max(2575, currentYearBE + 5);
  Object.keys(analyticsHistory.dailySnapshots || {}).forEach(d => {
    const yBE = Number(d.slice(0, 4)) + 543;
    if (yBE > maxBE) maxBE = yBE;
  });
  const arr = [];
  for (let y = 2569; y <= maxBE; y++) arr.push(y);
  return arr;
}

function getSnapshotTotalsForFilter(snapshot, catFilter) {
  if (!snapshot?.byProject) return { today: 0, yt: 0, tt: 0, fb: 0, year: 0 };
  let today = 0, yt = 0, tt = 0, fb = 0, year = 0;
  Object.values(snapshot.byProject).forEach(entry => {
    if (catFilter !== 'all' && entry.category !== catFilter) return;
    today += Number(entry.viewsToday || 0);
    yt += Number(entry.ytViews || 0);
    tt += Number(entry.ttViews || 0);
    fb += Number(entry.fbViews || 0);
    year += Number(entry.viewsYear || 0);
  });
  return { today, yt, tt, fb, year };
}

function getProjectsStorageKey() {
  if (typeof currentSession !== 'undefined' && currentSession && currentSession.role === 'member' && currentSession.userId) {
    return `${STORAGE_KEY_PROJECTS}_member_${currentSession.userId}`;
  }
  return STORAGE_KEY_PROJECTS;
}

function getRetirementStorageKey() {
  if (typeof currentSession !== 'undefined' && currentSession && currentSession.role === 'member' && currentSession.userId) {
    return `${STORAGE_KEY_RETIREMENT}_member_${currentSession.userId}`;
  }
  return STORAGE_KEY_RETIREMENT;
}

let projects = [];
let retirementState = {};
let currentTab = 'studio'; // 'studio' | 'analytics' | 'retirement'
let studioSubView = 'overview'; // 'overview' | 'workspace'
let activeCategoryId = 'ebook';
let activeProjectId = null;
let rosterActiveTab = 'both';
let analyticsCategoryFilter = 'all';
let searchQuery = '';
let selectedSceneIds = new Set();
let chartInstances = {};
let pendingConfirmAction = null;

// =========================================================================
// 3B. INDEXEDDB MEDIA STORAGE (FOR COVER IMAGES & AUDIO FILES)
// =========================================================================
const MEDIA_DB_NAME = 'creator_studio_daily_queen_media';
const MEDIA_STORE_NAME = 'files';
const mediaObjectUrls = {};
let mediaDbPromise = null;

function openMediaDB() {
  if (mediaDbPromise) return mediaDbPromise;
  mediaDbPromise = new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error('IndexedDB not supported'));
      return;
    }
    const req = indexedDB.open(MEDIA_DB_NAME, 1);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(MEDIA_STORE_NAME)) {
        db.createObjectStore(MEDIA_STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return mediaDbPromise;
}

async function saveMediaBlob(mediaId, blob) {
  const db = await openMediaDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(MEDIA_STORE_NAME, 'readwrite');
    tx.objectStore(MEDIA_STORE_NAME).put(blob, mediaId);
    tx.oncomplete = () => {
      if (mediaObjectUrls[mediaId]) {
        URL.revokeObjectURL(mediaObjectUrls[mediaId]);
      }
      mediaObjectUrls[mediaId] = URL.createObjectURL(blob);
      resolve(mediaObjectUrls[mediaId]);
    };
    tx.onerror = () => reject(tx.error);
  });
}

async function getMediaBlobUrl(mediaId) {
  if (!mediaId) return '';
  if (mediaObjectUrls[mediaId]) return mediaObjectUrls[mediaId];
  try {
    const db = await openMediaDB();
    const blob = await new Promise((resolve, reject) => {
      const tx = db.transaction(MEDIA_STORE_NAME, 'readonly');
      const req = tx.objectStore(MEDIA_STORE_NAME).get(mediaId);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
    if (!blob) return '';
    mediaObjectUrls[mediaId] = URL.createObjectURL(blob);
    return mediaObjectUrls[mediaId];
  } catch (err) {
    console.warn('Media load warning:', err);
    return '';
  }
}

async function deleteMediaBlob(mediaId) {
  if (!mediaId) return;
  if (mediaObjectUrls[mediaId]) {
    URL.revokeObjectURL(mediaObjectUrls[mediaId]);
    delete mediaObjectUrls[mediaId];
  }
  try {
    const db = await openMediaDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(MEDIA_STORE_NAME, 'readwrite');
      tx.objectStore(MEDIA_STORE_NAME).delete(mediaId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch (err) {
    console.warn('Media delete warning:', err);
  }
}

function formatFileSize(bytes) {
  const b = Number(bytes || 0);
  if (b >= 1024 * 1024) return (b / (1024 * 1024)).toFixed(1) + ' MB';
  if (b >= 1024) return Math.round(b / 1024) + ' KB';
  return b + ' B';
}

function hydrateMediaElements() {
  document.querySelectorAll('[data-media-cover-id]').forEach(async (imgEl) => {
    const id = imgEl.getAttribute('data-media-cover-id');
    const url = await getMediaBlobUrl(id);
    if (url && imgEl.getAttribute('src') !== url) {
      imgEl.src = url;
      imgEl.classList.remove('hidden');
    }
  });
  document.querySelectorAll('[data-media-audio-id]').forEach(async (audioEl) => {
    const id = audioEl.getAttribute('data-media-audio-id');
    const url = await getMediaBlobUrl(id);
    if (url && audioEl.getAttribute('src') !== url) {
      audioEl.src = url;
    }
  });
  document.querySelectorAll('[data-media-video-id]').forEach(async (videoEl) => {
    const id = videoEl.getAttribute('data-media-video-id');
    const url = await getMediaBlobUrl(id);
    if (url && videoEl.getAttribute('src') !== url) {
      videoEl.src = url;
    }
  });
  document.querySelectorAll('[data-media-iframe-id]').forEach(async (iframeEl) => {
    const id = iframeEl.getAttribute('data-media-iframe-id');
    const url = await getMediaBlobUrl(id);
    if (url && iframeEl.getAttribute('src') !== url) {
      iframeEl.src = url;
    }
  });
  document.querySelectorAll('[data-media-open-id]').forEach(async (linkEl) => {
    const id = linkEl.getAttribute('data-media-open-id');
    const url = await getMediaBlobUrl(id);
    if (url) {
      linkEl.href = url;
    }
  });
  document.querySelectorAll('[data-media-download-id]').forEach(async (linkEl) => {
    const id = linkEl.getAttribute('data-media-download-id');
    const url = await getMediaBlobUrl(id);
    if (url) {
      linkEl.href = url;
    }
  });
}

function selectFirstProjectInCategory(catId) {
  const list = getFilteredProjects(catId);
  activeProjectId = list.length > 0 ? list[0].id : null;
  selectedSceneIds.clear();
}

function updateTopTabButtons() {
  const activeCls = 'bg-studio-purple text-white shadow-xs';
  const inactiveCls = 'text-zinc-700 hover:bg-white';
  const tabMap = {
    studio: document.getElementById('tabBtnStudio'),
    image_studio: document.getElementById('tabBtnImageStudio'),
    publish: document.getElementById('tabBtnPublish'),
    analytics: document.getElementById('tabBtnAnalytics'),
    retirement: document.getElementById('tabBtnRetirement')
  };
  Object.entries(tabMap).forEach(([key, btn]) => {
    if (!btn) return;
    btn.className = `px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
      currentTab === key ? activeCls : inactiveCls
    }`;
  });
}

function setMainTab(tabName) {
  currentTab = tabName;
  if (tabName === 'studio' && studioSubView === 'workspace') {
    if (!projects.some(p => p.id === activeProjectId && p.category === activeCategoryId)) {
      selectFirstProjectInCategory(activeCategoryId);
    }
  }
  updateTopTabButtons();
  renderCurrentView();
  refreshLucideIcons();
}

function openCategoryWorkspace(catId) {
  currentTab = 'studio';
  studioSubView = 'workspace';
  activeCategoryId = catId;
  selectFirstProjectInCategory(catId);
  updateTopTabButtons();
  renderCurrentView();
  refreshLucideIcons();
}

function backToStudioOverview() {
  currentTab = 'studio';
  studioSubView = 'overview';
  selectedSceneIds.clear();
  updateTopTabButtons();
  renderCurrentView();
  refreshLucideIcons();
}

function loadDataForCurrentAccount() {
  const projKey = getProjectsStorageKey();
  const retKey = getRetirementStorageKey();

  try {
    const rawProj = localStorage.getItem(projKey);
    if (rawProj) {
      const parsed = JSON.parse(rawProj);
      projects = Array.isArray(parsed) && parsed.length > 0 ? parsed : structuredClone(DEFAULT_PROJECTS);
    } else {
      projects = structuredClone(DEFAULT_PROJECTS);
      saveProjects();
    }
  } catch (err) {
    projects = structuredClone(DEFAULT_PROJECTS);
  }

  try {
    const rawRet = localStorage.getItem(retKey);
    if (rawRet) {
      const parsedRet = JSON.parse(rawRet);
      retirementState = {
        ...structuredClone(DEFAULT_RETIREMENT_STATE),
        ...parsedRet,
        dailyRecords: {
          ...structuredClone(DEFAULT_RETIREMENT_STATE.dailyRecords),
          ...(parsedRet.dailyRecords || {})
        },
        ledger: Array.isArray(parsedRet.ledger) ? parsedRet.ledger : structuredClone(DEFAULT_RETIREMENT_STATE.ledger)
      };
    } else {
      retirementState = structuredClone(DEFAULT_RETIREMENT_STATE);
      saveRetirementState();
    }
  } catch (err) {
    retirementState = structuredClone(DEFAULT_RETIREMENT_STATE);
  }

  if (!retirementState.selectedDate) {
    retirementState.selectedDate = getTodayIsoInRange();
  }
  if (!retirementState.periodMode) {
    retirementState.periodMode = 'daily';
  }
  if (!retirementState.selectedMonthKey) {
    retirementState.selectedMonthKey = retirementState.selectedDate.slice(0, 7);
  }

  // Migrate any legacy pillar_basket entries into pillar_content seamlessly
  Object.values(retirementState.dailyRecords || {}).forEach(rec => {
    if (rec?.pillarIncome && Number(rec.pillarIncome.pillar_basket || 0) > 0 && !rec.pillarIncome.pillar_content) {
      rec.pillarIncome.pillar_content = Number(rec.pillarIncome.pillar_basket);
      delete rec.pillarIncome.pillar_basket;
    }
    if (rec?.pillarChecks && rec.pillarChecks.pillar_basket && !rec.pillarChecks.pillar_content) {
      rec.pillarChecks.pillar_content = true;
      delete rec.pillarChecks.pillar_basket;
    }
  });

  selectedSceneIds.clear();
  if (typeof hasUnsavedEdits !== 'undefined') {
    hasUnsavedEdits = false;
    if (typeof updateGlobalSaveButtonUI === 'function') updateGlobalSaveButtonUI('idle');
  }
  activeCategoryId = 'ebook';
  studioSubView = 'overview';
  if (typeof workspaceSubTab !== 'undefined') workspaceSubTab = 'scenes';
  if (typeof currentSession !== 'undefined' && currentSession?.role === 'member' && currentTab === 'retirement') {
    currentTab = 'studio';
  }
  selectFirstProjectInCategory(activeCategoryId);
  loadAnalyticsHistory();
  populateCategoryDropdown();
  updateTopTabButtons();
  renderCurrentView();
  refreshLucideIcons();
}

function initApp() {
  loadDataForCurrentAccount();

  // Keyboard shortcut: Esc closes modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeNewProjectModal();
      closeNewSceneModal();
      closeConfirmModal();
      closeResetModal();
    }
  });
}

function saveProjects() {
  try {
    localStorage.setItem(getProjectsStorageKey(), JSON.stringify(projects));
  } catch (e) {
    showToast('บันทึกข้อมูลลงเครื่องไม่สำเร็จ');
  }
}

function saveRetirementState() {
  try {
    localStorage.setItem(getRetirementStorageKey(), JSON.stringify(retirementState));
  } catch (e) {
    showToast('บันทึกข้อมูลการเงินไม่สำเร็จ');
  }
}

function refreshLucideIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function getFilteredProjects(catId) {
  const q = (searchQuery || '').trim().toLowerCase();
  return (projects || []).filter(p => {
    if (catId && p.category !== catId) return false;
    if (!q) return true;

    const inTitle = (p.title || '').toLowerCase().includes(q);
    const inEpisode = (p.episode || '').toLowerCase().includes(q);
    const inSkills = (p.skills || '').toLowerCase().includes(q);
    const inEbookMeta = (
      (p.ebookMeta?.subType || '').toLowerCase().includes(q) ||
      (p.ebookMeta?.audience || '').toLowerCase().includes(q) ||
      (p.ebookMeta?.platform || '').toLowerCase().includes(q)
    );
    const inShortFilmMeta = (
      (p.shortFilmMeta?.subType || '').toLowerCase().includes(q) ||
      (p.shortFilmMeta?.mood || '').toLowerCase().includes(q) ||
      (p.shortFilmMeta?.theme || '').toLowerCase().includes(q)
    );
    const inStoryMeta = (
      (p.storyMeta?.subType || '').toLowerCase().includes(q) ||
      (p.storyMeta?.ageMood || '').toLowerCase().includes(q) ||
      (p.storyMeta?.moral || '').toLowerCase().includes(q) ||
      (p.storyMeta?.musicStylePrompt || '').toLowerCase().includes(q)
    );
    const inPublishing = (
      (p.publishing?.caption || '').toLowerCase().includes(q) ||
      (p.publishing?.hashtags || '').toLowerCase().includes(q) ||
      (p.publishing?.coverHeadline || '').toLowerCase().includes(q) ||
      (p.publishing?.coverPrompt || '').toLowerCase().includes(q)
    );
    const inChars = (p.characters || []).some(c =>
      (c.name || '').toLowerCase().includes(q) || (c.prompt || '').toLowerCase().includes(q)
    );
    const inLocs = (p.locations || []).some(l =>
      (l.name || '').toLowerCase().includes(q) || (l.prompt || '').toLowerCase().includes(q)
    );
    const inMusic = (
      (p.musicStudio?.stylePrompt || '').toLowerCase().includes(q) ||
      (p.musicStudio?.lyrics || '').toLowerCase().includes(q)
    );
    const inScenes = (p.scenes || []).some(s =>
      (s.title || '').toLowerCase().includes(q) ||
      (s.prompt916 || '').toLowerCase().includes(q) ||
      (s.prompt169 || '').toLowerCase().includes(q) ||
      (s.dialogue || '').toLowerCase().includes(q) ||
      (s.lyricCue || '').toLowerCase().includes(q) ||
      (s.songLyrics || '').toLowerCase().includes(q) ||
      (s.extraNote || '').toLowerCase().includes(q)
    );
    return inTitle || inEpisode || inSkills || inEbookMeta || inShortFilmMeta || inStoryMeta || inPublishing || inChars || inLocs || inMusic || inScenes;
  });
}

function handleSearch(val) {
  searchQuery = val || '';
  const clearBtn = document.getElementById('clearSearchBtn');
  if (clearBtn) {
    clearBtn.classList.toggle('hidden', !searchQuery.trim());
  }
  if (currentTab === 'studio' && studioSubView === 'workspace') {
    const list = getFilteredProjects(activeCategoryId);
    if (!list.some(p => p.id === activeProjectId)) {
      activeProjectId = list.length > 0 ? list[0].id : null;
    }
  }
  renderCurrentView();
  refreshLucideIcons();
}

function clearSearch() {
  const inp = document.getElementById('globalSearchInput');
  if (inp) inp.value = '';
  handleSearch('');
}

function renderCurrentView() {
  if (currentTab === 'image_studio') {
    if (typeof renderImageStudioView === 'function') renderImageStudioView();
  } else if (currentTab === 'publish') {
    renderPublishHubView();
  } else if (currentTab === 'analytics') {
    renderEconomicAnalyticsView();
  } else if (currentTab === 'retirement') {
    renderRetirementFinanceView();
  } else {
    currentTab = 'studio';
    if (studioSubView === 'workspace') {
      renderStudioWorkspace();
    } else {
      renderStudioOverview();
    }
  }
  updateFloatingBar();
  refreshLucideIcons();
  hydrateMediaElements();
}

function renderLeftCategoriesCard(activeId, isOverview = false) {
  return `
    <div class="bg-white/95 rounded-3xl p-4 border-2 border-purple-200 shadow-xs space-y-2">
      <div class="flex items-center justify-between pb-2 border-b border-cream-200">
        <span class="text-xs font-extrabold text-studio-indigo flex items-center gap-1.5">
          <span>📂</span>
          <span>หมวดหมู่ทั้งหมด (6 ช่อง)</span>
        </span>
        ${!isOverview ? `
          <button
            type="button"
            onclick="backToStudioOverview()"
            class="text-[11px] font-extrabold text-studio-purple hover:underline"
          >หน้าแรก</button>
        ` : ''}
      </div>
      <div class="space-y-1.5">
        ${CATEGORIES.map(c => {
          const count = getFilteredProjects(c.id).length;
          const selected = !isOverview && c.id === activeId;
          return `
            <button
              type="button"
              onclick="${isOverview ? `openCategoryWorkspace('${c.id}')` : `switchWorkspaceCategory('${c.id}')`}"
              class="w-full text-left px-3 py-2.5 rounded-2xl text-xs font-extrabold transition-all flex items-center justify-between gap-2 ${
                selected
                  ? 'bg-gradient-to-r from-[#231D34] via-studio-purple to-purple-600 text-white shadow-sm'
                  : 'bg-cream-50/85 hover:bg-purple-50 text-studio-indigo border border-cream-200 hover:border-purple-300'
              }"
            >
              <span class="flex items-center gap-2 min-w-0">
                <span class="text-base shrink-0">${c.emoji}</span>
                <span class="truncate">${c.name}</span>
              </span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold shrink-0 ${
                selected ? 'bg-amber-300 text-studio-black' : 'bg-white text-studio-purple border border-purple-200'
              }">${count}</span>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

// =========================================================================
// 4. TAB 1A: STUDIO OVERVIEW (6 CHANNELS)
// =========================================================================
function renderStudioOverview() {
  const root = document.getElementById('appRoot');
  const totalProjects = projects.length;
  const totalScenes = projects.reduce((sum, p) => sum + (p.scenes ? p.scenes.length : 0), 0);
  const totalViews = projects.reduce((sum, p) => sum + Number(p.analytics?.viewsYear || 0), 0);

  root.innerHTML = `
    <section class="mb-6 kawaii-hero-banner text-white rounded-3xl p-6 sm:p-7 border-2 border-purple-300/40">
      <!-- Mystic Lavender Watercolor Charms -->
      <span class="pointer-events-none select-none absolute top-3 right-12 text-2xl opacity-85 cute-twinkle">🌙</span>
      <span class="pointer-events-none select-none absolute bottom-3 left-1/3 text-xl opacity-70 cute-float-slow">🦋</span>
      <span class="pointer-events-none select-none absolute top-6 left-1/2 text-lg opacity-70 cute-twinkle text-amber-200">✦</span>
      <span class="pointer-events-none select-none absolute bottom-3 right-8 text-xl opacity-65 cute-float-slow">🔮</span>

      <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div class="flex items-center gap-4">
          <!-- User's Custom Chibi Mascot Illustration Card -->
          <div class="hidden sm:block w-24 h-24 rounded-3xl mascot-frame p-1 shrink-0 cute-float relative">
            <img src="assets/mascot.jpg" alt="DAILY QUEEN Chibi Character" class="w-full h-full object-cover object-top rounded-[20px]" />
            <span class="absolute -top-2 -left-2 text-base drop-shadow">🦋</span>
            <span class="absolute -bottom-1.5 -right-1.5 text-base drop-shadow">🌙</span>
          </div>

          <div>
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-amber-200/40 text-amber-200 text-xs font-bold mb-2">
              <span>🌙</span>
              <span>พื้นที่ทำงานของ: ${typeof currentSession !== 'undefined' && currentSession ? escapeHtml(currentSession.displayName) : 'DAILY QUEEN Studio'}</span>
            </span>
            <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight">
              เลือกช่องที่ต้องการเปิดทำงานได้เลย ✦
            </h2>
            <p class="text-xs sm:text-sm text-purple-100/95 mt-1">
              ครบทั้ง 6 หมวด: <strong>📚 งานเขียน & อีบุ๊ก</strong> • <strong>🎵 เสียงเพลง & ดนตรี</strong> • <strong>🎙️ พอดแคสต์</strong> • <strong>💄 คอนเทนต์</strong> • <strong>🎬 หนังสั้น & เรื่องเล่าประจำวัน</strong> • <strong>🧸 นิทาน/เพลงเด็ก</strong>
            </p>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <div class="grid grid-cols-3 gap-2.5">
            <div class="bg-white/15 backdrop-blur-xs border border-white/25 rounded-2xl px-4 py-3 text-center">
              <p class="text-[11px] text-pink-100">โปรเจกต์</p>
              <p class="text-xl font-extrabold text-amber-200 mt-0.5">${totalProjects}</p>
            </div>
            <div class="bg-white/15 backdrop-blur-xs border border-white/25 rounded-2xl px-4 py-3 text-center">
              <p class="text-[11px] text-pink-100">ฉาก/ตอน</p>
              <p class="text-xl font-extrabold text-emerald-200 mt-0.5">${totalScenes}</p>
            </div>
            <div class="bg-white/15 backdrop-blur-xs border border-white/25 rounded-2xl px-4 py-3 text-center">
              <p class="text-[11px] text-pink-100">วิวสะสมปีนี้</p>
              <p class="text-xl font-extrabold text-white mt-0.5">${formatCompactNumber(totalViews)}</p>
            </div>
          </div>
          <button
            onclick="openNewProjectModal()"
            class="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-2xl bg-amber-300 hover:bg-amber-200 text-studio-black text-xs font-extrabold shadow-md transition-transform hover:scale-105"
          >
            <i data-lucide="folder-plus" class="w-4 h-4"></i>
            <span>+ สร้างเรื่องใหม่ ✨</span>
          </button>
        </div>
      </div>
    </section>

    <!-- Main 2-Column Overview Layout: Left 6-Category Sidebar + Right Dashboard & Cards -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <aside class="lg:col-span-3 space-y-4">
        ${renderLeftCategoriesCard(null, true)}

        <!-- Recent Projects Quick-Jump Card -->
        <div class="bg-white/95 rounded-3xl p-4 border-2 border-purple-200 shadow-xs flex flex-col justify-between gap-3">
          <div>
            <h3 class="font-extrabold text-sm text-studio-indigo flex items-center gap-1.5 mb-2.5">
              <i data-lucide="clock" class="w-4 h-4 text-studio-purple"></i>
              <span>งานล่าสุดของคุณ</span>
            </h3>
            <div class="space-y-2">
              ${projects.slice(0, 4).map(p => {
                const catObj = CATEGORIES.find(c => c.id === p.category) || CATEGORIES[0];
                return `
                  <button
                    type="button"
                    onclick="openProjectInStudioFromPublish('${p.id}', 'scenes')"
                    class="w-full text-left p-2.5 rounded-2xl bg-cream-50 hover:bg-purple-50 border border-cream-200 hover:border-purple-300 transition-all flex items-center gap-2.5"
                  >
                    <span class="w-8 h-8 rounded-xl bg-gradient-to-br ${catObj.gradient} text-white flex items-center justify-center text-sm shrink-0">${catObj.emoji}</span>
                    <div class="min-w-0 flex-1">
                      <p class="text-xs font-extrabold text-studio-indigo truncate">${escapeHtml(p.title)}</p>
                      <p class="text-[10px] text-zinc-500 truncate">${catObj.shortName} • ${(p.scenes || []).length} ฉาก/ตอน</p>
                    </div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
          <button
            type="button"
            onclick="setMainTab('publish')"
            class="w-full py-2 rounded-xl bg-purple-50 hover:bg-purple-100 border border-purple-200 text-xs font-extrabold text-studio-purple"
          >
            🚀 ดูพร้อมโพสต์ & เผยแพร่ →
          </button>
        </div>
      </aside>

      <div class="lg:col-span-9 space-y-5">
        <!-- Quick-Entry Dashboard -->
        <form onsubmit="handleQuickDashboardCreate(event)" class="bg-white/95 rounded-3xl p-5 border-2 border-purple-200 shadow-xs space-y-3.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="font-extrabold text-base text-studio-indigo flex items-center gap-2">
              <span class="w-7 h-7 rounded-xl bg-purple-100 text-studio-purple inline-flex items-center justify-center">⚡</span>
              <span>แดชบอร์ดเพิ่มงานด่วน (กรอกง่ายๆ แล้วเปิดทำต่อได้เลย)</span>
            </h3>
            <button
              type="button"
              onclick="setMainTab('image_studio')"
              class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-fuchsia-500 to-studio-purple text-white text-xs font-extrabold shadow-xs hover:opacity-95"
            >
              <i data-lucide="palette" class="w-3.5 h-3.5"></i>
              <span>สร้างปก & แต่งภาพ 🎨</span>
            </button>
          </div>

          <div class="flex flex-wrap gap-1.5" id="quickDashCategoryPills">
            ${CATEGORIES.map(c => `
              <button
                type="button"
                onclick="selectQuickDashCategory('${c.id}')"
                class="px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  (window.quickDashCatId || 'ebook') === c.id
                    ? 'bg-studio-purple text-white border-studio-purple shadow-2xs'
                    : 'bg-cream-50 hover:bg-purple-50 text-studio-indigo border-cream-200'
                }"
              >${c.emoji} ${c.shortName}</button>
            `).join('')}
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              type="text"
              id="quickDashTitle"
              required
              placeholder="ชื่อเรื่อง / ชื่อคลิป / ชื่อเพลง..."
              class="px-3.5 py-2.5 bg-cream-50 border border-cream-200 rounded-xl text-sm font-bold text-studio-indigo focus:outline-none focus:border-studio-purple"
            />
            <input
              type="text"
              id="quickDashEpisode"
              placeholder="ตอนที่ / รายละเอียดสั้นๆ (ไม่บังคับ)"
              class="px-3.5 py-2.5 bg-cream-50 border border-cream-200 rounded-xl text-sm focus:outline-none focus:border-studio-purple"
            />
          </div>

          <div class="space-y-1.5">
            <input
              type="text"
              id="quickDashSkills"
              placeholder="🎯 Skills / เทคนิคการทำคลิปนี้ (เช่น Hook 3 วิ, ตัดต่อ CapCut, พากย์เสียง, เจนภาพ AI...)"
              class="w-full px-3.5 py-2 bg-purple-50/50 border border-purple-200 rounded-xl text-sm font-medium text-studio-indigo focus:outline-none focus:border-studio-purple"
            />
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="text-[11px] font-bold text-zinc-400 mr-0.5">เลือก Skills ด่วน:</span>
              ${['Hook 3 วิ', 'ตัดต่อ CapCut', 'พากย์เสียง', 'เจนภาพ AI', 'ทำเพลง/MV', 'เล่าเรื่องฮีลใจ', 'คุมโทน 35mm'].map(sk => `
                <button
                  type="button"
                  onclick="appendSkillTagToInput('quickDashSkills', '${sk}')"
                  class="px-2.5 py-1 rounded-full bg-cream-100 hover:bg-purple-100 border border-cream-200 text-[11px] font-bold text-studio-indigo transition-colors"
                >+ ${sk}</button>
              `).join('')}
            </div>
          </div>

          <div class="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              id="quickDashNote"
              placeholder="แคปชั่น / บทพูดเปิดเรื่อง / ไอเดียเริ่มต้น (ไม่บังคับ)..."
              class="flex-1 px-3.5 py-2.5 bg-cream-50 border border-cream-200 rounded-xl text-sm focus:outline-none focus:border-studio-purple"
            />
            <button
              type="submit"
              class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#231D34] via-studio-purple to-purple-600 hover:opacity-95 text-white text-sm font-extrabold shadow-sm whitespace-nowrap"
            >
              + สร้าง & เปิดงานเลย ✦
            </button>
          </div>
        </form>

        ${searchQuery.trim() ? `
          <div class="px-4 py-2.5 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-between text-xs">
            <span class="text-studio-indigo font-semibold">กำลังแสดงผลการค้นหาสำหรับ: <strong>"${escapeHtml(searchQuery)}"</strong></span>
            <button onclick="clearSearch()" class="text-studio-purple font-bold underline">ล้างการค้นหา</button>
          </div>
        ` : ''}

        <section class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          ${CATEGORIES.map((cat, idx) => {
            const catProjs = getFilteredProjects(cat.id);
            const sceneCount = catProjs.reduce((s, p) => s + (p.scenes ? p.scenes.length : 0), 0);
            const viewsCount = catProjs.reduce((s, p) => s + Number(p.analytics?.viewsYear || 0), 0);
            const previewTitles = catProjs.slice(0, 2).map(p => p.title);
            const cornerCharms = ['🌙', '🦋', '🔮', '✿', '✦', '🌙'];
            const charm = cornerCharms[idx % cornerCharms.length];
            return `
              <div
                onclick="openCategoryWorkspace('${cat.id}')"
                class="cursor-pointer bg-white/95 rounded-3xl p-5 border-2 ${cat.borderClass} cute-3d-card flex flex-col justify-between gap-4"
              >
                <span class="pointer-events-none select-none absolute -top-1 right-3 text-2xl opacity-25">${charm}</span>
                <div>
                  <div class="flex items-start justify-between gap-3 mb-3">
                    <div class="w-12 h-12 rounded-2xl bg-gradient-to-br ${cat.gradient} text-white flex items-center justify-center cute-3d-icon text-2xl">
                      <span>${cat.emoji}</span>
                    </div>
                    <span class="px-3 py-1 rounded-full ${cat.badgeBg} ${cat.badgeText} text-xs font-bold shadow-2xs">
                      ${charm} ${catProjs.length} เรื่อง/ตอน
                    </span>
                  </div>
                  <h3 class="text-lg font-extrabold text-studio-indigo">${cat.emoji} ${cat.name}</h3>
                  <p class="text-xs text-zinc-500 mt-1 leading-relaxed">${cat.desc}</p>

                  ${previewTitles.length > 0 ? `
                    <div class="mt-3 space-y-1">
                      ${previewTitles.map(t => `
                        <div class="text-xs text-zinc-600 bg-cream-50 px-2.5 py-1.5 rounded-xl border border-cream-200 truncate">
                          ✦ ${escapeHtml(t)}
                        </div>
                      `).join('')}
                    </div>
                  ` : ''}
                </div>

                <div class="pt-3 border-t border-cream-200 flex items-center justify-between text-xs">
                  <span class="font-semibold text-zinc-600">${sceneCount} ฉาก • ${formatCompactNumber(viewsCount)} วิว</span>
                  <span class="inline-flex items-center gap-1 font-extrabold text-studio-purple">
                    <span>เปิดช่อง</span>
                    <i data-lucide="arrow-right" class="w-4 h-4"></i>
                  </span>
                </div>
              </div>
            `;
          }).join('')}
        </section>
      </div>
    </div>
  `;
}

// =========================================================================
// 5. TAB 1B: STUDIO WORKSPACE (PER CHANNEL & PROJECT)
// =========================================================================
function renderStudioWorkspace() {
  const root = document.getElementById('appRoot');
  const currentCat = CATEGORIES.find(c => c.id === activeCategoryId) || CATEGORIES[0];
  const catProjects = getFilteredProjects(currentCat.id);
  const activeProj = catProjects.find(p => p.id === activeProjectId) || catProjects[0] || null;
  if (activeProj) activeProjectId = activeProj.id;

  const isEbook = currentCat.id === 'ebook';
  const isShortFilm = currentCat.id === 'short_film';
  const isStory = currentCat.id === 'story';
  const isContent = currentCat.id === 'content';
  const isMV = currentCat.id === 'music_mv';
  const scenes = activeProj?.scenes || [];
  const allSelected = scenes.length > 0 && scenes.every(s => selectedSceneIds.has(s.id));

  // Ensure active workspaceSubTab is valid for current category
  if (workspaceSubTab === 'ebook_compile' && !isEbook) workspaceSubTab = 'scenes';
  if (workspaceSubTab === 'audio_stems' && !isMV) workspaceSubTab = 'scenes';

  const readyVidCount = (activeProj?.publishing?.finalVideos?.v916 ? 1 : 0) + (activeProj?.publishing?.finalVideos?.v169 ? 1 : 0);

  const workflowMenuItems = [
    { id: 'scenes', icon: 'clapperboard', emoji: isEbook ? '📖' : '🎬', label: isEbook ? 'ตอน/บท & ภาพประกอบ' : 'ฉากตัดต่อ & เสียงพากย์', badge: `${scenes.length}` },
    { id: 'roster', icon: 'users', emoji: '🎨', label: 'ตัวละคร & ฉากหลัง', badge: `${(activeProj?.characters || []).length}/${(activeProj?.locations || []).length}` },
    ...(isMV ? [{ id: 'audio_stems', icon: 'sliders', emoji: '🎚️', label: 'คลังเสียงเพลง (4 แทร็ก) & เนื้อเพลง', badge: '4' }] : []),
    { id: 'lyric_tapper', icon: 'puzzle', emoji: '🧩', label: isMV ? 'อาร์ติแฟกต์ & คลิปดิบ 9:16/16:9' : 'อาร์ติแฟกต์ • บทพากย์ & เสียง', badge: activeProj?.musicStudio?.artifactMediaId ? '✓' : '' },
    ...(isEbook ? [{ id: 'ebook_compile', icon: 'book-open-check', emoji: '📚', label: 'รวมเล่ม & โหลดไฟล์อีบุ๊ก', badge: '' }] : []),
    { id: 'ready_videos', icon: 'video', emoji: '🚀', label: 'วิดีโอพร้อมโพสต์ (9:16 & 16:9)', badge: `${readyVidCount}/2` },
    { id: 'publish_pack', icon: 'send', emoji: '📦', label: 'หน้าปก • แคปชั่น & ลิงก์เผยแพร่', badge: '' }
  ];

  root.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
      <div class="flex items-center gap-2">
        <button
          onclick="backToStudioOverview()"
          class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-cream-100 border border-cream-200 text-xs font-bold text-studio-indigo transition-colors"
        >
          <i data-lucide="arrow-left" class="w-4 h-4"></i>
          <span>กลับหน้าแรก</span>
        </button>
        <span class="px-3 py-1.5 rounded-xl ${currentCat.badgeBg} ${currentCat.badgeText} text-xs font-extrabold">
          ${currentCat.emoji} ${currentCat.name}
        </span>
      </div>

      <button
        onclick="openNewProjectModal()"
        class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-studio-purple hover:bg-purple-700 text-white text-xs font-bold shadow-sm transition-colors"
      >
        <i data-lucide="folder-plus" class="w-4 h-4"></i>
        <span>+ เพิ่มเรื่อง / ตอนใหม่</span>
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <!-- Left Sidebar: 6 Categories + Active Project Workflow Menu + Project List -->
      <aside class="lg:col-span-3 space-y-4">
        ${renderLeftCategoriesCard(currentCat.id, false)}

        <!-- Vertical Workflow Menu for Active Project -->
        ${activeProj ? `
          <div class="bg-white/95 rounded-3xl p-4 border-2 border-purple-200 shadow-xs space-y-2">
            <div class="pb-2 border-b border-cream-200">
              <span class="text-[10px] font-extrabold text-studio-purple uppercase tracking-wider">เมนูการทำงานโปรเจกต์นี้</span>
              <p class="text-xs font-extrabold text-studio-indigo truncate mt-0.5">${escapeHtml(activeProj.title)}</p>
            </div>
            <div class="space-y-1.5">
              ${workflowMenuItems.map(item => {
                const isActive = workspaceSubTab === item.id;
                return `
                  <button
                    type="button"
                    onclick="setWorkspaceSubTab('${item.id}')"
                    class="w-full text-left px-3 py-2.5 rounded-2xl text-xs font-extrabold transition-all flex items-center justify-between gap-2 ${
                      isActive
                        ? 'bg-gradient-to-r from-[#231D34] via-studio-purple to-purple-600 text-white shadow-sm'
                        : 'bg-cream-50/80 hover:bg-purple-50 text-studio-indigo border border-cream-200'
                    }"
                  >
                    <span class="flex items-center gap-2 min-w-0">
                      <span class="text-sm shrink-0">${item.emoji}</span>
                      <span class="truncate">${item.label}</span>
                    </span>
                    ${item.badge ? `
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold shrink-0 ${
                        isActive ? 'bg-amber-300 text-studio-black' : 'bg-white text-studio-purple border border-purple-200'
                      }">${item.badge}</span>
                    ` : ''}
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        ` : ''}

        <div class="bg-white rounded-3xl p-4 border border-cream-200 shadow-2xs">
          <div class="flex items-center justify-between mb-3">
            <h3 class="font-extrabold text-sm text-studio-indigo truncate">${currentCat.name}</h3>
            <span class="text-xs font-bold text-studio-purple shrink-0">${catProjects.length} รายการ</span>
          </div>

          ${catProjects.length === 0 ? `
            <p class="text-xs text-zinc-400 italic py-4 text-center">ไม่พบโปรเจกต์ในหมวดนี้</p>
          ` : `
            <div class="space-y-2">
              ${catProjects.map(p => {
                const selected = activeProj && p.id === activeProj.id;
                const subTag = p.ebookMeta?.subType || p.shortFilmMeta?.subType || p.storyMeta?.subType || '';
                return `
                  <div
                    onclick="selectWorkspaceProject('${p.id}')"
                    class="cursor-pointer p-3 rounded-2xl border transition-all ${
                      selected
                        ? 'bg-purple-50 border-studio-purple shadow-2xs'
                        : 'bg-cream-50/70 hover:bg-white border-cream-200'
                    }"
                  >
                    <div class="flex items-start justify-between gap-2">
                      <div class="min-w-0 flex items-start gap-2.5">
                        ${p.publishing?.coverMediaId ? `
                          <img data-media-cover-id="${p.publishing.coverMediaId}" alt="ปกคลิป" class="hidden w-10 h-10 rounded-xl object-cover border border-cream-200 shrink-0" />
                        ` : ''}
                        <div class="min-w-0">
                          ${subTag ? `<span class="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full ${currentCat.badgeBg} ${currentCat.badgeText} mb-1">${escapeHtml(subTag)}</span>` : ''}
                          <p class="font-bold text-xs sm:text-sm text-studio-indigo truncate">${escapeHtml(p.title)}</p>
                          <p class="text-[11px] text-zinc-500 truncate mt-0.5">${escapeHtml(p.episode || 'ตอนที่ 1')}</p>
                        </div>
                      </div>
                      <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white border border-cream-200 text-zinc-600 shrink-0">
                        ${(p.scenes || []).length} ฉาก
                      </span>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `}
        </div>
      </aside>

      <!-- Main Workspace -->
      <div class="lg:col-span-9 space-y-5">
        ${!activeProj ? `
          <div class="bg-white rounded-3xl p-8 border border-cream-200 text-center space-y-3">
            <p class="text-sm font-bold text-studio-indigo">ยังไม่มีโปรเจกต์ที่เลือกในหมวดนี้</p>
            <button
              onclick="openNewProjectModal()"
              class="px-4 py-2 rounded-xl bg-studio-purple text-white text-xs font-bold"
            >
              + สร้างโปรเจกต์ใหม่
            </button>
          </div>
        ` : `
          <!-- Project Header (Inline Editable Title & Episode) -->
          <div class="bg-white rounded-3xl p-5 border border-cream-200 shadow-2xs flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div class="flex-1 min-w-0 space-y-1.5">
              <div class="flex flex-wrap items-center gap-2">
                <span class="inline-block px-2.5 py-0.5 rounded-full ${currentCat.badgeBg} ${currentCat.badgeText} text-[11px] font-bold">
                  ${currentCat.emoji} ${currentCat.name}
                </span>
                <span class="text-[11px] text-zinc-400">อัปเดต: ${escapeHtml(activeProj.updatedAt || 'วันนี้')}</span>
              </div>
              <input
                type="text"
                value="${escapeHtml(activeProj.title)}"
                onchange="updateProjectField('title', this.value)"
                aria-label="ชื่อโปรเจกต์"
                class="w-full text-xl font-extrabold text-studio-indigo bg-transparent hover:bg-cream-50 focus:bg-cream-50 px-2 -mx-2 py-0.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-studio-purple/25"
              />
              <input
                type="text"
                value="${escapeHtml(activeProj.episode || '')}"
                onchange="updateProjectField('episode', this.value)"
                placeholder="ใส่ตอนที่ / รายละเอียดย่อย..."
                aria-label="รายละเอียดตอน"
                class="w-full text-xs text-zinc-500 bg-transparent hover:bg-cream-50 focus:bg-cream-50 px-2 -mx-2 py-1 rounded-xl focus:outline-none focus:ring-2 focus:ring-studio-purple/25"
              />
              <div class="flex flex-wrap items-center gap-1.5 pt-1">
                <span class="text-[11px] font-extrabold text-studio-purple shrink-0">🎯 Skills การทำคลิป:</span>
                <input
                  type="text"
                  value="${escapeHtml(activeProj.skills || '')}"
                  onchange="updateProjectField('skills', this.value)"
                  placeholder="ระบุ Skills / เทคนิคที่ใช้ในคลิปนี้ เช่น Hook 3 วิ, ตัดต่อ CapCut, พากย์เสียง..."
                  class="flex-1 min-w-[200px] px-2.5 py-1 rounded-xl bg-purple-50/60 border border-purple-200 text-xs font-semibold text-studio-indigo focus:outline-none focus:border-studio-purple"
                />
                ${activeProj.skills ? `
                  <button
                    type="button"
                    onclick="copyToClipboard('${escapeHtml(activeProj.skills).replace(/'/g, "\\'")}', 'คัดลอก Skills การทำคลิปแล้ว!')"
                    class="px-2 py-1 rounded-lg bg-purple-100 hover:bg-purple-200 text-purple-800 text-[10px] font-bold shrink-0"
                  >ก๊อป Skills</button>
                ` : ''}
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <button
                onclick="saveAllChangesNow()"
                class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs transition-colors"
              >
                <i data-lucide="save" class="w-4 h-4"></i>
                <span>บันทึกการแก้ไข</span>
              </button>
              <button
                onclick="jumpToProjectAnalytics('${currentCat.id}')"
                class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cream-100 hover:bg-purple-50 border border-cream-200 text-xs font-bold text-studio-indigo"
              >
                <i data-lucide="bar-chart-3" class="w-4 h-4 text-studio-purple"></i>
                <span>ดูสถิติช่องนี้</span>
              </button>
              <button
                onclick="openNewSceneModal()"
                class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-studio-purple hover:bg-purple-700 text-white text-xs font-bold shadow-xs"
              >
                <i data-lucide="plus-circle" class="w-4 h-4"></i>
                <span>+ เพิ่มฉาก (9:16 & 16:9)</span>
              </button>
              <button
                onclick="requestDeleteProject('${activeProj.id}')"
                title="ลบโปรเจกต์นี้"
                class="p-2 rounded-xl text-zinc-400 hover:text-rose-600 hover:bg-rose-50 border border-cream-200 transition-colors"
              >
                <i data-lucide="trash-2" class="w-4 h-4"></i>
              </button>
            </div>
          </div>

          <!-- Category-Specific Metadata: Writing & E-book -->
          ${isEbook ? `
            <div class="bg-indigo-50/75 rounded-3xl p-4 sm:p-5 border border-indigo-200 grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label class="block text-[11px] font-bold text-indigo-900 mb-1">ประเภทงานเขียน</label>
                <select
                  onchange="updateEbookMeta('subType', this.value)"
                  class="w-full px-3 py-2 bg-white border border-indigo-200 rounded-xl text-xs font-bold text-indigo-950"
                >
                  ${['อีบุ๊กความรู้/แพลนเนอร์', 'นิยาย/เรื่องสั้น', 'บทความ/คอลัมน์'].map(opt => `
                    <option value="${opt}" ${(activeProj.ebookMeta?.subType || 'อีบุ๊กความรู้/แพลนเนอร์') === opt ? 'selected' : ''}>${opt}</option>
                  `).join('')}
                </select>
              </div>
              <div>
                <label class="block text-[11px] font-bold text-indigo-900 mb-1">กลุ่มผู้อ่าน & โทนภาษา</label>
                <input
                  type="text"
                  value="${escapeHtml(activeProj.ebookMeta?.audience || '')}"
                  onchange="updateEbookMeta('audience', this.value)"
                  placeholder="เช่น วัยทำงาน 25-35 ปี • อ่านง่าย"
                  class="w-full px-3 py-2 bg-white border border-indigo-200 rounded-xl text-xs"
                />
              </div>
              <div>
                <label class="block text-[11px] font-bold text-indigo-900 mb-1">ช่องทางเผยแพร่ / วางขาย</label>
                <input
                  type="text"
                  value="${escapeHtml(activeProj.ebookMeta?.platform || '')}"
                  onchange="updateEbookMeta('platform', this.value)"
                  placeholder="เช่น MEB, Ookbee, Gumroad, PDF ตรง"
                  class="w-full px-3 py-2 bg-white border border-indigo-200 rounded-xl text-xs"
                />
              </div>
            </div>
          ` : ''}

          <!-- Category-Specific Metadata: Short Film & Daily Stories -->
          ${isShortFilm ? `
            <div class="bg-purple-50/75 rounded-3xl p-4 sm:p-5 border border-purple-200 grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label class="block text-[11px] font-bold text-purple-900 mb-1">รูปแบบงานย่อย</label>
                <select
                  onchange="updateShortFilmMeta('subType', this.value)"
                  class="w-full px-3 py-2 bg-white border border-purple-200 rounded-xl text-xs font-bold text-purple-950"
                >
                  ${['หนังสั้นดราม่า/อบอุ่น', 'เรื่องเล่าประจำวัน', 'เรื่องสั้นหักมุม/ข้อคิด'].map(opt => `
                    <option value="${opt}" ${(activeProj.shortFilmMeta?.subType || 'หนังสั้นดราม่า/อบอุ่น') === opt ? 'selected' : ''}>${opt}</option>
                  `).join('')}
                </select>
              </div>
              <div>
                <label class="block text-[11px] font-bold text-purple-900 mb-1">บรรยากาศ & โทนอารมณ์</label>
                <input
                  type="text"
                  value="${escapeHtml(activeProj.shortFilmMeta?.mood || '')}"
                  onchange="updateShortFilmMeta('mood', this.value)"
                  placeholder="เช่น อบอุ่น คิดถึงบ้าน สบายๆ เหมือนเพื่อนคุย"
                  class="w-full px-3 py-2 bg-white border border-purple-200 rounded-xl text-xs"
                />
              </div>
              <div>
                <label class="block text-[11px] font-bold text-purple-900 mb-1">แก่นเรื่อง / สิ่งที่อยากสื่อ</label>
                <input
                  type="text"
                  value="${escapeHtml(activeProj.shortFilmMeta?.theme || '')}"
                  onchange="updateShortFilmMeta('theme', this.value)"
                  placeholder="เช่น ความสุขเล็กๆ ในเช้าวันธรรมดา"
                  class="w-full px-3 py-2 bg-white border border-purple-200 rounded-xl text-xs"
                />
              </div>
            </div>
          ` : ''}

          <!-- Category-Specific Metadata: Tales & Kids Songs -->
          ${isStory ? `
            <div class="bg-amber-50/85 rounded-3xl p-4 sm:p-5 border border-amber-200 space-y-3">
              <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label class="block text-[11px] font-bold text-amber-900 mb-1">ประเภทงานย่อย (นิทาน / เพลงเด็ก)</label>
                  <select
                    onchange="updateStoryMeta('subType', this.value)"
                    class="w-full px-3 py-2 bg-white border border-amber-200 rounded-xl text-xs font-bold text-amber-950"
                  >
                    ${['นิทานเล่าเรื่อง', 'เพลงเด็กสนุกสนาน', 'เพลงกล่อมเด็ก'].map(opt => `
                      <option value="${opt}" ${(activeProj.storyMeta?.subType || 'นิทานเล่าเรื่อง') === opt ? 'selected' : ''}>${opt}</option>
                    `).join('')}
                  </select>
                </div>
                <div>
                  <label class="block text-[11px] font-bold text-amber-900 mb-1">กลุ่มวัย & โทนอารมณ์</label>
                  <input
                    type="text"
                    value="${escapeHtml(activeProj.storyMeta?.ageMood || '')}"
                    onchange="updateStoryMeta('ageMood', this.value)"
                    placeholder="เช่น 0-2 ขวบ • กล่อมนอนนุ่มนวล"
                    class="w-full px-3 py-2 bg-white border border-amber-200 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label class="block text-[11px] font-bold text-amber-900 mb-1">ข้อคิด / ทักษะที่เด็กได้</label>
                  <input
                    type="text"
                    value="${escapeHtml(activeProj.storyMeta?.moral || '')}"
                    onchange="updateStoryMeta('moral', this.value)"
                    placeholder="เช่น ฝึกนอนตรงเวลา รักการแปรงฟัน"
                    class="w-full px-3 py-2 bg-white border border-amber-200 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div class="bg-white/90 rounded-2xl p-3 border border-amber-200 space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <label class="text-[11px] font-extrabold text-amber-900 flex items-center gap-1.5">
                    <i data-lucide="music-2" class="w-3.5 h-3.5 text-amber-600"></i>
                    <span>Style ดนตรีสำหรับเพลงเด็ก / เพลงกล่อมเด็ก (ใช้กับ Suno / Udio)</span>
                  </label>
                  <button
                    onclick="copyStoryMusicStyle()"
                    class="px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 text-[10px] font-bold"
                  >ก๊อป Style ดนตรี</button>
                </div>
                <input
                  type="text"
                  value="${escapeHtml(activeProj.storyMeta?.musicStylePrompt || '')}"
                  onchange="updateStoryMeta('musicStylePrompt', this.value)"
                  placeholder="เช่น Soft Thai baby lullaby, 64 BPM, gentle music box, soothing vocals..."
                  class="w-full px-3 py-1.5 bg-amber-50/40 border border-amber-200 rounded-xl font-mono text-xs text-zinc-800"
                />
              </div>
            </div>
          ` : ''}

          ${workspaceSubTab === 'ready_videos' ? renderReadyVideosStandaloneTab(activeProj) : ''}
          ${workspaceSubTab === 'publish_pack' ? renderPublishingMediaPanel(activeProj) : ''}
          ${workspaceSubTab === 'audio_stems' && isMV ? renderMusicAudioStemsStandaloneTab(activeProj) : ''}
          ${workspaceSubTab === 'ebook_compile' && isEbook ? renderEbookCompilerPanel(activeProj) : ''}
          ${workspaceSubTab === 'lyric_tapper' ? renderLyricTapperPanel(activeProj) : ''}

          <!-- Character & Location Roster (Shown in 'roster' sub-tab) -->
          ${workspaceSubTab === 'roster' ? `
          <div class="bg-white rounded-3xl p-5 border border-cream-200 shadow-2xs space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="font-extrabold text-sm sm:text-base text-studio-indigo flex items-center gap-2">
                <i data-lucide="users" class="w-4 h-4 text-studio-purple"></i>
                <span>คลัง Prompt ตัวละคร & ฉากหลังหลัก</span>
              </h3>
              <div class="flex flex-wrap items-center gap-1.5">
                <button
                  onclick="setRosterTab('both')"
                  class="px-2.5 py-1 rounded-lg text-[11px] font-bold ${rosterActiveTab === 'both' ? 'bg-studio-purple text-white' : 'bg-cream-100 text-zinc-600'}"
                >ดูคู่กัน</button>
                <button
                  onclick="setRosterTab('chars')"
                  class="px-2.5 py-1 rounded-lg text-[11px] font-bold ${rosterActiveTab === 'chars' ? 'bg-studio-purple text-white' : 'bg-cream-100 text-zinc-600'}"
                >ตัวละคร (${(activeProj.characters || []).length})</button>
                <button
                  onclick="setRosterTab('locs')"
                  class="px-2.5 py-1 rounded-lg text-[11px] font-bold ${rosterActiveTab === 'locs' ? 'bg-studio-purple text-white' : 'bg-cream-100 text-zinc-600'}"
                >ฉากหลัง (${(activeProj.locations || []).length})</button>
              </div>
            </div>

            <div class="grid grid-cols-1 ${rosterActiveTab === 'both' ? 'md:grid-cols-2' : 'grid-cols-1'} gap-4">
              ${rosterActiveTab !== 'locs' ? `
                <div class="bg-cream-50/80 rounded-2xl p-3.5 border border-cream-200 space-y-3">
                  <div class="flex items-center justify-between">
                    <span class="text-xs font-extrabold text-studio-indigo">ตัวละครหลัก</span>
                    <button
                      onclick="addRosterCharacter()"
                      class="px-2.5 py-1 rounded-lg bg-studio-purple hover:bg-purple-700 text-white text-[11px] font-bold"
                    >+ เพิ่มตัวละคร</button>
                  </div>
                  ${(activeProj.characters || []).map(ch => `
                    <div class="bg-white rounded-xl p-3 border border-cream-200 space-y-2">
                      <div class="flex items-center gap-2">
                        <select
                          onchange="updateRosterCharacter('${ch.id}', 'type', this.value)"
                          class="px-2 py-1 rounded-lg bg-cream-50 border border-cream-200 text-[11px] font-semibold"
                        >
                          ${CHARACTER_TYPES.map(t => `<option value="${t}" ${ch.type === t ? 'selected' : ''}>${t}</option>`).join('')}
                        </select>
                        <input
                          type="text"
                          value="${escapeHtml(ch.name)}"
                          onchange="updateRosterCharacter('${ch.id}', 'name', this.value)"
                          class="flex-1 min-w-0 px-2.5 py-1 rounded-lg bg-cream-50 border border-cream-200 text-xs font-bold"
                        />
                        <button onclick="copyRosterCharacterPrompt('${ch.id}')" class="px-2 py-1 rounded-lg bg-purple-100 hover:bg-purple-200 text-purple-800 text-[11px] font-bold shrink-0">ก๊อป</button>
                        <button onclick="deleteRosterCharacter('${ch.id}')" class="text-zinc-400 hover:text-rose-600 p-1 shrink-0"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                      </div>
                      <textarea
                        rows="2"
                        onchange="updateRosterCharacter('${ch.id}', 'prompt', this.value)"
                        placeholder="บรรยายรูปร่าง หน้าตา ชุด และสไตล์ตัวละคร..."
                        class="w-full px-2.5 py-1.5 rounded-lg bg-cream-50 border border-cream-200 font-mono text-[11px]"
                      >${escapeHtml(ch.prompt || '')}</textarea>
                    </div>
                  `).join('')}
                </div>
              ` : ''}

              ${rosterActiveTab !== 'chars' ? `
                <div class="bg-cream-50/80 rounded-2xl p-3.5 border border-cream-200 space-y-3">
                  <div class="flex items-center justify-between">
                    <span class="text-xs font-extrabold text-studio-indigo">ฉากหลังหลัก (Location)</span>
                    <button
                      onclick="addRosterLocation()"
                      class="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold"
                    >+ เพิ่มฉากหลัง</button>
                  </div>
                  ${(activeProj.locations || []).map(loc => `
                    <div class="bg-white rounded-xl p-3 border border-cream-200 space-y-2">
                      <div class="flex items-center gap-2">
                        <select
                          onchange="updateRosterLocation('${loc.id}', 'type', this.value)"
                          class="px-2 py-1 rounded-lg bg-cream-50 border border-cream-200 text-[11px] font-semibold"
                        >
                          ${LOCATION_TYPES.map(t => `<option value="${t}" ${loc.type === t ? 'selected' : ''}>${t}</option>`).join('')}
                        </select>
                        <input
                          type="text"
                          value="${escapeHtml(loc.name)}"
                          onchange="updateRosterLocation('${loc.id}', 'name', this.value)"
                          class="flex-1 min-w-0 px-2.5 py-1 rounded-lg bg-cream-50 border border-cream-200 text-xs font-bold"
                        />
                        <button onclick="copyRosterLocationPrompt('${loc.id}')" class="px-2 py-1 rounded-lg bg-indigo-100 hover:bg-indigo-200 text-indigo-800 text-[11px] font-bold shrink-0">ก๊อป</button>
                        <button onclick="deleteRosterLocation('${loc.id}')" class="text-zinc-400 hover:text-rose-600 p-1 shrink-0"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                      </div>
                      <textarea
                        rows="2"
                        onchange="updateRosterLocation('${loc.id}', 'prompt', this.value)"
                        placeholder="บรรยายสถานที่ แสง โทนสี และบรรยากาศฉากหลัง..."
                        class="w-full px-2.5 py-1.5 rounded-lg bg-cream-50 border border-cream-200 font-mono text-[11px]"
                      >${escapeHtml(loc.prompt || '')}</textarea>
                    </div>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          </div>
          ` : ''}

          <!-- Scenes List with Video Clip, Voiceover & Dual 9:16 & 16:9 Prompts -->
          ${workspaceSubTab === 'scenes' ? `
          ${!isEbook ? renderVideoSequenceBar(activeProj) : ''}
          <div class="bg-white rounded-3xl p-5 border border-cream-200 shadow-2xs space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <label class="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  class="studio-checkbox"
                  ${allSelected ? 'checked' : ''}
                  onchange="toggleSelectAllScenes(this.checked)"
                />
                <span class="font-extrabold text-sm sm:text-base text-studio-indigo">รายการฉากทั้งหมด (${scenes.length} ฉาก)</span>
              </label>

              <div class="flex items-center gap-2">
                <button
                  onclick="toggleAllEyes(true)"
                  class="px-3 py-1.5 rounded-xl bg-cream-100 hover:bg-purple-50 text-xs font-semibold text-zinc-700"
                >เปิดตาทั้งหมด</button>
                <button
                  onclick="toggleAllEyes(false)"
                  class="px-3 py-1.5 rounded-xl bg-cream-100 hover:bg-purple-50 text-xs font-semibold text-zinc-700"
                >พับเก็บทั้งหมด</button>
              </div>
            </div>

            ${scenes.length === 0 ? `
              <p class="text-xs text-zinc-400 italic py-6 text-center">ยังไม่มีฉากในโปรเจกต์นี้ กด "+ เพิ่มฉาก (9:16 & 16:9)" ด้านบนได้เลย</p>
            ` : `
              <div class="space-y-4">
                ${scenes.map((sc, idx) => {
                  const isChecked = selectedSceneIds.has(sc.id);
                  const isOpen = sc.isOpen !== false;
                  return `
                    <div class="scene-card rounded-2xl border-2 p-4 ${isChecked ? 'border-studio-purple bg-purple-50/35' : 'border-cream-200 bg-cream-50/40'}">
                      <div class="flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2.5 flex-1 min-w-0">
                          <input
                            type="checkbox"
                            class="studio-checkbox"
                            ${isChecked ? 'checked' : ''}
                            onchange="toggleSceneCheckbox('${sc.id}', this.checked)"
                          />
                          <input
                            type="text"
                            value="${escapeHtml(sc.title)}"
                            onchange="updateSceneField('${sc.id}', 'title', this.value)"
                            class="w-full bg-transparent font-extrabold text-sm text-studio-indigo focus:bg-white focus:px-2 focus:py-1 rounded-lg focus:outline-none"
                          />
                        </div>
                        <div class="flex items-center gap-1 shrink-0">
                          <button
                            onclick="moveScene('${sc.id}', -1)"
                            ${idx === 0 ? 'disabled' : ''}
                            title="เลื่อนฉากขึ้น"
                            class="p-1.5 rounded-xl bg-white hover:bg-purple-50 border border-cream-200 text-zinc-600 disabled:opacity-35"
                          >
                            <i data-lucide="chevron-up" class="w-4 h-4"></i>
                          </button>
                          <button
                            onclick="moveScene('${sc.id}', 1)"
                            ${idx === scenes.length - 1 ? 'disabled' : ''}
                            title="เลื่อนฉากลง"
                            class="p-1.5 rounded-xl bg-white hover:bg-purple-50 border border-cream-200 text-zinc-600 disabled:opacity-35"
                          >
                            <i data-lucide="chevron-down" class="w-4 h-4"></i>
                          </button>
                          <button
                            onclick="duplicateScene('${sc.id}')"
                            title="ทำสำเนาฉากนี้"
                            class="p-1.5 rounded-xl bg-white hover:bg-purple-50 border border-cream-200 text-studio-purple"
                          >
                            <i data-lucide="copy-plus" class="w-4 h-4"></i>
                          </button>
                          <button
                            onclick="toggleSceneEye('${sc.id}')"
                            title="${isOpen ? 'พับเก็บฉาก' : 'เปิดดูรายละเอียดฉาก'}"
                            class="p-1.5 rounded-xl bg-white hover:bg-purple-50 border border-cream-200 text-studio-indigo"
                          >
                            <i data-lucide="${isOpen ? 'eye' : 'eye-off'}" class="w-4 h-4"></i>
                          </button>
                          <button
                            onclick="requestDeleteScene('${sc.id}')"
                            title="ลบฉากนี้"
                            class="p-1.5 rounded-xl bg-white hover:bg-rose-50 border border-cream-200 text-zinc-400 hover:text-rose-600"
                          >
                            <i data-lucide="trash-2" class="w-4 h-4"></i>
                          </button>
                        </div>
                      </div>

                      ${isOpen ? `
                        <div class="mt-3.5 pt-3.5 border-t border-cream-200 space-y-3">
                          <div class="flex flex-wrap items-center gap-2 text-[11px]">
                            <span class="font-bold text-zinc-500">ตัวละครในฉาก:</span>
                            ${(activeProj.characters || []).map(ch => {
                              const activeCh = (sc.characterIds || []).includes(ch.id);
                              return `
                                <button
                                  type="button"
                                  onclick="toggleCharacterInScene('${sc.id}', '${ch.id}')"
                                  class="px-2.5 py-1 rounded-full font-bold border transition-all ${
                                    activeCh ? 'bg-studio-purple text-white border-studio-purple' : 'bg-white text-zinc-600 border-cream-200'
                                  }"
                                >${escapeHtml(ch.name)}</button>
                              `;
                            }).join('')}

                            <span class="font-bold text-zinc-500 ml-2">ฉากหลัง:</span>
                            ${(activeProj.locations || []).map(loc => {
                              const activeLoc = sc.locationId === loc.id;
                              return `
                                <button
                                  type="button"
                                  onclick="toggleLocationInScene('${sc.id}', '${loc.id}')"
                                  class="px-2.5 py-1 rounded-full font-bold border transition-all ${
                                    activeLoc ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-zinc-600 border-cream-200'
                                  }"
                                >${escapeHtml(loc.name)}</button>
                              `;
                            }).join('')}
                          </div>

                          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div class="bg-white rounded-xl p-3 border border-fuchsia-200 space-y-1.5">
                              <div class="flex items-center justify-between gap-1">
                                <span class="text-[11px] font-extrabold text-fuchsia-700">Prompt แนวตั้ง 9:16</span>
                                <div class="flex items-center gap-1">
                                  <button onclick="copySingleField('${sc.id}', 'prompt916')" class="px-2 py-0.5 rounded bg-fuchsia-50 hover:bg-fuchsia-100 text-fuchsia-700 text-[10px] font-bold">ก๊อป 9:16</button>
                                  <button onclick="copyCombinedScenePrompt('${sc.id}', '9:16')" class="px-2 py-0.5 rounded bg-fuchsia-600 hover:bg-fuchsia-700 text-white text-[10px] font-bold">+ ตัวละคร & ฉาก</button>
                                </div>
                              </div>
                              <textarea
                                rows="3"
                                onchange="updateSceneField('${sc.id}', 'prompt916', this.value)"
                                class="w-full px-2.5 py-1.5 rounded-lg bg-cream-50 border border-cream-200 font-mono text-xs"
                              >${escapeHtml(sc.prompt916 || '')}</textarea>
                            </div>

                            <div class="bg-white rounded-xl p-3 border border-indigo-200 space-y-1.5">
                              <div class="flex items-center justify-between gap-1">
                                <span class="text-[11px] font-extrabold text-indigo-700">Prompt แนวนอน 16:9</span>
                                <div class="flex items-center gap-1">
                                  <button onclick="copySingleField('${sc.id}', 'prompt169')" class="px-2 py-0.5 rounded bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[10px] font-bold">ก๊อป 16:9</button>
                                  <button onclick="copyCombinedScenePrompt('${sc.id}', '16:9')" class="px-2 py-0.5 rounded bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold">+ ตัวละคร & ฉาก</button>
                                </div>
                              </div>
                              <textarea
                                rows="3"
                                onchange="updateSceneField('${sc.id}', 'prompt169', this.value)"
                                class="w-full px-2.5 py-1.5 rounded-lg bg-cream-50 border border-cream-200 font-mono text-xs"
                              >${escapeHtml(sc.prompt169 || '')}</textarea>
                            </div>
                          </div>

                          <div class="bg-white rounded-xl p-3 border border-cream-200 space-y-1.5">
                            <div class="flex items-center justify-between">
                              <span class="text-[11px] font-bold text-zinc-600">${isMV ? 'ท่อนเพลงอ้างอิงในฉาก MV' : isEbook ? 'เนื้อหา / ต้นฉบับบทนี้' : 'บทพูด / คำบรรยาย'}</span>
                              <button
                                onclick="copySingleField('${sc.id}', '${isMV ? 'lyricCue' : 'dialogue'}')"
                                class="px-2 py-0.5 rounded bg-cream-100 hover:bg-purple-100 text-studio-indigo text-[10px] font-bold"
                              >ก๊อปข้อความ</button>
                            </div>
                            <textarea
                              rows="2"
                              onchange="updateSceneField('${sc.id}', '${isMV ? 'lyricCue' : 'dialogue'}', this.value)"
                              class="w-full px-2.5 py-1.5 rounded-lg bg-cream-50 border border-cream-200 text-xs leading-relaxed"
                            >${escapeHtml((isMV ? sc.lyricCue : sc.dialogue) || '')}</textarea>
                          </div>

                          ${isStory ? `
                            <div class="bg-amber-50/70 rounded-xl p-3 border border-amber-200 space-y-1.5">
                              <div class="flex items-center justify-between">
                                <span class="text-[11px] font-extrabold text-amber-900 flex items-center gap-1">
                                  <i data-lucide="music-2" class="w-3.5 h-3.5 text-amber-600"></i>
                                  <span>เนื้อเพลงเด็ก / คำร้องกล่อมนอนในฉากนี้</span>
                                </span>
                                <button
                                  onclick="copySingleField('${sc.id}', 'songLyrics')"
                                  class="px-2 py-0.5 rounded bg-amber-200/80 hover:bg-amber-300 text-amber-950 text-[10px] font-bold"
                                >ก๊อปเนื้อเพลง</button>
                              </div>
                              <textarea
                                rows="2"
                                onchange="updateSceneField('${sc.id}', 'songLyrics', this.value)"
                                placeholder="ใส่เนื้อร้องเพลงเด็กหรือเพลงกล่อมเด็กในฉากนี้..."
                                class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-amber-200 text-xs leading-relaxed"
                              >${escapeHtml(sc.songLyrics || '')}</textarea>
                            </div>
                          ` : ''}

                          ${isContent ? `
                            <div class="bg-pink-50/70 rounded-xl p-3 border border-pink-200 space-y-1.5">
                              <div class="flex items-center justify-between">
                                <span class="text-[11px] font-extrabold text-pink-900">โน้ตจุดขาย / พร็อพ / แฮชแท็ก / ปักตะกร้า</span>
                                <button
                                  onclick="copySingleField('${sc.id}', 'extraNote')"
                                  class="px-2 py-0.5 rounded bg-pink-200/80 hover:bg-pink-300 text-pink-950 text-[10px] font-bold"
                                >ก๊อปโน้ต</button>
                              </div>
                              <input
                                type="text"
                                value="${escapeHtml(sc.extraNote || '')}"
                                onchange="updateSceneField('${sc.id}', 'extraNote', this.value)"
                                placeholder="เช่น จุดขายเด่น, โปรโมชั่น, แฮชแท็ก, ลิงก์ตะกร้า..."
                                class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-pink-200 text-xs"
                              />
                            </div>
                          ` : ''}

                          <!-- Per-Scene Video Clip + Voiceover Audio Side-by-Side -->
                          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                            ${!isEbook ? `
                              <div class="bg-indigo-50/55 rounded-xl p-3 border border-indigo-200 space-y-2">
                                <div class="flex flex-wrap items-center justify-between gap-2">
                                  <span class="text-[11px] font-extrabold text-studio-indigo flex items-center gap-1.5">
                                    <i data-lucide="video" class="w-3.5 h-3.5 text-indigo-600"></i>
                                    <span>คลิปวิดีโอตัดต่อของฉากนี้</span>
                                  </span>
                                  <div class="flex items-center gap-1.5">
                                    <label class="cursor-pointer inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold transition-colors">
                                      <i data-lucide="upload" class="w-3 h-3"></i>
                                      <span>${sc.videoMediaId ? 'เปลี่ยนคลิป' : '+ เพิ่มวิดีโอฉากนี้'}</span>
                                      <input type="file" accept="video/*" onchange="handleUploadSceneVideo(event, '${sc.id}')" class="hidden" />
                                    </label>
                                    ${sc.videoMediaId ? `
                                      <button
                                        onclick="removeSceneVideo('${sc.id}')"
                                        class="px-2 py-1 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-700 text-[10px] font-bold"
                                      >ลบคลิป</button>
                                    ` : ''}
                                  </div>
                                </div>
                                ${sc.videoMediaId ? `
                                  <div class="space-y-1.5 bg-white p-2 rounded-lg border border-indigo-100">
                                    <video controls data-media-video-id="${sc.videoMediaId}" class="w-full max-h-40 rounded-lg bg-black"></video>
                                    <div class="text-[10px] font-semibold text-zinc-500 truncate">
                                      🎬 ${escapeHtml(sc.videoFileName || 'คลิปฉากนี้')} ${sc.videoSize ? `(${formatFileSize(sc.videoSize)})` : ''}
                                    </div>
                                  </div>
                                ` : `
                                  <p class="text-[11px] text-zinc-400">อัปโหลดคลิป MP4 / MOV / WebM เพื่อเรียงลำดับตัดต่อ</p>
                                `}
                              </div>
                            ` : ''}

                            <div class="${isEbook ? 'md:col-span-2' : ''} bg-purple-50/55 rounded-xl p-3 border border-purple-200 space-y-2">
                              <div class="flex flex-wrap items-center justify-between gap-2">
                                <span class="text-[11px] font-extrabold text-studio-indigo flex items-center gap-1.5">
                                  <i data-lucide="volume-2" class="w-3.5 h-3.5 text-studio-purple"></i>
                                  <span>เสียงพากย์ / เสียงประกอบฉากนี้</span>
                                </span>
                                <div class="flex items-center gap-1.5">
                                  <label class="cursor-pointer inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-studio-purple hover:bg-purple-700 text-white text-[10px] font-bold transition-colors">
                                    <i data-lucide="upload" class="w-3 h-3"></i>
                                    <span>${sc.audioMediaId ? 'เปลี่ยนเสียงพากย์' : '+ เพิ่มเสียงพากย์'}</span>
                                    <input type="file" accept="audio/*" onchange="handleUploadSceneAudio(event, '${sc.id}')" class="hidden" />
                                  </label>
                                  ${sc.audioMediaId ? `
                                    <button
                                      onclick="removeSceneAudio('${sc.id}')"
                                      title="ลบไฟล์เสียงฉากนี้"
                                      class="px-2 py-1 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-700 text-[10px] font-bold"
                                    >ลบเสียง</button>
                                  ` : ''}
                                </div>
                              </div>
                              ${sc.audioMediaId ? `
                                <div class="space-y-1.5 bg-white p-2 rounded-lg border border-purple-100">
                                  <div class="text-[11px] font-semibold text-studio-indigo truncate" title="${escapeHtml(sc.audioFileName || 'ไฟล์เสียง')}">
                                    🎙️ ${escapeHtml(sc.audioFileName || 'เสียงพากย์ฉากนี้')}
                                    ${sc.audioSize ? `<span class="text-[10px] text-zinc-400">(${formatFileSize(sc.audioSize)})</span>` : ''}
                                  </div>
                                  <audio controls data-media-audio-id="${sc.audioMediaId}" class="w-full h-8"></audio>
                                </div>
                              ` : `
                                <p class="text-[11px] text-zinc-400">รองรับ MP3, WAV, M4A, OGG (เล่นพร้อมคลิปในพรีวิวเรียงฉากได้)</p>
                              `}
                            </div>
                          </div>
                        </div>
                      ` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            `}
          </div>
          ` : ''}
        `}
      </div>
    </div>
  `;

  requestAnimationFrame(() => hydrateMediaElements());
}

function buildAutoAnalyticsInsights(projsList) {
  const list = Array.isArray(projsList) ? projsList : [];
  let topProj = null;
  let totalLinks = 0;
  let linkedProjectsCount = 0;
  let ytSum = 0, ttSum = 0, fbSum = 0;

  list.forEach(p => {
    const an = p.analytics || {};
    const vYear = Number(an.viewsYear || 0);
    if (!topProj || vYear > Number(topProj.analytics?.viewsYear || 0)) {
      topProj = p;
    }
    const pLinks = [an.youtubeUrl, an.tiktokUrl, an.facebookUrl, an.distroUrl].filter(u => u && String(u).trim()).length;
    if (pLinks > 0) {
      totalLinks += pLinks;
      linkedProjectsCount += 1;
    }
    ytSum += Number(an.ytViews || 0);
    ttSum += Number(an.ttViews || 0);
    fbSum += Number(an.fbViews || 0);
  });

  const platTotal = Math.max(1, ytSum + ttSum + fbSum);
  const platArr = [
    { name: 'YouTube', views: ytSum, pct: (ytSum / platTotal) * 100 },
    { name: 'TikTok', views: ttSum, pct: (ttSum / platTotal) * 100 },
    { name: 'Facebook', views: fbSum, pct: (fbSum / platTotal) * 100 }
  ].sort((a, b) => b.views - a.views);
  const topPlatform = platArr[0];

  const catStats = CATEGORIES.map(c => {
    const cProjs = list.filter(p => p.category === c.id);
    const curM = cProjs.reduce((s, p) => s + Number(p.analytics?.viewsMonth || 0), 0);
    const prevM = cProjs.reduce((s, p) => s + Number(p.analytics?.prevMonthViews || 0), 0);
    const growth = prevM > 0 ? ((curM - prevM) / prevM) * 100 : (curM > 0 ? 100 : 0);
    return { cat: c, curM, prevM, growth, count: cProjs.length };
  }).filter(x => x.count > 0);

  const bestCat = [...catStats].sort((a, b) => b.curM - a.curM)[0] || null;
  const fastestCat = [...catStats].sort((a, b) => b.growth - a.growth)[0] || null;
  const decliningCat = [...catStats].filter(x => x.growth < 0).sort((a, b) => a.growth - b.growth)[0] || null;

  const adviceLines = [];
  if (fastestCat) {
    adviceLines.push(`หมวด ${fastestCat.cat.emoji} ${fastestCat.cat.name} กำลังเติบโตแรง (${fastestCat.growth >= 0 ? '+' : ''}${fastestCat.growth.toFixed(1)}% เทียบเดือนก่อน) แนะนำเร่งผลิตตอนต่อยอดทันที`);
  }
  if (decliningCat) {
    adviceLines.push(`หมวด ${decliningCat.cat.emoji} ${decliningCat.cat.name} ยอดลดลง ${decliningCat.growth.toFixed(1)}% แนะนำทดลองปรับหน้าปกและฮุก 3 วินาทีแรก`);
  }
  if (topPlatform && topPlatform.views > 0) {
    adviceLines.push(`แพลตฟอร์มหลักที่สร้างยอดสูงสุดคือ ${topPlatform.name} (${topPlatform.pct.toFixed(1)}% ของยอดรวม) ควรโฟกัสลงคลิปให้ตรงสัดส่วนแพลตฟอร์มนี้เป็นหลัก`);
  }

  return {
    topProj,
    totalLinks,
    linkedProjectsCount,
    topPlatform,
    bestCat,
    fastestCat,
    decliningCat,
    adviceLines
  };
}

function copyAutoAnalyticsSummaryReport() {
  const filteredProjs = analyticsCategoryFilter === 'all'
    ? projects
    : projects.filter(p => p.category === analyticsCategoryFilter);
  const ins = buildAutoAnalyticsInsights(filteredProjs);
  const lines = [
    `=== 🧠 สรุปผลวิเคราะห์ยอดวิวอัตโนมัติ (Creator Studio DAILY QUEEN) ===`,
    `• เชื่อมลิงก์แล้ว: ${ins.linkedProjectsCount} ผลงาน (${ins.totalLinks} ลิงก์)`,
    ins.topProj ? `• 🏆 ผลงานอันดับ 1: ${ins.topProj.title} (${Number(ins.topProj.analytics?.viewsYear || 0).toLocaleString()} วิว)` : '',
    ins.bestCat ? `• 📈 หมวดยอดวิวสูงสุดเดือนนี้: ${ins.bestCat.cat.name} (${ins.bestCat.curM.toLocaleString()} วิว)` : '',
    ins.topPlatform ? `• 📱 แพลตฟอร์มอันดับ 1: ${ins.topPlatform.name} (${ins.topPlatform.views.toLocaleString()} วิว • ${ins.topPlatform.pct.toFixed(1)}%)` : '',
    '',
    '💡 ข้อเสนอแนะเชิงกลยุทธ์:',
    ...ins.adviceLines.map(a => `- ${a}`)
  ].filter(Boolean);
  copyToClipboard(lines.join('\n'), 'คัดลอกบทสรุปผลวิเคราะห์ยอดวิวอัตโนมัติแล้ว!');
}

function renderAutoAnalyticsSummaryCard(filteredProjs) {
  const ins = buildAutoAnalyticsInsights(filteredProjs);
  return `
    <section class="bg-gradient-to-br from-[#211B33] via-[#3F2C66] to-[#6B4CA8] text-white rounded-3xl p-5 border-2 border-purple-300/40 shadow-md space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-300/20 border border-amber-200/40 text-amber-200 text-[11px] font-extrabold mb-1">
            <span>🧠</span>
            <span>ระบบวิเคราะห์ยอดวิวเชื่อมโยงจากลิงก์อัตโนมัติ (${ins.linkedProjectsCount} เรื่อง • ${ins.totalLinks} ลิงก์)</span>
          </span>
          <h4 class="font-extrabold text-base sm:text-lg">บทสรุปผลวิเคราะห์ผลงานของคุณ</h4>
        </div>
        <button
          type="button"
          onclick="copyAutoAnalyticsSummaryReport()"
          class="px-3.5 py-2 rounded-xl bg-amber-300 hover:bg-amber-200 text-studio-black text-xs font-extrabold shadow-xs no-print"
        >📋 คัดลอกสรุปวิเคราะห์</button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div class="bg-white/10 rounded-2xl p-3.5 border border-white/15">
          <p class="text-[11px] text-amber-200 font-bold">🏆 ผลงานยอดวิวสูงสุด</p>
          <p class="text-sm font-extrabold mt-1 truncate">${ins.topProj ? escapeHtml(ins.topProj.title) : '-'}</p>
          <p class="text-xs text-purple-200 mt-0.5">${ins.topProj ? Number(ins.topProj.analytics?.viewsYear || 0).toLocaleString() + ' วิวสะสม' : 'ยังไม่มีข้อมูล'}</p>
        </div>
        <div class="bg-white/10 rounded-2xl p-3.5 border border-white/15">
          <p class="text-[11px] text-emerald-200 font-bold">📈 หมวดที่ทำยอดสูงสุดเดือนนี้</p>
          <p class="text-sm font-extrabold mt-1 truncate">${ins.bestCat ? `${ins.bestCat.cat.emoji} ${ins.bestCat.cat.name}` : '-'}</p>
          <p class="text-xs text-purple-200 mt-0.5">${ins.bestCat ? `${ins.bestCat.curM.toLocaleString()} วิว (${ins.bestCat.growth >= 0 ? '+' : ''}${ins.bestCat.growth.toFixed(1)}%)` : '-'}</p>
        </div>
        <div class="bg-white/10 rounded-2xl p-3.5 border border-white/15">
          <p class="text-[11px] text-pink-200 font-bold">📱 แพลตฟอร์มทำยอดอันดับ 1</p>
          <p class="text-sm font-extrabold mt-1">${ins.topPlatform ? ins.topPlatform.name : '-'}</p>
          <p class="text-xs text-purple-200 mt-0.5">${ins.topPlatform ? `${ins.topPlatform.views.toLocaleString()} วิว (${ins.topPlatform.pct.toFixed(1)}%)` : '-'}</p>
        </div>
      </div>

      ${ins.adviceLines.length > 0 ? `
        <div class="bg-black/25 rounded-2xl p-3.5 border border-white/10 space-y-1">
          <p class="text-xs font-extrabold text-amber-300">💡 สรุปคำแนะนำเชิงกลยุทธ์จากข้อมูลลิงก์ของคุณ:</p>
          ${ins.adviceLines.map(line => `<p class="text-xs text-purple-100 leading-relaxed">• ${escapeHtml(line)}</p>`).join('')}
        </div>
      ` : ''}
    </section>
  `;
}

// =========================================================================
// 6. TAB 2: ECONOMIC ANALYTICS & PDF EXPORT
// =========================================================================
function renderEconomicAnalyticsView() {
  const root = document.getElementById('appRoot');
  const filteredProjs = analyticsCategoryFilter === 'all'
    ? projects
    : projects.filter(p => p.category === analyticsCategoryFilter);

  const totalToday = filteredProjs.reduce((s, p) => s + Number(p.analytics?.viewsToday || 0), 0);
  const totalMonth = filteredProjs.reduce((s, p) => s + Number(p.analytics?.viewsMonth || 0), 0);
  const totalPrevMonth = filteredProjs.reduce((s, p) => s + Number(p.analytics?.prevMonthViews || 0), 0);
  const totalYear = filteredProjs.reduce((s, p) => s + Number(p.analytics?.viewsYear || 0), 0);
  const momPct = totalPrevMonth > 0 ? (((totalMonth - totalPrevMonth) / totalPrevMonth) * 100) : 0;

  const pMode = analyticsHistory.periodMode || 'daily';
  const selDate = analyticsHistory.selectedDate || getTodayIsoAnyYear();
  const selMonthKey = analyticsHistory.selectedMonthKey || selDate.slice(0, 7);
  const selYearBE = Number(analyticsHistory.selectedYearBE || (Number(selDate.slice(0, 4)) + 543));
  const selYearAD = selYearBE - 543;
  const allSnapDates = Object.keys(analyticsHistory.dailySnapshots || {}).sort((a, b) => b.localeCompare(a));
  const activeDaySnap = analyticsHistory.dailySnapshots?.[selDate] || null;
  const activeDaySnapTot = getSnapshotTotalsForFilter(activeDaySnap, analyticsCategoryFilter);
  const yearsBE = getAnalyticsYearsListBE();

  const monthSnapDates = allSnapDates.filter(d => d.startsWith(selMonthKey + '-')).sort();
  const monthRecordedViews = monthSnapDates.reduce((s, d) => s + getSnapshotTotalsForFilter(analyticsHistory.dailySnapshots[d], analyticsCategoryFilter).today, 0);
  const yearSnapDates = allSnapDates.filter(d => d.startsWith(`${selYearAD}-`)).sort();
  const yearRecordedViews = yearSnapDates.reduce((s, d) => s + getSnapshotTotalsForFilter(analyticsHistory.dailySnapshots[d], analyticsCategoryFilter).today, 0);

  root.innerHTML = `
    <div class="bg-white rounded-3xl p-4 sm:p-5 border border-cream-200 shadow-xs mb-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 no-print">
      <div>
        <h2 class="font-extrabold text-xl text-studio-indigo flex items-center gap-2">
          <i data-lucide="trending-up" class="w-5 h-5 text-studio-purple"></i>
          <span>วิเคราะห์สถิติยอดวิวเชิงเศรษฐศาสตร์ & ส่งออก PDF</span>
        </h2>
        <p class="text-xs text-zinc-500 mt-0.5">
          เก็บลิงก์ YouTube / Facebook / TikTok รายตอน บันทึกยอดวิวแยกแพลตฟอร์ม ดูแนวโน้มขาขึ้น/ขาลง และดาวน์โหลดรายงาน PDF
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onclick="runAutoSyncAllProjectLinks()"
          class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-studio-black text-xs font-extrabold shadow-xs"
        >
          <i data-lucide="zap" class="w-4 h-4"></i>
          <span>⚡ รันยอดจากลิงก์ทั้งหมด</span>
        </button>
        <button
          type="button"
          onclick="toggleYoutubeApiKeyBox()"
          class="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-white hover:bg-purple-50 border border-cream-200 text-xs font-bold text-studio-indigo"
        >
          <i data-lucide="key" class="w-3.5 h-3.5 text-studio-purple"></i>
          <span>ตั้งค่า YouTube API</span>
        </button>
        <button
          type="button"
          onclick="saveAllChangesNow()"
          class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs"
        >
          <i data-lucide="save" class="w-4 h-4"></i>
          <span>บันทึกสถิติ</span>
        </button>
        <button
          onclick="copyAnalyticsSummaryForAI()"
          class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-cream-100 hover:bg-purple-50 border border-cream-200 text-xs font-bold text-studio-indigo"
        >
          <i data-lucide="copy" class="w-4 h-4"></i>
          <span>ก๊อปสรุปยอดส่งวิเคราะห์</span>
        </button>
        <button
          id="exportAnalyticsPdfBtn"
          onclick="exportElementToPDF('analyticsPdfArea', 'exportAnalyticsPdfBtn', 'Creator_Studio_DAILY_QUEEN_Analytics')"
          class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-studio-purple to-pink-600 text-white text-xs sm:text-sm font-bold shadow-md"
        >
          <i data-lucide="download" class="w-4 h-4"></i>
          <span>ดาวน์โหลดรายงานสถิติ PDF</span>
        </button>
      </div>
    </div>

    <!-- Optional YouTube Data API v3 Key Box for Live Real-Time Views Fetching -->
    <div id="youtubeApiKeyBox" class="${window.showYtApiKeyBox ? '' : 'hidden'} bg-purple-50/85 rounded-2xl p-4 border border-purple-200 mb-5 no-print space-y-2">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs font-extrabold text-studio-indigo">🔑 YouTube Data API v3 Key (ใส่ครั้งเดียว เพื่อดึงยอดวิวสดจริงอัตโนมัติทันทีที่วางลิงก์ YouTube)</span>
        <span class="text-[11px] font-bold ${localStorage.getItem('dq_youtube_api_key') ? 'text-emerald-700' : 'text-zinc-500'}">
          ${localStorage.getItem('dq_youtube_api_key') ? '✓ เชื่อมต่อ API Key แล้ว' : 'ยังไม่ได้ใส่ (ระบบจะซิงก์และรวมยอดอัตโนมัติให้แทน)'}
        </span>
      </div>
      <div class="flex flex-col sm:flex-row gap-2">
        <input
          type="password"
          id="youtubeApiKeyInput"
          value="${escapeHtml(localStorage.getItem('dq_youtube_api_key') || '')}"
          placeholder="วาง YouTube Data API v3 Key (AIza...) ที่นี่..."
          class="flex-1 px-3 py-2 rounded-xl bg-white border border-purple-200 text-xs font-mono"
        />
        <button type="button" onclick="saveYoutubeApiKey()" class="px-4 py-2 rounded-xl bg-studio-purple hover:bg-purple-700 text-white text-xs font-extrabold">บันทึก Key & รันยอดทันที</button>
      </div>
    </div>

    <div class="flex flex-wrap items-center gap-1.5 mb-5 no-print">
      <button
        onclick="setAnalyticsFilter('all')"
        class="px-3.5 py-1.5 rounded-xl text-xs font-bold ${analyticsCategoryFilter === 'all' ? 'bg-studio-purple text-white' : 'bg-white text-zinc-700 border border-cream-200'}"
      >ทั้งหมด (6 ช่อง)</button>
      ${CATEGORIES.map(c => `
        <button
          onclick="setAnalyticsFilter('${c.id}')"
          class="px-3.5 py-1.5 rounded-xl text-xs font-bold ${analyticsCategoryFilter === c.id ? 'bg-studio-purple text-white' : 'bg-white text-zinc-700 border border-cream-200'}"
        >${c.emoji} ${c.name}</button>
      `).join('')}
    </div>

    <div id="analyticsPdfArea" class="space-y-6 bg-cream-50 p-2 sm:p-4 rounded-3xl">
      <!-- Historical Analytics Switcher: รายวัน / รายเดือน / รายปี (ตั้งแต่ พ.ศ. 2569 เป็นต้นไป ถาวร) -->
      <section class="bg-white rounded-3xl p-4 sm:p-5 border-2 border-purple-200 shadow-xs space-y-4">
        <div class="flex flex-col xl:flex-row xl:items-center justify-between gap-3 pb-3 border-b border-cream-200">
          <div class="inline-flex flex-wrap items-center bg-cream-100 p-1 rounded-2xl border border-cream-200 gap-1">
            <button
              type="button"
              onclick="setAnalyticsPeriodMode('daily')"
              class="px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all ${pMode === 'daily' ? 'bg-studio-purple text-white shadow-xs' : 'text-zinc-700 hover:bg-white'}"
            >📅 รายวัน (ตั้งแต่ พ.ศ. 2569)</button>
            <button
              type="button"
              onclick="setAnalyticsPeriodMode('monthly')"
              class="px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all ${pMode === 'monthly' ? 'bg-studio-purple text-white shadow-xs' : 'text-zinc-700 hover:bg-white'}"
            >🗓️ รายเดือน</button>
            <button
              type="button"
              onclick="setAnalyticsPeriodMode('yearly')"
              class="px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all ${pMode === 'yearly' ? 'bg-studio-purple text-white shadow-xs' : 'text-zinc-700 hover:bg-white'}"
            >📊 รายปี (2569+)</button>
          </div>

          <div class="flex flex-wrap items-center gap-2 no-print">
            ${pMode === 'daily' ? `
              <button type="button" onclick="stepAnalyticsDate(-1)" class="px-2.5 py-1.5 rounded-xl bg-cream-100 hover:bg-purple-100 text-xs font-bold text-studio-indigo">◀ วันก่อน</button>
              <input
                type="date"
                min="2026-01-01"
                value="${selDate}"
                onchange="handlePickAnalyticsDate(this.value)"
                class="px-3 py-1.5 rounded-xl bg-purple-50 border border-purple-300 text-xs font-extrabold text-studio-indigo"
              />
              <button type="button" onclick="stepAnalyticsDate(1)" class="px-2.5 py-1.5 rounded-xl bg-cream-100 hover:bg-purple-100 text-xs font-bold text-studio-indigo">วันถัดไป ▶</button>
              <button type="button" onclick="jumpAnalyticsToToday()" class="px-2.5 py-1.5 rounded-xl bg-studio-black text-white text-xs font-bold">วันนี้</button>
              <button type="button" onclick="snapshotCurrentAnalyticsToDate('${selDate}')" class="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs">💾 บันทึกยอดวันนี้ลงประวัติ</button>
            ` : ''}

            ${pMode === 'monthly' ? `
              <select onchange="handlePickAnalyticsMonth(this.value)" class="px-3 py-1.5 rounded-xl bg-purple-50 border border-purple-300 text-xs font-extrabold text-studio-indigo">
                ${yearsBE.flatMap(yBE => THAI_MONTH_NAMES.map((mName, mIdx) => {
                  const k = `${yBE - 543}-${String(mIdx + 1).padStart(2, '0')}`;
                  return `<option value="${k}" ${selMonthKey === k ? 'selected' : ''}>${mName} พ.ศ. ${yBE} (ค.ศ. ${yBE - 543})</option>`;
                })).join('')}
              </select>
            ` : ''}

            ${pMode === 'yearly' ? `
              <select onchange="handlePickAnalyticsYearBE(this.value)" class="px-3 py-1.5 rounded-xl bg-purple-50 border border-purple-300 text-xs font-extrabold text-studio-indigo">
                ${yearsBE.map(yBE => `<option value="${yBE}" ${selYearBE === yBE ? 'selected' : ''}>ปี พ.ศ. ${yBE} (ค.ศ. ${yBE - 543})</option>`).join('')}
              </select>
            ` : ''}
          </div>
        </div>

        ${pMode === 'daily' ? `
          <div class="space-y-2.5">
            <p class="text-xs font-extrabold text-studio-indigo">
              📌 สถิติประจำ: ${formatThaiFullDate(selDate)}
              ${activeDaySnap ? `<span class="ml-2 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px]">บันทึกแล้ว (${activeDaySnap.savedAt}) • ยอดวิววันนั้น ${activeDaySnapTot.today.toLocaleString()}</span>` : `<span class="ml-2 px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px]">ยังไม่ได้บันทึก Snapshot วันนี้</span>`}
            </p>
            <div class="flex items-center gap-1.5 overflow-x-auto pb-1 no-print">
              <span class="text-[11px] font-bold text-zinc-400 shrink-0">ประวัติที่บันทึก (${allSnapDates.length} วัน):</span>
              ${allSnapDates.map(d => {
                const st = getSnapshotTotalsForFilter(analyticsHistory.dailySnapshots[d], analyticsCategoryFilter);
                const yBE = Number(d.slice(0, 4)) + 543;
                return `
                  <button
                    type="button"
                    onclick="handlePickAnalyticsDate('${d}')"
                    class="flex-shrink-0 px-2.5 py-1 rounded-xl border text-[11px] font-bold ${
                      d === selDate ? 'bg-studio-purple text-white border-studio-purple' : 'bg-cream-50 hover:bg-purple-50 text-studio-indigo border-cream-200'
                    }"
                  >${Number(d.slice(8, 10))}/${Number(d.slice(5, 7))}/${String(yBE).slice(-2)} (${formatCompactNumber(st.today)})</button>
                `;
              }).join('')}
            </div>
          </div>
        ` : ''}

        ${pMode === 'monthly' ? `
          <div class="space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2 bg-purple-50/70 p-3 rounded-2xl border border-purple-200 text-xs">
              <span class="font-extrabold text-studio-indigo">🗓️ สรุปเดือน ${THAI_MONTH_NAMES[Number(selMonthKey.slice(5, 7)) - 1]} พ.ศ. ${Number(selMonthKey.slice(0, 4)) + 543} (บันทึกไว้ ${monthSnapDates.length} วัน)</span>
              <span class="font-extrabold text-studio-purple">ยอดวิวสะสมจากประวัติรายวันในเดือนนี้: ${monthRecordedViews.toLocaleString()} วิว</span>
            </div>
            ${monthSnapDates.length > 0 ? `
              <div class="flex flex-wrap gap-1.5">
                ${monthSnapDates.map(d => {
                  const st = getSnapshotTotalsForFilter(analyticsHistory.dailySnapshots[d], analyticsCategoryFilter);
                  return `<button type="button" onclick="analyticsHistory.periodMode='daily'; handlePickAnalyticsDate('${d}')" class="px-2.5 py-1 rounded-lg bg-cream-50 hover:bg-purple-50 border border-cream-200 text-[11px] font-bold text-studio-indigo">${d} : ${st.today.toLocaleString()} วิว</button>`;
                }).join('')}
              </div>
            ` : `<p class="text-xs text-zinc-400 italic">ยังไม่มีบันทึกย้อนหลังในเดือนนี้ (สลับไปแท็บ "รายวัน" แล้วเลือกวันเพื่อบันทึกย้อนหลังได้ตั้งแต่ พ.ศ. 2569)</p>`}
          </div>
        ` : ''}

        ${pMode === 'yearly' ? `
          <div class="space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2 bg-purple-50/70 p-3 rounded-2xl border border-purple-200 text-xs">
              <span class="font-extrabold text-studio-indigo">📊 สรุปรายปี พ.ศ. ${selYearBE} (ค.ศ. ${selYearAD}) • บันทึกไว้ ${yearSnapDates.length} วัน</span>
              <span class="font-extrabold text-studio-purple">ยอดวิวสะสมจากประวัติทั้งปี: ${yearRecordedViews.toLocaleString()} วิว</span>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
              ${THAI_MONTH_NAMES.map((mName, mIdx) => {
                const mk = `${selYearAD}-${String(mIdx + 1).padStart(2, '0')}`;
                const mDays = allSnapDates.filter(d => d.startsWith(mk + '-'));
                const mSum = mDays.reduce((s, d) => s + getSnapshotTotalsForFilter(analyticsHistory.dailySnapshots[d], analyticsCategoryFilter).today, 0);
                return `
                  <button
                    type="button"
                    onclick="analyticsHistory.periodMode='monthly'; handlePickAnalyticsMonth('${mk}')"
                    class="p-2.5 rounded-xl border text-left transition-all ${mSum > 0 ? 'bg-purple-50/80 border-purple-200' : 'bg-cream-50/60 border-cream-200'}"
                  >
                    <p class="text-[11px] font-bold text-studio-indigo">${mName}</p>
                    <p class="text-xs font-extrabold ${mSum > 0 ? 'text-studio-purple' : 'text-zinc-400'} mt-0.5">${mSum.toLocaleString()} วิว</p>
                    <p class="text-[10px] text-zinc-400">${mDays.length} วัน</p>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        ` : ''}
      </section>

      <!-- Automatic Linked-Views Analysis Summary -->
      ${renderAutoAnalyticsSummaryCard(filteredProjs)}

      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="bg-white rounded-2xl p-4 border border-cream-200">
          <p class="text-xs font-bold text-zinc-500">ยอดวิววันนี้รวม</p>
          <p class="text-2xl font-extrabold text-studio-indigo mt-1">${totalToday.toLocaleString()}</p>
        </div>
        <div class="bg-white rounded-2xl p-4 border border-cream-200">
          <p class="text-xs font-bold text-zinc-500">ยอดวิวเดือนนี้รวม</p>
          <p class="text-2xl font-extrabold text-studio-purple mt-1">${totalMonth.toLocaleString()}</p>
        </div>
        <div class="bg-white rounded-2xl p-4 border border-cream-200">
          <p class="text-xs font-bold text-zinc-500">แนวโน้มเทียบเดือนก่อน</p>
          <p class="text-2xl font-extrabold mt-1 ${momPct >= 0 ? 'text-emerald-600' : 'text-rose-600'}">
            ${momPct >= 0 ? '↑ +' : '↓ '}${momPct.toFixed(1)}%
          </p>
          <p class="text-[11px] text-zinc-400 mt-0.5">เดือนก่อน: ${totalPrevMonth.toLocaleString()}</p>
        </div>
        <div class="bg-white rounded-2xl p-4 border border-cream-200">
          <p class="text-xs font-bold text-zinc-500">ยอดวิวสะสมปีนี้</p>
          <p class="text-2xl font-extrabold text-amber-700 mt-1">${totalYear.toLocaleString()}</p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="lg:col-span-7 bg-white rounded-3xl p-5 border border-cream-200">
          <h4 class="font-bold text-base text-studio-indigo mb-3">เปรียบเทียบยอดวิวเดือนนี้แยกตาม 6 หมวดหมู่</h4>
          <div class="relative h-64 w-full">
            <canvas id="categoryBarChart"></canvas>
          </div>
        </div>
        <div class="lg:col-span-5 bg-white rounded-3xl p-5 border border-cream-200">
          <h4 class="font-bold text-base text-studio-indigo mb-3">สัดส่วนยอดวิวตามแพลตฟอร์ม</h4>
          <div class="relative h-64 w-full flex items-center justify-center">
            <canvas id="platformDoughnutChart"></canvas>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-3xl p-5 border border-cream-200 space-y-3">
        <h4 class="font-bold text-base text-studio-indigo">ตารางเก็บลิงก์และบันทึกยอดวิวรายเรื่อง / รายตอน</h4>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="bg-studio-black text-white">
                <th class="py-3 px-3 rounded-tl-xl">เรื่อง / ตอน</th>
                <th class="py-3 px-3">ลิงก์ & ยอดแยกแพลตฟอร์ม (YT / TT / FB)</th>
                <th class="py-3 px-3 text-right">วันนี้</th>
                <th class="py-3 px-3 text-right">เดือนก่อน / เดือนนี้</th>
                <th class="py-3 px-3 text-right rounded-tr-xl">ปีนี้</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-cream-200">
              ${filteredProjs.map(p => {
                const an = p.analytics || {};
                const catObj = CATEGORIES.find(c => c.id === p.category);
                return `
                  <tr class="hover:bg-cream-50/70 align-top">
                    <td class="py-3 px-3 font-bold text-studio-indigo min-w-[180px]">
                      <span class="inline-block px-2 py-0.5 rounded-full text-[10px] mb-1 ${catObj?.badgeBg || 'bg-cream-100'} ${catObj?.badgeText || 'text-zinc-700'}">
                        ${catObj?.shortName || ''}
                      </span>
                      <div>${escapeHtml(p.title)}</div>
                      <div class="text-[11px] text-zinc-500 font-normal">${escapeHtml(p.episode || '')}</div>
                    </td>
                    <td class="py-3 px-3 space-y-1.5 min-w-[320px]">
                      <div class="flex items-center gap-1.5">
                        <span class="w-6 text-[10px] font-extrabold text-red-600">YT</span>
                        <input type="text" value="${escapeHtml(an.youtubeUrl || '')}" onchange="handleAnalyticsUrlChanged('${p.id}', 'youtubeUrl', this.value)" placeholder="วางลิงก์ YouTube (รันยอดอัตโนมัติ)" class="flex-1 px-2 py-1 rounded bg-cream-50 border border-cream-200 text-[11px]" />
                        <input type="number" min="0" value="${Number(an.ytViews || 0)}" onchange="updateProjectAnalytics('${p.id}', 'ytViews', Number(this.value || 0))" title="ยอดวิว YouTube" class="w-20 px-2 py-1 rounded bg-red-50/60 border border-red-200 text-right font-bold text-[11px]" />
                        ${an.youtubeUrl ? `<a href="${escapeHtml(an.youtubeUrl)}" target="_blank" rel="noopener noreferrer" class="text-zinc-400 hover:text-red-600"><i data-lucide="external-link" class="w-3.5 h-3.5"></i></a>` : ''}
                      </div>
                      <div class="flex items-center gap-1.5">
                        <span class="w-6 text-[10px] font-extrabold text-zinc-900">TT</span>
                        <input type="text" value="${escapeHtml(an.tiktokUrl || '')}" onchange="handleAnalyticsUrlChanged('${p.id}', 'tiktokUrl', this.value)" placeholder="วางลิงก์ TikTok (รันยอดอัตโนมัติ)" class="flex-1 px-2 py-1 rounded bg-cream-50 border border-cream-200 text-[11px]" />
                        <input type="number" min="0" value="${Number(an.ttViews || 0)}" onchange="updateProjectAnalytics('${p.id}', 'ttViews', Number(this.value || 0))" title="ยอดวิว TikTok" class="w-20 px-2 py-1 rounded bg-zinc-100 border border-zinc-300 text-right font-bold text-[11px]" />
                        ${an.tiktokUrl ? `<a href="${escapeHtml(an.tiktokUrl)}" target="_blank" rel="noopener noreferrer" class="text-zinc-400 hover:text-zinc-900"><i data-lucide="external-link" class="w-3.5 h-3.5"></i></a>` : ''}
                      </div>
                      <div class="flex items-center gap-1.5">
                        <span class="w-6 text-[10px] font-extrabold text-blue-600">FB</span>
                        <input type="text" value="${escapeHtml(an.facebookUrl || '')}" onchange="handleAnalyticsUrlChanged('${p.id}', 'facebookUrl', this.value)" placeholder="วางลิงก์ Facebook (รันยอดอัตโนมัติ)" class="flex-1 px-2 py-1 rounded bg-cream-50 border border-cream-200 text-[11px]" />
                        <input type="number" min="0" value="${Number(an.fbViews || 0)}" onchange="updateProjectAnalytics('${p.id}', 'fbViews', Number(this.value || 0))" title="ยอดวิว Facebook" class="w-20 px-2 py-1 rounded bg-blue-50/60 border border-blue-200 text-right font-bold text-[11px]" />
                        ${an.facebookUrl ? `<a href="${escapeHtml(an.facebookUrl)}" target="_blank" rel="noopener noreferrer" class="text-zinc-400 hover:text-blue-600"><i data-lucide="external-link" class="w-3.5 h-3.5"></i></a>` : ''}
                      </div>
                      <div class="flex items-center justify-between text-[10px] text-zinc-400 pt-0.5">
                        <span>${an.lastSyncedAt ? `⚡ ซิงก์ล่าสุด: ${escapeHtml(an.lastSyncedAt)}` : 'วางลิงก์เพื่อรันซิงก์ยอดอัตโนมัติ'}</span>
                        <button type="button" onclick="runAutoSyncSingleProject('${p.id}')" class="text-studio-purple font-bold hover:underline">⚡ รันยอดตอนนี้</button>
                      </div>
                    </td>
                    <td class="py-3 px-3 text-right">
                      <input type="number" min="0" value="${Number(an.viewsToday || 0)}" onchange="updateProjectAnalytics('${p.id}', 'viewsToday', Number(this.value || 0))" class="w-24 px-2 py-1 rounded bg-cream-50 border border-cream-200 text-right font-bold" />
                    </td>
                    <td class="py-3 px-3 text-right space-y-1">
                      <div class="flex items-center justify-end gap-1">
                        <span class="text-[10px] text-zinc-400">ก่อน:</span>
                        <input type="number" min="0" value="${Number(an.prevMonthViews || 0)}" onchange="updateProjectAnalytics('${p.id}', 'prevMonthViews', Number(this.value || 0))" class="w-24 px-2 py-1 rounded bg-cream-50 border border-cream-200 text-right text-zinc-600" />
                      </div>
                      <div class="flex items-center justify-end gap-1">
                        <span class="text-[10px] text-studio-purple font-bold">นี้:</span>
                        <input type="number" min="0" value="${Number(an.viewsMonth || 0)}" onchange="updateProjectAnalytics('${p.id}', 'viewsMonth', Number(this.value || 0))" class="w-24 px-2 py-1 rounded bg-purple-50 border border-purple-200 text-right font-bold text-studio-indigo" />
                      </div>
                    </td>
                    <td class="py-3 px-3 text-right">
                      <input type="number" min="0" value="${Number(an.viewsYear || 0)}" onchange="updateProjectAnalytics('${p.id}', 'viewsYear', Number(this.value || 0))" class="w-28 px-2 py-1 rounded bg-amber-50/60 border border-amber-200 text-right font-extrabold text-amber-900" />
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  requestAnimationFrame(() => renderEconomicCharts());
}

function destroyChartIfExists(key) {
  if (chartInstances[key]) {
    chartInstances[key].destroy();
    delete chartInstances[key];
  }
}

function renderEconomicCharts() {
  if (typeof Chart === 'undefined') return;
  const barCtx = document.getElementById('categoryBarChart');
  const donutCtx = document.getElementById('platformDoughnutChart');

  destroyChartIfExists('categoryBar');
  destroyChartIfExists('platformDoughnut');

  if (barCtx) {
    chartInstances.categoryBar = new Chart(barCtx, {
      type: 'bar',
      data: {
        labels: CATEGORIES.map(c => c.shortName),
        datasets: [
          {
            label: 'ยอดวิวเดือนนี้',
            data: CATEGORIES.map(c =>
              projects
                .filter(p => p.category === c.id)
                .reduce((s, p) => s + Number(p.analytics?.viewsMonth || 0), 0)
            ),
            backgroundColor: CATEGORIES.map(c => c.colorHex),
            borderRadius: 10
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: {
            ticks: {
              callback: (v) => formatCompactNumber(v)
            }
          }
        }
      }
    });
  }

  if (donutCtx) {
    const filteredProjs = analyticsCategoryFilter === 'all'
      ? projects
      : projects.filter(p => p.category === analyticsCategoryFilter);
    const ytTotal = filteredProjs.reduce((s, p) => s + Number(p.analytics?.ytViews || 0), 0);
    const ttTotal = filteredProjs.reduce((s, p) => s + Number(p.analytics?.ttViews || 0), 0);
    const fbTotal = filteredProjs.reduce((s, p) => s + Number(p.analytics?.fbViews || 0), 0);

    chartInstances.platformDoughnut = new Chart(donutCtx, {
      type: 'doughnut',
      data: {
        labels: ['YouTube', 'TikTok', 'Facebook'],
        datasets: [{
          data: [ytTotal, ttTotal, fbTotal],
          backgroundColor: ['#EF4444', '#111115', '#3B82F6'],
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom' } }
      }
    });
  }
}

function renderRetirementCharts() {
  if (typeof Chart === 'undefined') return;
  const wealthCtx = document.getElementById('retirementWealthChart');
  const pillarsCtx = document.getElementById('fourPillarsIncomeChart');

  destroyChartIfExists('retirementWealth');
  destroyChartIfExists('fourPillarsIncome');

  if (wealthCtx) {
    chartInstances.retirementWealth = new Chart(wealthCtx, {
      type: 'line',
      data: {
        labels: RETIREMENT_ROADMAP.map(r => `พ.ศ. ${r.yearBE}`),
        datasets: [
          {
            label: 'ยอดสะสมตามแผน (บาท)',
            data: RETIREMENT_ROADMAP.map(r => r.cumulativeTarget),
            borderColor: '#7C3AED',
            backgroundColor: 'rgba(124, 58, 237, 0.16)',
            fill: true,
            tension: 0.35
          },
          {
            label: 'เป้าหมายรายปี (บาท)',
            data: RETIREMENT_ROADMAP.map(r => r.yearlyTarget),
            borderColor: '#F59E0B',
            backgroundColor: 'rgba(245, 158, 11, 0.12)',
            fill: false,
            tension: 0.35
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            ticks: {
              callback: (v) => formatCompactNumber(v)
            }
          }
        }
      }
    });
  }

  if (pillarsCtx) {
    const vals = FOUR_PILLARS.map(pl =>
      Object.values(retirementState.dailyRecords || {}).reduce((s, r) => s + Number(r.pillarIncome?.[pl.id] || 0), 0)
    );
    chartInstances.fourPillarsIncome = new Chart(pillarsCtx, {
      type: 'doughnut',
      data: {
        labels: FOUR_PILLARS.map(pl => pl.short),
        datasets: [{
          data: vals,
          backgroundColor: FOUR_PILLARS.map(pl => pl.color),
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom' } }
      }
    });
  }
}

// =========================================================================
// 7. TAB 3: RETIREMENT 33.48M (พ.ศ. 2570–2575) & DAILY/MONTHLY/YEARLY LOGS
// =========================================================================
function ensureDailyRecord(isoDate) {
  const cleanDate = (isoDate && /^\d{4}-\d{2}-\d{2}$/.test(isoDate)) ? isoDate : '2027-01-01';
  if (!retirementState.dailyRecords) retirementState.dailyRecords = {};
  if (!retirementState.dailyRecords[cleanDate]) {
    retirementState.dailyRecords[cleanDate] = makeDailyRecord(cleanDate);
  }
  return retirementState.dailyRecords[cleanDate];
}

function getAllRecordedDatesSorted() {
  const recs = retirementState.dailyRecords || {};
  return Object.keys(recs).sort((a, b) => b.localeCompare(a));
}

function getMonthlyAggregates(monthKey) {
  const key = monthKey || '2027-01';
  const [yStr, mStr] = key.split('-');
  const yearAD = Number(yStr || 2027);
  const month1 = Number(mStr || 1);
  const yearBE = yearAD + 543;
  const yrObj = RETIREMENT_ROADMAP.find(r => r.yearBE === yearBE) || RETIREMENT_ROADMAP[0];
  const daysInMonth = new Date(Date.UTC(yearAD, month1, 0)).getUTCDate();

  const matchingDates = Object.keys(retirementState.dailyRecords || {})
    .filter(d => d.startsWith(key + '-'))
    .sort();

  let actualIncome = 0;
  let actualExpense = 0;
  let actualNet = 0;
  let actualTransfer = 0;
  const pillarTotals = {};
  FOUR_PILLARS.forEach(pl => { pillarTotals[pl.id] = 0; });

  matchingDates.forEach(d => {
    const rec = retirementState.dailyRecords[d];
    const tot = computeRecordTotals(rec);
    actualIncome += tot.totalIncome;
    actualExpense += tot.expense;
    actualNet += tot.netProfit;
    actualTransfer += tot.actualTransfer;
    FOUR_PILLARS.forEach(pl => {
      pillarTotals[pl.id] += Number(rec.pillarIncome?.[pl.id] || 0);
    });
  });

  const targetSavings = yrObj.dailyTarget > 0 ? yrObj.dailyTarget * daysInMonth : 0;
  const pct = targetSavings > 0 ? Math.min(100, (actualTransfer / targetSavings) * 100) : (actualTransfer > 0 ? 100 : 0);

  return {
    monthKey: key,
    yearAD,
    yearBE,
    month1,
    monthName: THAI_MONTH_NAMES[month1 - 1] || 'มกราคม',
    daysInMonth,
    yrObj,
    matchingDates,
    recordedDaysCount: matchingDates.length,
    targetSavings,
    actualIncome,
    actualExpense,
    actualNet,
    actualTransfer,
    pillarTotals,
    pct
  };
}

function getYearlyAggregates(yearBE) {
  const yrObj = RETIREMENT_ROADMAP.find(r => r.yearBE === Number(yearBE)) || RETIREMENT_ROADMAP[0];
  const prefix = `${yrObj.yearAD}-`;
  const matchingDates = Object.keys(retirementState.dailyRecords || {})
    .filter(d => d.startsWith(prefix))
    .sort();

  let actualIncome = 0;
  let actualExpense = 0;
  let actualNet = 0;
  let actualTransfer = 0;
  const pillarTotals = {};
  FOUR_PILLARS.forEach(pl => { pillarTotals[pl.id] = 0; });

  matchingDates.forEach(d => {
    const rec = retirementState.dailyRecords[d];
    const tot = computeRecordTotals(rec);
    actualIncome += tot.totalIncome;
    actualExpense += tot.expense;
    actualNet += tot.netProfit;
    actualTransfer += tot.actualTransfer;
    FOUR_PILLARS.forEach(pl => {
      pillarTotals[pl.id] += Number(rec.pillarIncome?.[pl.id] || 0);
    });
  });

  const targetSavings = yrObj.yearlyTarget > 0 ? yrObj.yearlyTarget : 0;
  const pct = targetSavings > 0 ? Math.min(100, (actualTransfer / targetSavings) * 100) : (actualTransfer > 0 ? 100 : 0);

  return {
    yrObj,
    matchingDates,
    recordedDaysCount: matchingDates.length,
    targetSavings,
    actualIncome,
    actualExpense,
    actualNet,
    actualTransfer,
    pillarTotals,
    pct
  };
}

function renderRetirementFinanceView() {
  const root = document.getElementById('appRoot');
  const activeDate = retirementState.selectedDate || '2027-01-03';
  const activeRec = ensureDailyRecord(activeDate);
  const dayTot = computeRecordTotals(activeRec);

  const selectedYear = Number(retirementState.selectedYearBE || (Number(activeDate.slice(0, 4)) + 543) || 2570);
  const yearObj = RETIREMENT_ROADMAP.find(y => y.yearBE === selectedYear) || RETIREMENT_ROADMAP[0];

  const periodMode = retirementState.periodMode || 'daily';
  const selectedMonthKey = retirementState.selectedMonthKey || activeDate.slice(0, 7);
  const monthAgg = getMonthlyAggregates(selectedMonthKey);
  const yearAgg = getYearlyAggregates(selectedYear);

  const goalAmount = Number(retirementState.goalAmount || 33480000);
  const savedSoFar = Number(retirementState.savedSoFar || 0);
  const progressPct = Math.min(100, (savedSoFar / Math.max(1, goalAmount)) * 100);
  const remainingToGoal = Math.max(0, goalAmount - savedSoFar);

  const recordedDates = getAllRecordedDatesSorted();

  root.innerHTML = `
    <!-- Top Action Bar -->
    <div class="bg-white rounded-3xl p-4 sm:p-5 border border-cream-200 shadow-xs mb-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 no-print">
      <div>
        <h2 class="font-extrabold text-xl text-studio-indigo flex items-center gap-2">
          <i data-lucide="piggy-bank" class="w-5 h-5 text-studio-purple"></i>
          <span>แผนเกษียณ 33,480,000 บาท • บันทึกรายวัน / รายเดือน / รายปี (พ.ศ. 2570–2575)</span>
        </h2>
        <p class="text-xs text-zinc-500 mt-0.5">
          เลือกวันไหนก็ได้ (รวมย้อนหลัง) • บันทึกรายการรับ-จ่ายย่อย • เช็กยอดรายวัน รายเดือน รายปี และส่งออก PDF
        </p>
      </div>

            <div class="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onclick="saveAllChangesNow()"
                class="inline-flex items-center gap-1.5 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold rounded-xl shadow-sm transition-all active:scale-95"
              >
                <i data-lucide="save" class="w-4 h-4"></i>
                <span>บันทึกข้อมูล</span>
              </button>
              <button
                id="exportFinancePdfBtn"
                onclick="exportElementToPDF('retirementPdfArea', 'exportFinancePdfBtn', 'Creator_Studio_DAILY_QUEEN_Retirement')"
                class="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-studio-purple via-indigo-600 to-studio-black hover:opacity-95 text-white text-xs sm:text-sm font-bold rounded-xl shadow-lg shadow-purple-200 transition-all active:scale-95"
              >
                <i data-lucide="download" class="w-4 h-4"></i>
                <span>ดาวน์โหลดรายงานแผนเกษียณ & การเงิน PDF</span>
              </button>
            </div>
    </div>

    <!-- EXPORTABLE RETIREMENT & FINANCE PDF AREA -->
    <div id="retirementPdfArea" class="space-y-6 bg-cream-50 p-2 sm:p-4 rounded-3xl">

      <!-- Hero Retirement Master Progress Banner -->
      <section class="kawaii-hero-banner text-white rounded-3xl p-6 sm:p-7 border-2 border-pink-200/40">
        <span class="pointer-events-none select-none absolute top-3 right-10 text-xl opacity-75 cute-twinkle">✨</span>
        <span class="pointer-events-none select-none absolute bottom-3 right-1/4 text-xl opacity-65 cute-float-slow">🐷</span>
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-5">
          <div>
            <div class="flex flex-wrap items-center gap-2 mb-2">
              <span class="px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs font-bold">
                เป้าหมายเกษียณอายุ 35 ปี (7 ธันวาคม พ.ศ. 2574)
              </span>
              <span class="px-3 py-1 rounded-full bg-purple-500/25 border border-purple-400/35 text-purple-200 text-xs font-semibold">
                พ.ศ. 2570–2575 • มีปีอธิกสุรทิน 366 วัน (พ.ศ. 2571 & 2575)
              </span>
            </div>
            <h3 class="text-2xl sm:text-3xl font-extrabold tracking-tight">
              เป้าหมายเงินออมเกษียณรวม: <span class="text-amber-300">${goalAmount.toLocaleString()} บาท</span>
            </h3>
            <p class="text-xs text-purple-200/85 mt-1 italic">
              "ฉันจะเกษียณตามที่วางแผนนี้ไว้ให้ได้ และฉันจะไม่ให้พลาดสักวันเดียว ฉันต้องทำได้"
            </p>
          </div>

          <div class="grid grid-cols-2 gap-3 bg-white/10 p-3.5 rounded-2xl border border-white/15">
            <div>
              <label class="block text-[11px] text-emerald-200 font-semibold mb-1">พอร์ตเงินออมสะสมปัจจุบัน (บาท)</label>
              <input
                type="number"
                min="0"
                value="${savedSoFar}"
                onchange="updateRetirementSavedAmount(Number(this.value))"
                class="w-full px-3 py-1.5 rounded-xl bg-black/40 border border-emerald-400/40 text-emerald-300 font-extrabold text-sm focus:outline-none focus:border-emerald-300"
              />
            </div>
            <div>
              <label class="block text-[11px] text-amber-200 font-semibold mb-1">เป้าหมายเกษียณรวม (บาท)</label>
              <input
                type="number"
                min="0"
                value="${goalAmount}"
                onchange="updateRetirementGoalAmount(Number(this.value))"
                class="w-full px-3 py-1.5 rounded-xl bg-black/40 border border-amber-400/40 text-amber-300 font-extrabold text-sm focus:outline-none focus:border-amber-300"
              />
            </div>
          </div>
        </div>

        <div class="bg-black/35 rounded-2xl p-4 border border-white/10">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-bold mb-2">
            <span class="text-emerald-300">สะสมแล้ว ${savedSoFar.toLocaleString()} บาท (${progressPct.toFixed(2)}%)</span>
            <span class="text-purple-200">คงเหลือถึงเป้าหมาย ${remainingToGoal.toLocaleString()} บาท</span>
          </div>
          <div class="w-full h-4 bg-white/15 rounded-full overflow-hidden p-0.5">
            <div
              style="width: ${Math.max(2, progressPct)}%"
              class="h-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 transition-all duration-500"
            ></div>
          </div>
        </div>
      </section>

      <!-- Period Switcher: รายวัน / รายเดือน / รายปี + Date Picker & Navigation -->
      <section class="bg-white rounded-3xl p-4 sm:p-6 border-2 border-purple-200 shadow-xs space-y-5">
        <div class="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-4 border-b border-cream-200">
          <div>
            <span class="block text-[11px] font-bold text-zinc-400 mb-1.5">มุมมองการตรวจสอบเป้าหมายและยอดบันทึก</span>
            <div class="inline-flex flex-wrap items-center bg-cream-100 p-1 rounded-2xl border border-cream-200 gap-1">
              <button
                onclick="setFinancePeriodMode('daily')"
                class="px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 ${
                  periodMode === 'daily' ? 'bg-studio-purple text-white shadow-sm' : 'text-zinc-700 hover:bg-white'
                }"
              >
                <i data-lucide="calendar-check" class="w-3.5 h-3.5"></i>
                <span>รายวัน (เลือกวัน & แก้ย้อนหลัง)</span>
              </button>
              <button
                onclick="setFinancePeriodMode('monthly')"
                class="px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 ${
                  periodMode === 'monthly' ? 'bg-studio-purple text-white shadow-sm' : 'text-zinc-700 hover:bg-white'
                }"
              >
                <i data-lucide="calendar-days" class="w-3.5 h-3.5"></i>
                <span>รายเดือน (เทียบเป้า 30 วัน)</span>
              </button>
              <button
                onclick="setFinancePeriodMode('yearly')"
                class="px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 ${
                  periodMode === 'yearly' ? 'bg-studio-purple text-white shadow-sm' : 'text-zinc-700 hover:bg-white'
                }"
              >
                <i data-lucide="calendar-range" class="w-3.5 h-3.5"></i>
                <span>รายปี (พ.ศ. 2570–2575)</span>
              </button>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2 no-print">
            <button
              type="button"
              onclick="stepSelectedDate(-1)"
              title="วันก่อนหน้า"
              class="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-cream-100 hover:bg-purple-100 text-studio-indigo border border-cream-200 text-xs font-bold transition-colors"
            >
              <i data-lucide="chevron-left" class="w-4 h-4"></i>
              <span>วันก่อน</span>
            </button>

            <div class="flex items-center gap-1.5 bg-purple-50 px-3 py-1.5 rounded-xl border border-purple-300">
              <i data-lucide="calendar" class="w-4 h-4 text-studio-purple"></i>
              <input
                type="date"
                id="financeDatePicker"
                min="2027-01-01"
                max="2032-12-31"
                value="${activeDate}"
                onchange="handlePickFinanceDate(this.value)"
                class="bg-transparent text-xs sm:text-sm font-extrabold text-studio-indigo focus:outline-none cursor-pointer"
              />
            </div>

            <button
              type="button"
              onclick="stepSelectedDate(1)"
              title="วันถัดไป"
              class="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-cream-100 hover:bg-purple-100 text-studio-indigo border border-cream-200 text-xs font-bold transition-colors"
            >
              <span>วันถัดไป</span>
              <i data-lucide="chevron-right" class="w-4 h-4"></i>
            </button>

            <button
              type="button"
              onclick="jumpToTodayDate()"
              class="px-3 py-2 rounded-xl bg-studio-black hover:bg-zinc-800 text-white text-xs font-bold transition-colors"
            >
              ไปวันนี้
            </button>
          </div>
        </div>

        <!-- Quick Recorded Dates History Strip -->
        <div class="bg-cream-50/90 rounded-2xl p-3.5 border border-cream-200 no-print">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="text-xs font-extrabold text-studio-indigo flex items-center gap-1.5">
              <i data-lucide="history" class="w-3.5 h-3.5 text-studio-purple"></i>
              <span>ประวัติวันที่เคยบันทึกไว้ทั้งหมด (${recordedDates.length} วัน) — กดเลือกวันเพื่อเปิดดูหรือแก้ไขย้อนหลัง:</span>
            </span>
            <button
              type="button"
              onclick="createNewRecordForPickedDate()"
              class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-studio-purple hover:bg-purple-700 text-white text-[11px] font-bold transition-colors"
            >
              <i data-lucide="plus" class="w-3 h-3"></i>
              <span>สร้าง/เปิดบันทึกของวันที่เลือก</span>
            </button>
          </div>
          <div class="flex items-center gap-2 overflow-x-auto pb-1">
            ${recordedDates.length === 0 ? `
              <span class="text-xs text-zinc-400 italic">ยังไม่มีวันที่บันทึกไว้ เลือกวันด้านบนแล้วกรอกข้อมูลได้เลย</span>
            ` : recordedDates.map(d => {
              const rObj = retirementState.dailyRecords[d];
              const tObj = computeRecordTotals(rObj);
              const isCurrent = d === activeDate;
              const yBE = Number(d.slice(0, 4)) + 543;
              const shortLabel = `${Number(d.slice(8, 10))} ${THAI_MONTH_NAMES[Number(d.slice(5, 7)) - 1]?.slice(0, 3) || ''} ${String(yBE).slice(-2)}`;
              return `
                <button
                  type="button"
                  onclick="handlePickFinanceDate('${d}')"
                  class="flex-shrink-0 px-3 py-2 rounded-xl border text-left transition-all ${
                    isCurrent
                      ? 'bg-studio-purple text-white border-studio-indigo shadow-xs'
                      : 'bg-white hover:bg-purple-50 text-studio-indigo border-cream-200'
                  }"
                >
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-extrabold">${shortLabel}</span>
                    <span class="text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                      tObj.goalMet
                        ? (isCurrent ? 'bg-emerald-300 text-studio-black' : 'bg-emerald-100 text-emerald-800')
                        : (isCurrent ? 'bg-amber-300 text-studio-black' : 'bg-amber-100 text-amber-900')
                    }">${tObj.goalMet ? 'ครบเป้า ✓' : 'ยังไม่ครบ'}</span>
                  </div>
                  <p class="text-[10px] mt-0.5 ${isCurrent ? 'text-purple-100' : 'text-zinc-500'}">
                    กำไรสุทธิ ${tObj.netProfit.toLocaleString()} บ. • เก็บ ${tObj.actualTransfer.toLocaleString()} บ.
                  </p>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        ${periodMode === 'daily' ? renderDailyEditorPanel(activeDate, activeRec, dayTot) : ''}
        ${periodMode === 'monthly' ? renderMonthlySummaryPanel(monthAgg) : ''}
        ${periodMode === 'yearly' ? renderYearlySummaryPanel(yearAgg, yearObj) : ''}
      </section>

      <!-- 6-Year Master Roadmap Table (พ.ศ. 2570–2575) -->
      <section class="bg-white rounded-3xl p-5 border border-cream-200 shadow-2xs">
        <h4 class="font-extrabold text-base text-studio-indigo mb-0.5">ตารางเป้าหมายเงินออมเกษียณ พ.ศ. 2570 – 2575 (อายุ 31 – 36 ปี)</h4>
        <p class="text-xs text-zinc-500 mb-4">กดที่แถวปีใดก็ได้เพื่อสลับดูเป้าหมายรายปีและเช็กยอดสะสมจริงที่บันทึกไว้ในแต่ละปี</p>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="bg-studio-black text-white">
                <th class="py-3 px-3 font-bold rounded-tl-xl">ปี พ.ศ. / ค.ศ.</th>
                <th class="py-3 px-3 font-bold">อายุ</th>
                <th class="py-3 px-3 font-bold">จำนวนวัน</th>
                <th class="py-3 px-3 font-bold text-right">เป้าหมายรายวัน</th>
                <th class="py-3 px-3 font-bold text-right">เป้าหมาย 30 วัน</th>
                <th class="py-3 px-3 font-bold text-right">เป้าหมายรวม 1 ปี</th>
                <th class="py-3 px-3 font-bold text-right">ยอดสะสมแผน</th>
                <th class="py-3 px-3 font-bold text-right rounded-tr-xl">บันทึกจริงในปีนี้</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-cream-200">
              ${RETIREMENT_ROADMAP.map(r => {
                const isCurrent = r.yearBE === selectedYear;
                const isGoalYear = r.yearBE === 2574;
                const yrStats = getYearlyAggregates(r.yearBE);
                return `
                  <tr
                    onclick="selectRetirementYear(${r.yearBE})"
                    class="cursor-pointer transition-colors ${
                      isCurrent ? 'bg-purple-100/80 font-semibold' : isGoalYear ? 'bg-amber-50/70' : 'hover:bg-cream-50'
                    }"
                  >
                    <td class="py-3 px-3">
                      <span class="font-bold text-studio-indigo">พ.ศ. ${r.yearBE}</span>
                      <span class="text-zinc-500"> (ค.ศ. ${r.yearAD})</span>
                      ${isGoalYear ? `<span class="ml-1.5 px-2 py-0.5 rounded-full bg-amber-400 text-studio-black text-[10px] font-extrabold">ปีเกษียณ!</span>` : ''}
                      ${r.yearBE === 2575 ? `<span class="ml-1.5 px-2 py-0.5 rounded-full bg-purple-600 text-white text-[10px] font-bold">366 วัน (มี 29 ก.พ.)</span>` : ''}
                    </td>
                    <td class="py-3 px-3 font-semibold">${r.age} ปี</td>
                    <td class="py-3 px-3">${r.days} วัน ${r.isLeap ? '(อธิกสุรทิน)' : ''}</td>
                    <td class="py-3 px-3 text-right font-bold text-studio-purple">
                      ${r.dailyTarget > 0 ? r.dailyTarget.toLocaleString() + ' บาท' : 'อิสระตามพอร์ต'}
                    </td>
                    <td class="py-3 px-3 text-right">
                      ${r.monthlyTarget > 0 ? r.monthlyTarget.toLocaleString() + ' บาท' : '-'}
                    </td>
                    <td class="py-3 px-3 text-right font-bold text-studio-indigo">
                      ${r.yearlyTarget > 0 ? r.yearlyTarget.toLocaleString() + ' บาท' : 'บริหารพอร์ต'}
                    </td>
                    <td class="py-3 px-3 text-right font-extrabold text-emerald-700">
                      ${r.cumulativeTarget.toLocaleString()} บาท
                    </td>
                    <td class="py-3 px-3 text-right font-bold text-fuchsia-700">
                      ${yrStats.actualTransfer.toLocaleString()} บ. (${yrStats.recordedDaysCount} วัน)
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <!-- Colorful Wealth Trajectory & 4-Pillar Income Charts -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="lg:col-span-7 bg-white rounded-3xl p-5 border border-cream-200 shadow-2xs">
          <h4 class="font-bold text-base text-studio-indigo mb-0.5">กราฟเส้นทางสะสมความมั่งคั่ง พ.ศ. 2570 – 2575 (สู่เป้า 33.48 ล้านบาท)</h4>
          <p class="text-xs text-zinc-500 mb-4">แสดงยอดเงินออมสะสมเป้าหมายรายปีเทียบกับเป้าหมายรายปี</p>
          <div class="relative h-64 w-full">
            <canvas id="retirementWealthChart"></canvas>
          </div>
        </div>

        <div class="lg:col-span-5 bg-white rounded-3xl p-5 border border-cream-200 shadow-2xs flex flex-col justify-between">
          <div>
            <h4 class="font-bold text-base text-studio-indigo mb-0.5">สัดส่วนรายรับตาม 6 หมวดงานสตูดิโอ DAILY QUEEN</h4>
            <p class="text-xs text-zinc-500 mb-3">รวมจากบันทึกประจำวันทั้ง 6 หมวด (งานเขียน • เพลง • พอดแคสต์ • คอนเทนต์ • หนังสั้น • นิทาน/เพลงเด็ก)</p>
          </div>
          <div class="relative h-52 w-full flex items-center justify-center">
            <canvas id="fourPillarsIncomeChart"></canvas>
          </div>
          <div class="grid grid-cols-2 gap-2 pt-3 mt-3 border-t border-cream-100 text-[11px]">
            ${FOUR_PILLARS.map(pl => {
              const val = Object.values(retirementState.dailyRecords || {}).reduce(
                (s, r) => s + Number(r.pillarIncome?.[pl.id] || 0),
                0
              );
              return `
                <div class="flex items-center justify-between bg-cream-50 px-2.5 py-1.5 rounded-lg">
                  <span class="truncate font-medium"><span style="background-color:${pl.color}" class="inline-block w-2 h-2 rounded-full mr-1.5"></span>${pl.short}</span>
                  <span class="font-bold text-studio-indigo">${val.toLocaleString()}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    </div>
  `;

  requestAnimationFrame(() => renderRetirementCharts());
}

function renderDailyEditorPanel(activeDate, rec, tot) {
  const yrObj = getRoadmapForIsoDate(activeDate);
  const pInc = rec.pillarIncome || {};
  const pChecks = rec.pillarChecks || {};
  const dayLedger = (retirementState.ledger || []).filter(tx => tx.date === activeDate);

  return `
    <div class="space-y-5">
      <!-- Selected Date Header Banner -->
      <div class="bg-gradient-to-r from-purple-50 via-white to-amber-50/70 rounded-2xl p-4 border border-purple-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2.5 py-0.5 rounded-full bg-studio-black text-white text-[11px] font-bold">
              ${yrObj.edition}
            </span>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
              tot.goalMet ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'
            }">
              ${tot.goalMet ? 'บรรลุเป้าหมายเก็บรายวันแล้ว ✓' : 'รอโอนเก็บให้ครบเป้าหมาย'}
            </span>
          </div>
          <h4 class="font-extrabold text-lg text-studio-indigo mt-1">${formatThaiFullDate(activeDate)}</h4>
          <p class="text-xs text-zinc-500">เป้าหมายเก็บเกษียณของวันนี้: <strong>${tot.goal.toLocaleString()} บาท</strong></p>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div class="bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 text-right">
            <p class="text-[10px] font-bold text-emerald-800">รายรับวันนี้</p>
            <p class="text-base font-extrabold text-emerald-700">+${tot.totalIncome.toLocaleString()}</p>
          </div>
          <div class="bg-rose-50 border border-rose-200 rounded-xl px-3 py-2 text-right">
            <p class="text-[10px] font-bold text-rose-800">รายจ่าย/ต้นทุน</p>
            <p class="text-base font-extrabold text-rose-600">-${tot.expense.toLocaleString()}</p>
          </div>
          <div class="bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-right">
            <p class="text-[10px] font-bold text-amber-900">กำไรสุทธิ</p>
            <p class="text-base font-extrabold ${tot.netProfit >= 0 ? 'text-amber-950' : 'text-rose-700'}">${tot.netProfit.toLocaleString()}</p>
          </div>
          <div class="bg-purple-50 border border-purple-200 rounded-xl px-3 py-2 text-right">
            <p class="text-[10px] font-bold text-studio-purple">โอนเก็บเกษียณ</p>
            <p class="text-base font-extrabold text-studio-indigo">${tot.actualTransfer.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <!-- Daily Goal + Transfer Check + 4-Pillar Income Inputs -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="lg:col-span-5 bg-white rounded-2xl p-4 border border-cream-200 shadow-2xs space-y-3.5">
          <h5 class="font-extrabold text-sm text-studio-indigo flex items-center gap-1.5">
            <i data-lucide="target" class="w-4 h-4 text-studio-purple"></i>
            <span>เป้าหมายรายวัน & การโอนเก็บเกษียณ (วันที่ ${activeDate})</span>
          </h5>

          <div>
            <label class="block text-[11px] font-bold text-zinc-600 mb-1">เป้าหมายเงินออมของวันนี้ (บาท)</label>
            <input
              type="number"
              min="0"
              value="${Number(rec.dailyGoal ?? yrObj.dailyTarget)}"
              onchange="updateDailyRecordField('${activeDate}', 'dailyGoal', Number(this.value || 0))"
              class="w-full px-3 py-2 bg-cream-50 border border-cream-200 rounded-xl text-sm font-extrabold text-studio-indigo focus:outline-none focus:border-studio-purple"
            />
          </div>

          <label class="flex items-center justify-between gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${
            rec.transferDone
              ? 'bg-emerald-50 border-emerald-400'
              : 'bg-purple-50/70 hover:bg-purple-100/70 border-purple-300'
          }">
            <div class="flex items-center gap-2.5">
              <input
                type="checkbox"
                class="studio-checkbox"
                ${rec.transferDone ? 'checked' : ''}
                onchange="toggleDailyRecordTransfer('${activeDate}', this.checked)"
              />
              <div>
                <p class="font-bold text-xs sm:text-sm text-studio-indigo">โอนเก็บเกษียณตามเป้าวันนี้แล้ว</p>
                <p class="text-[11px] text-zinc-500">ปรับยอดพอร์ตสะสมรวมให้อัตโนมัติ</p>
              </div>
            </div>
            <span class="text-xs font-extrabold ${rec.transferDone ? 'text-emerald-700' : 'text-studio-purple'}">
              ${rec.transferDone ? 'โอนแล้ว ✓' : 'ยังไม่โอน'}
            </span>
          </label>

          <div>
            <label class="block text-[11px] font-bold text-zinc-600 mb-1">ยอดเงินที่โอนเก็บจริงของวันนี้ (บาท)</label>
            <input
              type="number"
              min="0"
              value="${Number(rec.transferAmount ?? yrObj.dailyTarget)}"
              onchange="updateDailyRecordTransferAmount('${activeDate}', Number(this.value || 0))"
              class="w-full px-3 py-2 bg-purple-50/50 border border-purple-200 rounded-xl text-sm font-extrabold text-studio-purple focus:outline-none focus:border-studio-purple"
            />
          </div>

          <div>
            <label class="block text-[11px] font-bold text-rose-800 mb-1">ต้นทุน / รายจ่ายของวันนี้ (บาท)</label>
            <input
              type="number"
              min="0"
              value="${Number(rec.expense || 0)}"
              onchange="updateDailyRecordField('${activeDate}', 'expense', Number(this.value || 0))"
              class="w-full px-3 py-2 bg-rose-50/50 border border-rose-200 rounded-xl text-sm font-extrabold text-rose-700 focus:outline-none focus:border-rose-400"
            />
          </div>
        </div>

        <div class="lg:col-span-7 bg-white rounded-2xl p-4 border border-cream-200 shadow-2xs space-y-3">
          <div class="flex items-center justify-between">
            <h5 class="font-extrabold text-sm text-studio-indigo flex items-center gap-1.5">
              <i data-lucide="coins" class="w-4 h-4 text-emerald-600"></i>
              <span>รายรับแยกตาม 6 หมวดงานสตูดิโอ & เช็กงานประจำวัน</span>
            </h5>
            <span class="text-xs font-extrabold text-emerald-700">รวมรายรับ: +${tot.totalIncome.toLocaleString()} บ.</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${FOUR_PILLARS.map(pl => {
              const checked = !!pChecks[pl.id];
              const val = Number(pInc[pl.id] || 0);
              const hint = yrObj.pillarTasks?.[pl.id] || '';
              return `
                <div class="p-3 rounded-xl border ${checked ? 'bg-purple-50/50 border-purple-300' : 'bg-cream-50/70 border-cream-200'} space-y-2">
                  <div class="flex items-start justify-between gap-2">
                    <label class="flex items-start gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        class="studio-checkbox mt-0.5"
                        ${checked ? 'checked' : ''}
                        onchange="toggleDailyPillarCheck('${activeDate}', '${pl.id}', this.checked)"
                      />
                      <div>
                        <p class="text-xs font-bold text-studio-indigo">${pl.label}</p>
                        <p class="text-[10px] text-zinc-500 line-clamp-1">${escapeHtml(hint)}</p>
                      </div>
                    </label>
                  </div>
                  <div class="flex items-center gap-1.5">
                    <span class="text-[11px] font-semibold text-zinc-500">รายรับ (บ.)</span>
                    <input
                      type="number"
                      min="0"
                      value="${val}"
                      onchange="updateDailyPillarIncome('${activeDate}', '${pl.id}', Number(this.value || 0))"
                      class="w-full px-2.5 py-1.5 bg-white border border-cream-200 rounded-lg text-xs font-extrabold text-right text-emerald-700 focus:outline-none focus:border-studio-purple"
                    />
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div>
            <label class="block text-[11px] font-bold text-zinc-600 mb-1">รายรับช่องทางอื่นๆ ของวันนี้ (บาท)</label>
            <input
              type="number"
              min="0"
              value="${Number(rec.otherIncome || 0)}"
              onchange="updateDailyRecordField('${activeDate}', 'otherIncome', Number(this.value || 0))"
              class="w-full px-3 py-1.5 bg-cream-50 border border-cream-200 rounded-xl text-xs font-bold text-right text-studio-indigo focus:outline-none focus:border-studio-purple"
            />
          </div>
        </div>
      </div>

      <!-- Itemized Daily Ledger -->
      <div class="bg-white rounded-2xl p-4 border border-cream-200 shadow-2xs space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h5 class="font-extrabold text-sm text-studio-indigo flex items-center gap-1.5">
            <i data-lucide="receipt" class="w-4 h-4 text-studio-purple"></i>
            <span>บันทึกรายการรับ-จ่ายย่อยของวันที่ ${activeDate} (${dayLedger.length} รายการ)</span>
          </h5>
        </div>

        <form onsubmit="handleAddLedgerItem(event, '${activeDate}')" class="grid grid-cols-1 sm:grid-cols-12 gap-2 no-print">
          <select id="ledgerTypeInput" class="sm:col-span-2 px-2.5 py-2 bg-cream-50 border border-cream-200 rounded-xl text-xs font-bold">
            <option value="income">รายรับ (+)</option>
            <option value="expense">รายจ่าย (-)</option>
          </select>
          <select id="ledgerPillarInput" class="sm:col-span-3 px-2.5 py-2 bg-cream-50 border border-cream-200 rounded-xl text-xs font-semibold">
            ${FOUR_PILLARS.map(pl => `<option value="${pl.id}">${pl.emoji} ${pl.short}</option>`).join('')}
            <option value="other">อื่นๆ / ต้นทุนดำเนินงาน</option>
          </select>
          <input
            type="text"
            id="ledgerTitleInput"
            required
            placeholder="รายละเอียด เช่น คอมมิชชัน, ค่าเครดิต AI..."
            class="sm:col-span-4 px-3 py-2 bg-cream-50 border border-cream-200 rounded-xl text-xs"
          />
          <input
            type="number"
            id="ledgerAmountInput"
            min="1"
            required
            placeholder="จำนวนเงิน (บ.)"
            class="sm:col-span-2 px-3 py-2 bg-cream-50 border border-cream-200 rounded-xl text-xs font-bold text-right"
          />
          <button type="submit" class="sm:col-span-1 px-3 py-2 bg-studio-purple hover:bg-purple-700 text-white rounded-xl text-xs font-bold">
            + เพิ่ม
          </button>
        </form>

        ${dayLedger.length === 0 ? `
          <p class="text-xs text-zinc-400 italic py-2">ยังไม่มีรายการย่อยในวันนี้ สามารถเพิ่มรายการด้านบนเพื่อให้ระบบบวกเข้ายอดรายวันให้อัตโนมัติ</p>
        ` : `
          <div class="divide-y divide-cream-200 border border-cream-200 rounded-xl overflow-hidden">
            ${dayLedger.map(tx => `
              <div class="flex items-center justify-between gap-2 px-3 py-2 bg-cream-50/40 hover:bg-cream-50 text-xs">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    tx.type === 'income' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                  }">${tx.type === 'income' ? 'รายรับ' : 'รายจ่าย'}</span>
                  <span class="font-semibold text-studio-indigo truncate">${escapeHtml(tx.title)}</span>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                  <span class="font-extrabold ${tx.type === 'income' ? 'text-emerald-700' : 'text-rose-600'}">
                    ${tx.type === 'income' ? '+' : '-'}${Number(tx.amount || 0).toLocaleString()} บ.
                  </span>
                  <button onclick="deleteLedgerItem('${tx.id}')" title="ลบรายการนี้" class="text-zinc-400 hover:text-rose-600 p-1 no-print">
                    <i data-lucide="x" class="w-3.5 h-3.5"></i>
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>

      <!-- Daily Notes & Today's Win -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 bg-cream-50/80 p-4 rounded-2xl border border-cream-200">
        <div>
          <label class="block text-xs font-bold text-studio-indigo mb-1.5">บันทึกงาน ไอเดีย หรือสิ่งที่ทำไปแล้วในวันนี้</label>
          <textarea
            rows="3"
            onchange="updateDailyRecordField('${activeDate}', 'notes', this.value)"
            placeholder="จดรายละเอียดงาน สคริปต์ ฉากที่ทำ หรือรายการรับ-จ่ายของวันนี้..."
            class="w-full px-3 py-2 bg-white border border-cream-200 rounded-xl text-xs text-zinc-800 focus:outline-none focus:border-studio-purple leading-relaxed"
          >${escapeHtml(rec.notes || '')}</textarea>
        </div>
        <div>
          <label class="block text-xs font-bold text-purple-900 mb-1.5">สิ่งที่ฉันภูมิใจในตัวเองวันนี้ (Today's Gratitude & Win)</label>
          <textarea
            rows="3"
            onchange="updateDailyRecordField('${activeDate}', 'winNote', this.value)"
            placeholder="จดความสำเร็จเล็กๆ หรือกำลังใจของวันนี้..."
            class="w-full px-3 py-2 bg-white border border-purple-200 rounded-xl text-xs text-zinc-800 focus:outline-none focus:border-studio-purple leading-relaxed"
          >${escapeHtml(rec.winNote || '')}</textarea>
        </div>
      </div>
    </div>
  `;
}

function renderMonthlySummaryPanel(mAgg) {
  const monthSelectorVal = mAgg.monthKey;
  const availableMonths = [];
  for (const yr of RETIREMENT_ROADMAP) {
    for (let m = 1; m <= 12; m++) {
      const mStr = String(m).padStart(2, '0');
      availableMonths.push({
        key: `${yr.yearAD}-${mStr}`,
        label: `${THAI_MONTH_NAMES[m - 1]} พ.ศ. ${yr.yearBE} (ค.ศ. ${yr.yearAD})`
      });
    }
  }

  return `
    <div class="space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-purple-50/70 p-4 rounded-2xl border border-purple-200">
        <div>
          <span class="text-[11px] font-bold text-studio-purple">สรุปผลรายเดือน (เทียบเป้าหมาย 30 วันตามแพลนเนอร์)</span>
          <h4 class="font-extrabold text-lg text-studio-indigo">
            เดือน${mAgg.monthName} พ.ศ. ${mAgg.yearBE} (บันทึกแล้ว ${mAgg.recordedDaysCount} / ${mAgg.daysInMonth} วัน)
          </h4>
        </div>
        <select
          onchange="handleSelectMonthKey(this.value)"
          class="px-3.5 py-2 bg-white border border-purple-300 rounded-xl text-xs font-extrabold text-studio-indigo focus:outline-none focus:border-studio-purple"
        >
          ${availableMonths.map(item => `
            <option value="${item.key}" ${item.key === monthSelectorVal ? 'selected' : ''}>${item.label}</option>
          `).join('')}
        </select>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div class="bg-white border border-purple-200 rounded-2xl p-4">
          <p class="text-xs font-bold text-studio-purple">เป้าออมรายเดือน (${mAgg.daysInMonth} วัน)</p>
          <p class="text-xl font-extrabold text-studio-indigo mt-1">${mAgg.targetSavings.toLocaleString()} บ.</p>
          <p class="text-[11px] text-zinc-500 mt-1">วันละ ${mAgg.yrObj.dailyTarget.toLocaleString()} บาท</p>
        </div>
        <div class="bg-white border border-emerald-200 rounded-2xl p-4">
          <p class="text-xs font-bold text-emerald-700">โอนเก็บสะสมในเดือนนี้</p>
          <p class="text-xl font-extrabold text-emerald-700 mt-1">${mAgg.actualTransfer.toLocaleString()} บ.</p>
          <p class="text-[11px] font-bold text-emerald-800 mt-1">ความคืบหน้า ${mAgg.pct.toFixed(1)}%</p>
        </div>
        <div class="bg-white border border-cream-200 rounded-2xl p-4">
          <p class="text-xs font-bold text-zinc-600">รายรับรวมในเดือนนี้</p>
          <p class="text-xl font-extrabold text-studio-indigo mt-1">+${mAgg.actualIncome.toLocaleString()} บ.</p>
          <p class="text-[11px] text-rose-600 mt-1">รายจ่าย -${mAgg.actualExpense.toLocaleString()} บ.</p>
        </div>
        <div class="bg-white border border-amber-200 rounded-2xl p-4">
          <p class="text-xs font-bold text-amber-900">กำไรสุทธิในเดือนนี้</p>
          <p class="text-xl font-extrabold text-amber-950 mt-1">${mAgg.actualNet.toLocaleString()} บ.</p>
          <p class="text-[11px] text-zinc-500 mt-1">จาก ${mAgg.recordedDaysCount} วันที่บันทึก</p>
        </div>
      </div>

      <div class="bg-white rounded-2xl p-4 border border-cream-200">
        <h5 class="font-extrabold text-sm text-studio-indigo mb-3">รายการวันที่บันทึกในเดือน${mAgg.monthName} พ.ศ. ${mAgg.yearBE} (กดเพื่อเปิดแก้รายวัน)</h5>
        ${mAgg.matchingDates.length === 0 ? `
          <p class="text-xs text-zinc-400 italic py-3">ยังไม่มีบันทึกประจำวันในเดือนนี้ กดปุ่ม "สร้าง/เปิดบันทึกของวันที่เลือก" ด้านบนเพื่อเริ่มบันทึกได้เลย</p>
        ` : `
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs">
              <thead>
                <tr class="bg-cream-100 text-studio-indigo border-b border-cream-200">
                  <th class="py-2.5 px-3 font-bold">วันที่</th>
                  <th class="py-2.5 px-3 font-bold text-right">รายรับรวม</th>
                  <th class="py-2.5 px-3 font-bold text-right">รายจ่าย</th>
                  <th class="py-2.5 px-3 font-bold text-right">กำไรสุทธิ</th>
                  <th class="py-2.5 px-3 font-bold text-right">โอนเก็บเกษียณ</th>
                  <th class="py-2.5 px-3 font-bold">โน้ต / ความภูมิใจ</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-cream-200">
                ${mAgg.matchingDates.map(d => {
                  const rObj = retirementState.dailyRecords[d];
                  const tObj = computeRecordTotals(rObj);
                  return `
                    <tr onclick="openDailyRecordForDate('${d}')" class="cursor-pointer hover:bg-purple-50/70">
                      <td class="py-2.5 px-3 font-bold text-studio-purple underline">${d}</td>
                      <td class="py-2.5 px-3 text-right font-bold text-emerald-700">+${tObj.totalIncome.toLocaleString()}</td>
                      <td class="py-2.5 px-3 text-right text-rose-600">-${tObj.expense.toLocaleString()}</td>
                      <td class="py-2.5 px-3 text-right font-extrabold text-studio-indigo">${tObj.netProfit.toLocaleString()}</td>
                      <td class="py-2.5 px-3 text-right font-bold text-fuchsia-700">${tObj.actualTransfer.toLocaleString()}</td>
                      <td class="py-2.5 px-3 text-zinc-600 max-w-xs truncate">${escapeHtml(rObj.winNote || rObj.notes || '-')}</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>
    </div>
  `;
}

function renderYearlySummaryPanel(yAgg, yearObj) {
  return `
    <div class="space-y-5">
      <div class="bg-gradient-to-r from-purple-50 to-amber-50/70 p-4 rounded-2xl border border-purple-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span class="text-[11px] font-bold text-studio-purple">สรุปผลรายปี (พ.ศ. 2570–2575)</span>
          <h4 class="font-extrabold text-lg text-studio-indigo">
            พ.ศ. ${yearObj.yearBE} (ค.ศ. ${yearObj.yearAD}) • อายุ ${yearObj.age} ปี • ${yearObj.days} วัน
          </h4>
          <p class="text-xs text-zinc-600 mt-0.5">${yearObj.edition}${yearObj.isLeap ? ` • ${yearObj.leapNote}` : ''}</p>
        </div>
        <span class="px-3 py-1.5 rounded-xl bg-studio-black text-amber-300 text-xs font-extrabold">
          บันทึกแล้ว ${yAgg.recordedDaysCount} / ${yearObj.days} วัน
        </span>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div class="bg-white border border-purple-200 rounded-2xl p-4">
          <p class="text-xs font-bold text-studio-purple">เป้าหมายออมทั้งปี</p>
          <p class="text-xl font-extrabold text-studio-indigo mt-1">
            ${yAgg.targetSavings > 0 ? yAgg.targetSavings.toLocaleString() + ' บ.' : 'บริหารพอร์ตหลังเกษียณ'}
          </p>
          <p class="text-[11px] text-zinc-500 mt-1">ยอดสะสมแผนถึงปีนี้: ${formatCompactNumber(yearObj.cumulativeTarget)} บ.</p>
        </div>
        <div class="bg-white border border-emerald-200 rounded-2xl p-4">
          <p class="text-xs font-bold text-emerald-700">ยอดโอนเก็บจริงในปีนี้</p>
          <p class="text-xl font-extrabold text-emerald-700 mt-1">${yAgg.actualTransfer.toLocaleString()} บ.</p>
          <p class="text-[11px] font-bold text-emerald-800 mt-1">ความคืบหน้า ${yAgg.pct.toFixed(1)}%</p>
        </div>
        <div class="bg-white border border-cream-200 rounded-2xl p-4">
          <p class="text-xs font-bold text-zinc-600">รายรับรวมในปีนี้</p>
          <p class="text-xl font-extrabold text-studio-indigo mt-1">+${yAgg.actualIncome.toLocaleString()} บ.</p>
          <p class="text-[11px] text-rose-600 mt-1">รายจ่าย -${yAgg.actualExpense.toLocaleString()} บ.</p>
        </div>
        <div class="bg-white border border-amber-200 rounded-2xl p-4">
          <p class="text-xs font-bold text-amber-900">กำไรสุทธิในปีนี้</p>
          <p class="text-xl font-extrabold text-amber-950 mt-1">${yAgg.actualNet.toLocaleString()} บ.</p>
          <p class="text-[11px] text-zinc-500 mt-1">จากทุกวันที่บันทึกในปี พ.ศ. ${yearObj.yearBE}</p>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        ${FOUR_PILLARS.map(pl => `
          <div class="bg-cream-50 border border-cream-200 rounded-2xl p-3.5">
            <p class="text-xs font-bold text-studio-indigo">${pl.label}</p>
            <p class="text-lg font-extrabold text-emerald-700 mt-1">+${Number(yAgg.pillarTotals[pl.id] || 0).toLocaleString()} บ.</p>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// =========================================================================
// 8. RETIREMENT & DAILY/MONTHLY/YEARLY INTERACTIVE HANDLERS
// =========================================================================
function setFinancePeriodMode(mode) {
  retirementState.periodMode = mode;
  saveRetirementState();
  renderRetirementFinanceView();
  refreshLucideIcons();
}

function handlePickFinanceDate(isoDate) {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return;
  let clamped = isoDate;
  if (clamped < '2027-01-01') clamped = '2027-01-01';
  if (clamped > '2032-12-31') clamped = '2032-12-31';

  retirementState.selectedDate = clamped;
  retirementState.selectedMonthKey = clamped.slice(0, 7);
  retirementState.selectedYearBE = Number(clamped.slice(0, 4)) + 543;
  ensureDailyRecord(clamped);
  saveRetirementState();
  renderRetirementFinanceView();
  refreshLucideIcons();
}

function openDailyRecordForDate(isoDate) {
  retirementState.periodMode = 'daily';
  handlePickFinanceDate(isoDate);
}

function createNewRecordForPickedDate() {
  const targetDate = retirementState.selectedDate || '2027-01-01';
  retirementState.periodMode = 'daily';
  ensureDailyRecord(targetDate);
  saveRetirementState();
  renderRetirementFinanceView();
  refreshLucideIcons();
  showToast(`เปิดหน้าบันทึกของวันที่ ${targetDate} แล้ว`);
}

function stepSelectedDate(deltaDays) {
  const cur = retirementState.selectedDate || '2027-01-01';
  const [y, m, d] = cur.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  const nextIso = toIsoDate(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
  handlePickFinanceDate(nextIso);
}

function jumpToTodayDate() {
  handlePickFinanceDate(getTodayIsoInRange());
  showToast('กระโดดไปยังวันที่ปัจจุบันแล้ว');
}

function handleSelectMonthKey(monthKey) {
  retirementState.selectedMonthKey = monthKey;
  retirementState.selectedYearBE = Number(monthKey.slice(0, 4)) + 543;
  if (!retirementState.selectedDate?.startsWith(monthKey + '-')) {
    retirementState.selectedDate = `${monthKey}-01`;
  }
  saveRetirementState();
  renderRetirementFinanceView();
  refreshLucideIcons();
}

function selectRetirementYear(yearBE) {
  retirementState.selectedYearBE = yearBE;
  const yrObj = RETIREMENT_ROADMAP.find(r => r.yearBE === Number(yearBE)) || RETIREMENT_ROADMAP[0];
  if (!retirementState.selectedDate?.startsWith(`${yrObj.yearAD}-`)) {
    retirementState.selectedDate = `${yrObj.yearAD}-01-01`;
    retirementState.selectedMonthKey = `${yrObj.yearAD}-01`;
  }
  saveRetirementState();
  renderRetirementFinanceView();
  refreshLucideIcons();
}

function updateRetirementSavedAmount(val) {
  retirementState.savedSoFar = Math.max(0, Number(val || 0));
  saveRetirementState();
  renderRetirementFinanceView();
  refreshLucideIcons();
  showToast('อัปเดตยอดเงินออมสะสมปัจจุบันแล้ว!');
}

function updateRetirementGoalAmount(val) {
  retirementState.goalAmount = Math.max(1, Number(val || 33480000));
  saveRetirementState();
  renderRetirementFinanceView();
  refreshLucideIcons();
  showToast('อัปเดตเป้าหมายเกษียณเรียบร้อย!');
}

function updateDailyRecordField(isoDate, field, value) {
  const rec = ensureDailyRecord(isoDate);
  rec[field] = value;
  saveRetirementState();
  renderRetirementFinanceView();
  refreshLucideIcons();
}

function updateDailyPillarIncome(isoDate, pillarId, amount) {
  const rec = ensureDailyRecord(isoDate);
  if (!rec.pillarIncome) rec.pillarIncome = {};
  rec.pillarIncome[pillarId] = Math.max(0, Number(amount || 0));
  saveRetirementState();
  renderRetirementFinanceView();
  refreshLucideIcons();
}

function toggleDailyPillarCheck(isoDate, pillarId, checked) {
  const rec = ensureDailyRecord(isoDate);
  if (!rec.pillarChecks) rec.pillarChecks = {};
  rec.pillarChecks[pillarId] = !!checked;
  saveRetirementState();
  renderRetirementFinanceView();
  refreshLucideIcons();
}

function toggleDailyRecordTransfer(isoDate, checked) {
  const rec = ensureDailyRecord(isoDate);
  const yrObj = getRoadmapForIsoDate(isoDate);
  const amt = Number(rec.transferAmount ?? rec.dailyGoal ?? yrObj.dailyTarget ?? 0);
  const wasDone = !!rec.transferDone;
  rec.transferDone = !!checked;
  if (!rec.transferAmount && amt > 0) rec.transferAmount = amt;

  if (checked && !wasDone && amt > 0) {
    retirementState.savedSoFar = Number(retirementState.savedSoFar || 0) + amt;
    showToast(`บันทึกโอนเก็บเกษียณ +${amt.toLocaleString()} บาท (${isoDate}) เข้าพอร์ตแล้ว!`);
  } else if (!checked && wasDone && amt > 0) {
    retirementState.savedSoFar = Math.max(0, Number(retirementState.savedSoFar || 0) - amt);
    showToast(`ยกเลิกการโอนเก็บเกษียณของวันที่ ${isoDate}`);
  }

  saveRetirementState();
  renderRetirementFinanceView();
  refreshLucideIcons();
}

function updateDailyRecordTransferAmount(isoDate, newAmt) {
  const rec = ensureDailyRecord(isoDate);
  const cleanNew = Math.max(0, Number(newAmt || 0));
  const oldAmt = rec.transferDone ? Number(rec.transferAmount || 0) : 0;
  rec.transferAmount = cleanNew;
  if (rec.transferDone) {
    retirementState.savedSoFar = Math.max(0, Number(retirementState.savedSoFar || 0) - oldAmt + cleanNew);
  }
  saveRetirementState();
  renderRetirementFinanceView();
  refreshLucideIcons();
}

function handleAddLedgerItem(e, isoDate) {
  e.preventDefault();
  const type = document.getElementById('ledgerTypeInput').value;
  const pillar = document.getElementById('ledgerPillarInput').value;
  const title = document.getElementById('ledgerTitleInput').value.trim();
  const amount = Math.max(0, Number(document.getElementById('ledgerAmountInput').value || 0));
  if (!title || amount <= 0) return;

  if (!Array.isArray(retirementState.ledger)) retirementState.ledger = [];
  retirementState.ledger.unshift({
    id: 'tx_' + Date.now(),
    date: isoDate,
    type,
    pillar,
    title,
    amount
  });

  // Sync into daily record totals
  const rec = ensureDailyRecord(isoDate);
  if (type === 'income') {
    if (rec.pillarIncome && Object.prototype.hasOwnProperty.call(rec.pillarIncome, pillar)) {
      rec.pillarIncome[pillar] = Number(rec.pillarIncome[pillar] || 0) + amount;
    } else {
      rec.otherIncome = Number(rec.otherIncome || 0) + amount;
    }
  } else {
    rec.expense = Number(rec.expense || 0) + amount;
  }

  saveRetirementState();
  renderRetirementFinanceView();
  refreshLucideIcons();
  showToast(`บันทึกรายการ "${title}" เรียบร้อย!`);
}

function deleteLedgerItem(txId) {
  if (!Array.isArray(retirementState.ledger)) return;
  const tx = retirementState.ledger.find(item => item.id === txId);
  retirementState.ledger = retirementState.ledger.filter(item => item.id !== txId);

  if (tx) {
    const rec = ensureDailyRecord(tx.date);
    const amt = Number(tx.amount || 0);
    if (tx.type === 'income') {
      if (rec.pillarIncome && Object.prototype.hasOwnProperty.call(rec.pillarIncome, tx.pillar)) {
        rec.pillarIncome[tx.pillar] = Math.max(0, Number(rec.pillarIncome[tx.pillar] || 0) - amt);
      } else {
        rec.otherIncome = Math.max(0, Number(rec.otherIncome || 0) - amt);
      }
    } else {
      rec.expense = Math.max(0, Number(rec.expense || 0) - amt);
    }
  }

  saveRetirementState();
  renderRetirementFinanceView();
  refreshLucideIcons();
  showToast('ลบรายการรับ-จ่ายแล้ว');
}

// =========================================================================
// 9. SHARED PDF GENERATOR (HTML2CANVAS + JSPDF)
// =========================================================================
async function exportElementToPDF(elementId, buttonId, prefixName) {
  const reportEl = document.getElementById(elementId);
  const btn = document.getElementById(buttonId);
  if (!reportEl) return;

  const origHtml = btn ? btn.innerHTML : '';
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = `<span>กำลังสร้างไฟล์ PDF...</span>`;
  }
  showToast('กำลังจัดหน้าและสร้างไฟล์ PDF...');

  const dateStamp = new Date().toISOString().slice(0, 10);
  const filename = `${prefixName}_${dateStamp}.pdf`;

  try {
    if (typeof html2canvas !== 'undefined' && window.jspdf && window.jspdf.jsPDF) {
      const canvas = await html2canvas(reportEl, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#FDFBF7',
        logging: false
      });

      const imgData = canvas.toDataURL('image/png');
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });

      const pageWidth = pdf.internal.pageSize.getWidth() - 16;
      const pageHeight = pdf.internal.pageSize.getHeight() - 16;
      const imgProps = pdf.getImageProperties(imgData);
      const scaledHeight = (imgProps.height * pageWidth) / imgProps.width;

      let heightLeft = scaledHeight;
      let position = 8;

      pdf.addImage(imgData, 'PNG', 8, position, pageWidth, scaledHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - scaledHeight + 8;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 8, position, pageWidth, scaledHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(filename);
      showToast(`ดาวน์โหลดไฟล์ ${filename} เรียบร้อยแล้ว!`);
    } else {
      window.print();
      showToast('เปิดหน้าต่างบันทึก PDF เรียบร้อยแล้ว');
    }
  } catch (err) {
    console.error('PDF export error:', err);
    window.print();
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = origHtml;
      refreshLucideIcons();
    }
  }
}

// =========================================================================
// 10. BACKUP / RESTORE JSON
// =========================================================================
function exportBackupJSON() {
  const userTag = (typeof currentSession !== 'undefined' && currentSession?.username) ? currentSession.username : 'owner';
  const payload = {
    version: 'creator_studio_daily_queen_v9',
    account: userTag,
    exportedAt: new Date().toISOString(),
    projects,
    retirementState,
    analyticsHistory
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Creator_Studio_DAILY_QUEEN_${userTag}_Backup_${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('ดาวน์โหลดไฟล์สำรองข้อมูล (.json) ของบัญชีนี้เรียบร้อย!');
}

function importBackupJSON(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (Array.isArray(parsed.projects)) {
        projects = parsed.projects;
        saveProjects();
      }
      if (parsed.retirementState && typeof parsed.retirementState === 'object') {
        retirementState = {
          ...structuredClone(DEFAULT_RETIREMENT_STATE),
          ...parsed.retirementState
        };
        saveRetirementState();
      }
      if (parsed.analyticsHistory && typeof parsed.analyticsHistory === 'object') {
        analyticsHistory = {
          ...analyticsHistory,
          ...parsed.analyticsHistory
        };
        saveAnalyticsHistory();
      }
      selectFirstProjectInCategory(activeCategoryId);
      renderCurrentView();
      showToast('นำเข้าข้อมูลสำรองเรียบร้อยแล้ว!');
    } catch (err) {
      showToast('ไฟล์สำรองไม่ถูกต้อง กรุณาเลือกไฟล์ .json ที่ส่งออกจากระบบ');
    }
    event.target.value = '';
  };
  reader.readAsText(file);
}

// =========================================================================
// 11. ROSTER, SCENE, ANALYTICS & CLIPBOARD HELPERS
// =========================================================================
function setRosterTab(tabName) {
  rosterActiveTab = tabName;
  renderStudioWorkspace();
  refreshLucideIcons();
  hydrateMediaElements();
}

// =========================================================================
// 11A. PUBLISHING PACK: VIDEO COVER, CAPTION & AUDIO TRACKS
// =========================================================================
function ensureProjectPublishing(proj) {
  if (!proj.publishing) {
    proj.publishing = {
      coverMediaId: '',
      coverFileName: '',
      coverAspect: '16:9',
      coverHeadline: '',
      coverPrompt: '',
      caption: '',
      hashtags: '#DailyQueen #CreatorStudio',
      audioTracks: []
    };
  }
  if (!Array.isArray(proj.publishing.audioTracks)) {
    proj.publishing.audioTracks = [];
  }
  return proj.publishing;
}

function renderPublishingMediaPanel(proj) {
  const pub = ensureProjectPublishing(proj);
  const isVerticalCover = pub.coverAspect === '9:16';

  return `
    <div class="bg-white rounded-3xl p-5 border-2 border-purple-200/80 shadow-2xs space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-cream-200">
        <div class="flex flex-wrap items-center gap-2">
          <h3 class="font-extrabold text-sm sm:text-base text-studio-indigo flex items-center gap-2">
            <i data-lucide="send" class="w-4 h-4 text-studio-purple"></i>
            <span>หน้าปกคลิป • วิดีโอ MV • แคปชั่น & พร้อมโพสต์เผยแพร่</span>
          </h3>
          <select
            onchange="updatePublishStatus('${proj.id}', this.value)"
            class="px-2.5 py-1 rounded-full border border-emerald-200 bg-emerald-50 text-emerald-800 text-[11px] font-extrabold"
          >
            ${['กำลังทำ', 'พร้อมโพสต์', 'โพสต์แล้ว'].map(st => `<option value="${st}" ${(pub.status || 'พร้อมโพสต์') === st ? 'selected' : ''}>สถานะ: ${st}</option>`).join('')}
          </select>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onclick="openImageStudioForProject('${proj.id}')"
            class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-studio-black text-xs font-extrabold shadow-xs"
          >
            <i data-lucide="palette" class="w-3.5 h-3.5"></i>
            <span>🎨 แต่งปกหลายแพลตฟอร์ม</span>
          </button>
          <button
            type="button"
            onclick="copySelectedPublishFields('${proj.id}')"
            class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-studio-purple to-pink-600 text-white text-xs font-extrabold shadow-xs"
          >
            <i data-lucide="copy-check" class="w-3.5 h-3.5"></i>
            <span>คัดลอกชุดพร้อมโพสต์ทีเดียว</span>
          </button>
        </div>
      </div>

      <!-- Linked Multi-Platform Cover Pack & Published URLs (Synced with Image Studio & Analytics!) -->
      <div class="bg-purple-50/65 rounded-2xl p-4 border border-purple-200 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-extrabold text-studio-indigo flex items-center gap-1.5">
            <span>🌐</span>
            <span>ลิงก์ผลงานหลายแพลตฟอร์ม (ใส่ลิงก์แล้วระบบรันซิงก์ยอดสถิติให้อัตโนมัติ)</span>
          </span>
          <button type="button" onclick="runAutoSyncSingleProject('${proj.id}')" class="px-2.5 py-1 rounded-lg bg-studio-black text-amber-300 text-[11px] font-extrabold">⚡ รันยอดจากลิงก์ตอนนี้</button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <input type="text" value="${escapeHtml(proj.analytics?.youtubeUrl || '')}" onchange="handleAnalyticsUrlChanged('${proj.id}', 'youtubeUrl', this.value)" placeholder="📺 ลิงก์ YouTube..." class="px-3 py-1.5 rounded-xl bg-white border border-purple-200 text-xs" />
          <input type="text" value="${escapeHtml(proj.analytics?.tiktokUrl || '')}" onchange="handleAnalyticsUrlChanged('${proj.id}', 'tiktokUrl', this.value)" placeholder="📱 ลิงก์ TikTok / Reels..." class="px-3 py-1.5 rounded-xl bg-white border border-purple-200 text-xs" />
          <input type="text" value="${escapeHtml(proj.analytics?.facebookUrl || '')}" onchange="handleAnalyticsUrlChanged('${proj.id}', 'facebookUrl', this.value)" placeholder="📘 ลิงก์ Facebook..." class="px-3 py-1.5 rounded-xl bg-white border border-purple-200 text-xs" />
          <input type="text" value="${escapeHtml(proj.analytics?.distroUrl || '')}" onchange="handleAnalyticsUrlChanged('${proj.id}', 'distroUrl', this.value)" placeholder="🎵 ลิงก์ DistroKid / Spotify / MEB..." class="px-3 py-1.5 rounded-xl bg-white border border-purple-200 text-xs" />
        </div>
        ${(pub.multiCovers || []).length > 0 ? `
          <div class="pt-2 border-t border-purple-200/70 flex flex-wrap items-center gap-1.5">
            <span class="text-[11px] font-extrabold text-studio-purple">ชุดปกที่สร้างไว้ (${pub.multiCovers.length} แพลตฟอร์ม):</span>
            ${pub.multiCovers.map(mc => `
              <a data-media-download-id="${mc.mediaId}" download="${escapeHtml(mc.fileName || 'cover.jpg')}" class="px-2.5 py-1 rounded-lg bg-white hover:bg-purple-100 border border-purple-200 text-[11px] font-bold text-studio-indigo">⬇️ ${escapeHtml(mc.label)}</a>
            `).join('')}
          </div>
        ` : ''}
      </div>

      <!-- Final MV / Ready-to-Post Video Upload (Dual 9:16 & 16:9!) -->
      <div class="bg-indigo-50/60 rounded-2xl p-4 border border-indigo-200 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-extrabold text-studio-indigo flex items-center gap-1.5">
            <i data-lucide="film" class="w-4 h-4 text-indigo-600"></i>
            <span>🚀 วิดีโอ MV / คลิปที่พร้อมโพสต์ (แยกครบ 2 ขนาด: 9:16 แนวตั้ง & 16:9 แนวนอน)</span>
          </span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          ${[
            { key: 'v916', icon: '📱', title: 'วิดีโอพร้อมโพสต์ 9:16 (TikTok / Reels / Shorts)', btnCls: 'bg-fuchsia-600 hover:bg-fuchsia-700', borderCls: 'border-fuchsia-200', item: pub.finalVideos?.v916 || null },
            { key: 'v169', icon: '🖥️', title: 'วิดีโอพร้อมโพสต์ 16:9 (YouTube / Facebook)', btnCls: 'bg-indigo-600 hover:bg-indigo-700', borderCls: 'border-indigo-200', item: pub.finalVideos?.v169 || null }
          ].map(slot => `
            <div class="bg-white rounded-2xl p-3 border-2 ${slot.borderCls} space-y-2.5">
              <div class="flex flex-wrap items-center justify-between gap-1.5">
                <span class="text-xs font-extrabold text-studio-indigo">${slot.icon} ${slot.title}</span>
                <div class="flex items-center gap-1.5">
                  <label class="cursor-pointer inline-flex items-center gap-1 px-2.5 py-1 rounded-lg ${slot.btnCls} text-white text-[11px] font-bold shadow-2xs">
                    <i data-lucide="upload" class="w-3 h-3"></i>
                    <span>${slot.item ? 'เปลี่ยนคลิป' : '+ อัปโหลด'}</span>
                    <input type="file" accept="video/*" onchange="handleUploadDualFinalVideo(event, '${slot.key}', '${proj.id}')" class="hidden" />
                  </label>
                  ${slot.item ? `
                    <button type="button" onclick="removeDualFinalVideo('${slot.key}', '${proj.id}')" class="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold">ลบ</button>
                  ` : ''}
                </div>
              </div>
              ${slot.item ? `
                <video controls data-media-video-id="${slot.item.mediaId}" class="w-full max-h-52 rounded-xl bg-black"></video>
                <div class="flex items-center justify-between text-[11px] text-zinc-500">
                  <span class="truncate">🎬 ${escapeHtml(slot.item.fileName)} ${slot.item.size ? `(${formatFileSize(slot.item.size)})` : ''}</span>
                  <a data-media-download-id="${slot.item.mediaId}" download="${escapeHtml(slot.item.fileName)}" class="text-studio-purple font-bold hover:underline shrink-0">ดาวน์โหลด</a>
                </div>
              ` : `
                <div class="bg-cream-50 rounded-xl p-4 border border-dashed border-cream-200 text-center text-[11px] text-zinc-400">
                  ยังไม่ได้อัปโหลด${slot.title}
                </div>
              `}
            </div>
          `).join('')}
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <!-- Left: Video Cover / Thumbnail -->
        <div class="lg:col-span-5 bg-cream-50/80 rounded-2xl p-4 border border-cream-200 space-y-3">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-extrabold text-studio-indigo flex items-center gap-1.5">
              <i data-lucide="image" class="w-4 h-4 text-studio-purple"></i>
              <span>หน้าปกคลิป (Cover)</span>
            </span>
            <div class="flex items-center gap-1.5">
              <button
                type="button"
                onclick="openImageLibraryPicker('project_cover', '${proj.id}')"
                class="px-2 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 border border-amber-300 text-[10px] font-extrabold text-amber-950"
              >🖼️ เลือกจากคลังภาพ</button>
              <div class="inline-flex bg-white p-0.5 rounded-lg border border-cream-200 text-[10px] font-bold">
                <button
                  type="button"
                  onclick="updatePublishingField('coverAspect', '16:9', true)"
                  class="px-2 py-0.5 rounded ${!isVerticalCover ? 'bg-studio-purple text-white' : 'text-zinc-500'}"
                >16:9</button>
                <button
                  type="button"
                  onclick="updatePublishingField('coverAspect', '9:16', true)"
                  class="px-2 py-0.5 rounded ${isVerticalCover ? 'bg-studio-purple text-white' : 'text-zinc-500'}"
                >9:16</button>
              </div>
            </div>
          </div>

          <div class="flex justify-center">
            <div class="${isVerticalCover ? 'w-44 aspect-[9/16]' : 'w-full aspect-video'} rounded-2xl border-2 border-dashed border-purple-300 bg-white overflow-hidden flex flex-col items-center justify-center relative group">
              ${pub.coverMediaId ? `
                <img
                  data-media-cover-id="${pub.coverMediaId}"
                  alt="หน้าปกคลิป"
                  class="hidden w-full h-full object-cover"
                />
                <div class="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <label class="cursor-pointer px-3 py-1.5 rounded-xl bg-white text-studio-indigo text-xs font-bold shadow">
                    เปลี่ยนปก
                    <input type="file" accept="image/*" onchange="handleUploadProjectCover(event)" class="hidden" />
                  </label>
                  <button
                    type="button"
                    onclick="removeProjectCover()"
                    class="px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-bold shadow"
                  >ลบปก</button>
                </div>
              ` : `
                <label class="cursor-pointer w-full h-full flex flex-col items-center justify-center gap-2 p-4 text-center hover:bg-purple-50/50 transition-colors">
                  <div class="w-10 h-10 rounded-2xl bg-purple-100 text-studio-purple flex items-center justify-center">
                    <i data-lucide="upload-cloud" class="w-5 h-5"></i>
                  </div>
                  <div>
                    <p class="text-xs font-bold text-studio-indigo">คลิกเพื่ออัปโหลดหน้าปกคลิป</p>
                    <p class="text-[10px] text-zinc-400 mt-0.5">รองรับ JPG, PNG, WebP</p>
                  </div>
                  <input type="file" accept="image/*" onchange="handleUploadProjectCover(event)" class="hidden" />
                </label>
              `}
            </div>
          </div>

          ${pub.coverMediaId ? `
            <div class="flex items-center justify-between text-[11px] text-zinc-500">
              <span class="truncate">🖼️ ${escapeHtml(pub.coverFileName || 'cover-image')}</span>
              <div class="flex items-center gap-2 shrink-0">
                <a data-media-download-id="${pub.coverMediaId}" download="${escapeHtml(pub.coverFileName || 'cover.png')}" class="text-studio-purple font-bold hover:underline">ดาวน์โหลด</a>
                <button type="button" onclick="removeProjectCover()" class="text-rose-600 font-bold hover:underline">ลบ</button>
              </div>
            </div>
          ` : ''}

          <div>
            <div class="flex items-center justify-between mb-1">
              <label class="text-[11px] font-bold text-zinc-600">ข้อความพาดหัวบนหน้าปก</label>
              <button type="button" onclick="copyPublishingField('coverHeadline', 'คัดลอกข้อความบนปกแล้ว!')" class="text-[10px] font-bold text-studio-purple hover:underline">ก๊อป</button>
            </div>
            <input
              type="text"
              value="${escapeHtml(pub.coverHeadline || '')}"
              onchange="updatePublishingField('coverHeadline', this.value)"
              placeholder="เช่น EP.1 ความลับในร้านชำปลายซอย..."
              class="w-full px-3 py-1.5 rounded-xl bg-white border border-cream-200 text-xs font-bold text-studio-indigo"
            />
          </div>

          <div>
            <div class="flex items-center justify-between mb-1">
              <label class="text-[11px] font-bold text-zinc-600">Prompt สร้างภาพหน้าปก</label>
              <button type="button" onclick="copyPublishingField('coverPrompt', 'คัดลอก Prompt หน้าปกแล้ว!')" class="text-[10px] font-bold text-studio-purple hover:underline">ก๊อป Prompt</button>
            </div>
            <textarea
              rows="2"
              onchange="updatePublishingField('coverPrompt', this.value)"
              placeholder="ใส่ Prompt สำหรับเจนภาพปก YouTube / TikTok..."
              class="w-full px-3 py-1.5 rounded-xl bg-white border border-cream-200 font-mono text-[11px]"
            >${escapeHtml(pub.coverPrompt || '')}</textarea>
          </div>
        </div>

        <!-- Right: Caption & Hashtags + Project Audio Tracks -->
        <div class="lg:col-span-7 flex flex-col gap-4">
          <!-- Caption & Hashtags -->
          <div class="bg-cream-50/80 rounded-2xl p-4 border border-cream-200 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-extrabold text-studio-indigo flex items-center gap-1.5">
                <i data-lucide="message-square-text" class="w-4 h-4 text-studio-purple"></i>
                <span>แคปชั่นคลิป & แฮชแท็กสำหรับโพสต์</span>
              </span>
              <div class="flex items-center gap-1.5">
                <button
                  type="button"
                  onclick="copyPublishingField('caption', 'คัดลอกเฉพาะแคปชั่นแล้ว!')"
                  class="px-2.5 py-1 rounded-lg bg-white hover:bg-purple-50 border border-cream-200 text-[11px] font-bold text-studio-indigo"
                >ก๊อปแคปชั่น</button>
                <button
                  type="button"
                  onclick="copyCaptionWithHashtags()"
                  class="px-3 py-1 rounded-lg bg-studio-purple hover:bg-purple-700 text-white text-[11px] font-bold shadow-xs"
                >ก๊อปแคปชั่น + แฮชแท็ก</button>
              </div>
            </div>

            <textarea
              rows="3"
              onchange="updatePublishingField('caption', this.value)"
              placeholder="เขียนแคปชั่นโพสต์ TikTok, YouTube, Reels หรือ Facebook ที่นี่..."
              class="w-full px-3 py-2 rounded-xl bg-white border border-cream-200 text-xs leading-relaxed text-zinc-800 focus:outline-none focus:border-studio-purple"
            >${escapeHtml(pub.caption || '')}</textarea>

            <div>
              <label class="block text-[11px] font-bold text-zinc-500 mb-1">แฮชแท็ก (Hashtags)</label>
              <input
                type="text"
                value="${escapeHtml(pub.hashtags || '')}"
                onchange="updatePublishingField('hashtags', this.value)"
                placeholder="#DailyQueen #หนังสั้น #เรื่องเล่าประจำวัน #ฟีด"
                class="w-full px-3 py-1.5 rounded-xl bg-white border border-cream-200 text-xs font-medium text-studio-purple"
              />
            </div>
          </div>

          <!-- Project Audio Tracks -->
          <div class="bg-purple-50/55 rounded-2xl p-4 border border-purple-200 space-y-3 flex-1">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-extrabold text-studio-indigo flex items-center gap-1.5">
                <i data-lucide="headphones" class="w-4 h-4 text-studio-purple"></i>
                <span>คลังไฟล์เสียงของโปรเจกต์ (${pub.audioTracks.length} ไฟล์)</span>
              </span>
              <label class="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-studio-purple hover:bg-purple-700 text-white text-xs font-bold shadow-xs transition-colors">
                <i data-lucide="plus" class="w-3.5 h-3.5"></i>
                <span>+ เพิ่มไฟล์เสียง (MP3 / WAV / M4A)</span>
                <input type="file" accept="audio/*" multiple onchange="handleUploadProjectAudio(event)" class="hidden" />
              </label>
            </div>

            ${pub.audioTracks.length === 0 ? `
              <div class="bg-white/80 rounded-xl p-4 border border-dashed border-purple-300 text-center">
                <p class="text-xs font-semibold text-studio-indigo">ยังไม่มีไฟล์เสียงในโปรเจกต์นี้</p>
                <p class="text-[11px] text-zinc-400 mt-0.5">กดปุ่ม "+ เพิ่มไฟล์เสียง" เพื่ออัปโหลดเสียงพากย์ เสียงเพลง เพลงเด็ก หรือไฟล์พอดแคสต์มาเปิดฟังได้เลย</p>
              </div>
            ` : `
              <div class="space-y-2.5">
                ${pub.audioTracks.map(track => `
                  <div class="bg-white rounded-xl p-3 border border-purple-100 space-y-2 shadow-2xs">
                    <div class="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value="${escapeHtml(track.title || track.fileName || 'ไฟล์เสียง')}"
                        onchange="updateProjectAudioTitle('${track.id}', this.value)"
                        class="flex-1 min-w-0 px-2 py-0.5 rounded-lg bg-cream-50 border border-cream-200 text-xs font-bold text-studio-indigo"
                      />
                      <span class="text-[10px] font-semibold text-zinc-400 shrink-0">${formatFileSize(track.size)}</span>
                      <a
                        data-media-download-id="${track.mediaId}"
                        download="${escapeHtml(track.fileName || 'audio.mp3')}"
                        title="ดาวน์โหลดไฟล์เสียง"
                        class="p-1.5 rounded-lg bg-cream-100 hover:bg-purple-100 text-studio-indigo shrink-0"
                      >
                        <i data-lucide="download" class="w-3.5 h-3.5"></i>
                      </a>
                      <button
                        type="button"
                        onclick="removeProjectAudioTrack('${track.id}')"
                        title="ลบไฟล์เสียงนี้"
                        class="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 shrink-0"
                      >
                        <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                      </button>
                    </div>
                    <audio controls data-media-audio-id="${track.mediaId}" class="w-full h-9"></audio>
                  </div>
                `).join('')}
              </div>
            `}
          </div>
        </div>
      </div>
    </div>
  `;
}

function updatePublishingField(field, value, shouldRerender = false) {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  const pub = ensureProjectPublishing(proj);
  pub[field] = value;
  proj.updatedAt = 'เมื่อสักครู่';
  saveProjects();
  if (shouldRerender) {
    renderStudioWorkspace();
    refreshLucideIcons();
    hydrateMediaElements();
  }
}

function copyPublishingField(field, msg) {
  const proj = projects.find(p => p.id === activeProjectId);
  const val = proj?.publishing?.[field] || '';
  if (!val.trim()) return showToast('ยังไม่มีข้อความในช่องนี้');
  copyToClipboard(val, msg || 'คัดลอกเรียบร้อยแล้ว!');
}

function copyCaptionWithHashtags() {
  const proj = projects.find(p => p.id === activeProjectId);
  const pub = proj?.publishing;
  const caption = (pub?.caption || '').trim();
  const hashtags = (pub?.hashtags || '').trim();
  const combined = [caption, hashtags].filter(Boolean).join('\n\n');
  if (!combined) return showToast('กรุณากรอกแคปชั่นหรือแฮชแท็กก่อน');
  copyToClipboard(combined, 'คัดลอกแคปชั่น + แฮชแท็ก เรียบร้อย!');
}

async function handleUploadProjectCover(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  const pub = ensureProjectPublishing(proj);
  try {
    if (pub.coverMediaId) {
      await deleteMediaBlob(pub.coverMediaId);
    }
    const mediaId = `cover_${proj.id}_${Date.now()}`;
    await saveMediaBlob(mediaId, file);
    pub.coverMediaId = mediaId;
    pub.coverFileName = file.name;
    proj.updatedAt = 'เมื่อสักครู่';
    saveProjects();
    renderStudioWorkspace();
    refreshLucideIcons();
    hydrateMediaElements();
    showToast(`อัปโหลดหน้าปก "${file.name}" เรียบร้อย!`);
  } catch (err) {
    console.error(err);
    showToast('ไม่สามารถบันทึกภาพหน้าปกได้');
  }
  event.target.value = '';
}

async function removeProjectCover() {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj?.publishing?.coverMediaId) return;
  await deleteMediaBlob(proj.publishing.coverMediaId);
  proj.publishing.coverMediaId = '';
  proj.publishing.coverFileName = '';
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
  hydrateMediaElements();
  showToast('ลบหน้าปกคลิปแล้ว');
}

async function handleUploadProjectAudio(event, targetProjId) {
  const files = Array.from(event.target.files || []);
  if (files.length === 0) return;
  const proj = projects.find(p => p.id === (targetProjId || activeProjectId));
  if (!proj) return;
  const pub = ensureProjectPublishing(proj);
  try {
    for (const file of files) {
      const mediaId = `audio_${proj.id}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      await saveMediaBlob(mediaId, file);
      pub.audioTracks.push({
        id: 'trk_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
        mediaId,
        title: file.name.replace(/\.[^/.]+$/, ''),
        fileName: file.name,
        size: file.size,
        mimeType: file.type
      });
    }
    proj.updatedAt = 'เมื่อสักครู่';
    saveProjects();
    renderCurrentView();
    showToast(`เพิ่มไฟล์เสียง ${files.length} ไฟล์เรียบร้อย!`);
  } catch (err) {
    console.error(err);
    showToast('ไม่สามารถบันทึกไฟล์เสียงได้');
  }
  event.target.value = '';
}

function updateProjectAudioTitle(trackId, newTitle) {
  const proj = projects.find(p => p.id === activeProjectId);
  const trk = proj?.publishing?.audioTracks?.find(t => t.id === trackId);
  if (!trk) return;
  trk.title = newTitle;
  saveProjects();
}

async function removeProjectAudioTrack(trackId) {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj?.publishing?.audioTracks) return;
  const trk = proj.publishing.audioTracks.find(t => t.id === trackId);
  if (trk?.mediaId) {
    await deleteMediaBlob(trk.mediaId);
  }
  proj.publishing.audioTracks = proj.publishing.audioTracks.filter(t => t.id !== trackId);
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
  hydrateMediaElements();
  showToast('ลบไฟล์เสียงเรียบร้อยแล้ว');
}

async function handleUploadSceneAudio(event, sceneId) {
  const file = event.target.files?.[0];
  if (!file) return;
  const proj = projects.find(p => p.id === activeProjectId);
  const sc = proj?.scenes?.find(s => s.id === sceneId);
  if (!proj || !sc) return;
  try {
    if (sc.audioMediaId) {
      await deleteMediaBlob(sc.audioMediaId);
    }
    const mediaId = `sc_audio_${sc.id}_${Date.now()}`;
    await saveMediaBlob(mediaId, file);
    sc.audioMediaId = mediaId;
    sc.audioFileName = file.name;
    sc.audioSize = file.size;
    saveProjects();
    renderStudioWorkspace();
    refreshLucideIcons();
    hydrateMediaElements();
    showToast(`เพิ่มเสียงใน "${sc.title}" เรียบร้อย!`);
  } catch (err) {
    console.error(err);
    showToast('ไม่สามารถบันทึกไฟล์เสียงฉากนี้ได้');
  }
  event.target.value = '';
}

async function removeSceneAudio(sceneId) {
  const proj = projects.find(p => p.id === activeProjectId);
  const sc = proj?.scenes?.find(s => s.id === sceneId);
  if (!sc?.audioMediaId) return;
  await deleteMediaBlob(sc.audioMediaId);
  sc.audioMediaId = '';
  sc.audioFileName = '';
  sc.audioSize = 0;
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
  hydrateMediaElements();
  showToast('ลบเสียงประจำฉากนี้แล้ว');
}

function updateProjectField(field, value) {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  proj[field] = value;
  proj.updatedAt = 'เมื่อสักครู่';
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
}

function addRosterCharacter() {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  if (!Array.isArray(proj.characters)) proj.characters = [];
  proj.characters.push({
    id: 'char_' + Date.now(),
    type: 'คน / มนุษย์',
    name: `ตัวละครที่ ${proj.characters.length + 1}`,
    prompt: ''
  });
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
  showToast('เพิ่มโปรไฟล์ตัวละครใหม่แล้ว');
}

function updateRosterCharacter(charId, field, value) {
  const proj = projects.find(p => p.id === activeProjectId);
  const ch = proj?.characters?.find(c => c.id === charId);
  if (!ch) return;
  ch[field] = value;
  saveProjects();
  if (field === 'name') {
    renderStudioWorkspace();
    refreshLucideIcons();
  }
}

function deleteRosterCharacter(charId) {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  proj.characters = (proj.characters || []).filter(c => c.id !== charId);
  (proj.scenes || []).forEach(sc => {
    sc.characterIds = (sc.characterIds || []).filter(id => id !== charId);
  });
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
}

function copyRosterCharacterPrompt(charId) {
  const proj = projects.find(p => p.id === activeProjectId);
  const ch = proj?.characters?.find(c => c.id === charId);
  if (!ch?.prompt?.trim()) return showToast('กรุณากรอก Prompt ตัวละครก่อน');
  copyToClipboard(ch.prompt, `คัดลอก Prompt ตัวละคร "${ch.name}" แล้ว!`);
}

function addRosterLocation() {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  if (!Array.isArray(proj.locations)) proj.locations = [];
  proj.locations.push({
    id: 'loc_' + Date.now(),
    type: 'ในร่ม / ห้อง',
    name: `ฉากหลังหลักที่ ${proj.locations.length + 1}`,
    prompt: ''
  });
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
  showToast('เพิ่มฉากหลังหลักใหม่แล้ว');
}

function updateRosterLocation(locId, field, value) {
  const proj = projects.find(p => p.id === activeProjectId);
  const loc = proj?.locations?.find(l => l.id === locId);
  if (!loc) return;
  loc[field] = value;
  saveProjects();
  if (field === 'name') {
    renderStudioWorkspace();
    refreshLucideIcons();
  }
}

function deleteRosterLocation(locId) {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  proj.locations = (proj.locations || []).filter(l => l.id !== locId);
  (proj.scenes || []).forEach(sc => {
    if (sc.locationId === locId) sc.locationId = '';
  });
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
}

function copyRosterLocationPrompt(locId) {
  const proj = projects.find(p => p.id === activeProjectId);
  const loc = proj?.locations?.find(l => l.id === locId);
  if (!loc?.prompt?.trim()) return showToast('กรุณากรอก Prompt ฉากหลังก่อน');
  copyToClipboard(loc.prompt, `คัดลอก Prompt ฉากหลัง "${loc.name}" แล้ว!`);
}

function toggleCharacterInScene(sceneId, charId) {
  const proj = projects.find(p => p.id === activeProjectId);
  const sc = proj?.scenes?.find(s => s.id === sceneId);
  if (!sc) return;
  if (!Array.isArray(sc.characterIds)) sc.characterIds = [];
  sc.characterIds = sc.characterIds.includes(charId)
    ? sc.characterIds.filter(id => id !== charId)
    : [...sc.characterIds, charId];
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
}

function toggleLocationInScene(sceneId, locId) {
  const proj = projects.find(p => p.id === activeProjectId);
  const sc = proj?.scenes?.find(s => s.id === sceneId);
  if (!sc) return;
  sc.locationId = sc.locationId === locId ? '' : locId;
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
}

function moveScene(sceneId, direction) {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj?.scenes) return;
  const idx = proj.scenes.findIndex(s => s.id === sceneId);
  const targetIdx = idx + direction;
  if (idx < 0 || targetIdx < 0 || targetIdx >= proj.scenes.length) return;
  const temp = proj.scenes[idx];
  proj.scenes[idx] = proj.scenes[targetIdx];
  proj.scenes[targetIdx] = temp;
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
}

function duplicateScene(sceneId) {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj?.scenes) return;
  const idx = proj.scenes.findIndex(s => s.id === sceneId);
  if (idx < 0) return;
  const copy = structuredClone(proj.scenes[idx]);
  copy.id = 'sc_' + Date.now();
  copy.title = `${copy.title} (สำเนา)`;
  proj.scenes.splice(idx + 1, 0, copy);
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
  showToast('ทำสำเนาฉากเรียบร้อย!');
}

function buildCombinedPromptText(project, scene, ratio) {
  const parts = [];
  const selectedChars = (project.characters || []).filter(c => (scene.characterIds || []).includes(c.id));
  selectedChars.forEach(c => {
    if (c.prompt && c.prompt.trim()) parts.push(`[Character: ${c.name}] ${c.prompt.trim()}`);
  });
  const selectedLoc = (project.locations || []).find(l => l.id === scene.locationId);
  if (selectedLoc && selectedLoc.prompt && selectedLoc.prompt.trim()) {
    parts.push(`[Location: ${selectedLoc.name}] ${selectedLoc.prompt.trim()}`);
  }
  const rawScenePrompt = ratio === '9:16' ? (scene.prompt916 || '') : (scene.prompt169 || '');
  if (rawScenePrompt.trim()) parts.push(`[Scene Action ${ratio}] ${rawScenePrompt.trim()}`);
  return parts.join('\n');
}

function copyCombinedScenePrompt(sceneId, ratio) {
  const proj = projects.find(p => p.id === activeProjectId);
  const sc = proj?.scenes?.find(s => s.id === sceneId);
  if (!proj || !sc) return;
  const combined = buildCombinedPromptText(proj, sc, ratio);
  if (!combined.trim()) return showToast('ยังไม่มีข้อความ Prompt ในฉากนี้');
  copyToClipboard(combined, `คัดลอก Prompt ${ratio} + ตัวละคร & ฉากหลัง เรียบร้อย!`);
}

function switchWorkspaceCategory(catId) {
  activeCategoryId = catId;
  selectFirstProjectInCategory(catId);
  renderStudioWorkspace();
  refreshLucideIcons();
}

function selectWorkspaceProject(projId) {
  activeProjectId = projId;
  selectedSceneIds.clear();
  updateFloatingBar();
  renderStudioWorkspace();
  refreshLucideIcons();
}

function toggleSceneEye(sceneId) {
  const proj = projects.find(p => p.id === activeProjectId);
  const sc = proj?.scenes?.find(s => s.id === sceneId);
  if (!sc) return;
  sc.isOpen = !sc.isOpen;
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
}

function toggleAllEyes(openVal) {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj?.scenes) return;
  proj.scenes.forEach(s => { s.isOpen = openVal; });
  saveProjects();
  renderStudioWorkspace();
  refreshLucideIcons();
}

function toggleSceneCheckbox(sceneId, checked) {
  if (checked) selectedSceneIds.add(sceneId);
  else selectedSceneIds.delete(sceneId);
  renderStudioWorkspace();
  refreshLucideIcons();
  updateFloatingBar();
}

function toggleSelectAllScenes(checked) {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj?.scenes) return;
  if (checked) proj.scenes.forEach(s => selectedSceneIds.add(s.id));
  else selectedSceneIds.clear();
  renderStudioWorkspace();
  refreshLucideIcons();
  updateFloatingBar();
}

function clearSceneSelection() {
  selectedSceneIds.clear();
  renderStudioWorkspace();
  refreshLucideIcons();
  updateFloatingBar();
}

function updateSceneField(sceneId, field, value) {
  const proj = projects.find(p => p.id === activeProjectId);
  const sc = proj?.scenes?.find(s => s.id === sceneId);
  if (!sc) return;
  sc[field] = value;
  saveProjects();
}

function updateEbookMeta(field, value) {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  if (!proj.ebookMeta) proj.ebookMeta = {};
  proj.ebookMeta[field] = value;
  saveProjects();
  if (field === 'subType') {
    renderStudioWorkspace();
    refreshLucideIcons();
  }
}

function updateShortFilmMeta(field, value) {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  if (!proj.shortFilmMeta) proj.shortFilmMeta = {};
  proj.shortFilmMeta[field] = value;
  saveProjects();
  if (field === 'subType') {
    renderStudioWorkspace();
    refreshLucideIcons();
  }
}

function updateStoryMeta(field, value) {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  if (!proj.storyMeta) proj.storyMeta = {};
  proj.storyMeta[field] = value;
  saveProjects();
  if (field === 'subType') {
    renderStudioWorkspace();
    refreshLucideIcons();
  }
}

function copyStoryMusicStyle() {
  const proj = projects.find(p => p.id === activeProjectId);
  const txt = proj?.storyMeta?.musicStylePrompt || '';
  if (!txt.trim()) return showToast('กรุณากรอก Style ดนตรีก่อน');
  copyToClipboard(txt, 'คัดลอก Style ดนตรีเด็กเรียบร้อย!');
}

function updateMusicField(field, value) {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  if (!proj.musicStudio) proj.musicStudio = { stylePrompt: '', lyrics: '', timedLines: [] };
  proj.musicStudio[field] = value;
  saveProjects();
}

// Confirmation modal helpers
function openConfirmModal(title, message, onConfirm) {
  document.getElementById('confirmModalTitle').textContent = title;
  document.getElementById('confirmModalMessage').textContent = message;
  pendingConfirmAction = onConfirm;
  document.getElementById('confirmModal').classList.remove('hidden');
  refreshLucideIcons();
}

function closeConfirmModal() {
  document.getElementById('confirmModal').classList.add('hidden');
  pendingConfirmAction = null;
}

function executeConfirmAction() {
  if (typeof pendingConfirmAction === 'function') {
    pendingConfirmAction();
  }
  closeConfirmModal();
}

function requestDeleteScene(sceneId) {
  const proj = projects.find(p => p.id === activeProjectId);
  const sc = proj?.scenes?.find(s => s.id === sceneId);
  openConfirmModal(
    'ยืนยันการลบฉากนี้?',
    `ต้องการลบ "${sc?.title || 'ฉากนี้'}" ออกจากโปรเจกต์หรือไม่?`,
    () => {
      proj.scenes = (proj.scenes || []).filter(s => s.id !== sceneId);
      selectedSceneIds.delete(sceneId);
      saveProjects();
      renderStudioWorkspace();
      refreshLucideIcons();
      updateFloatingBar();
      showToast('ลบฉากเรียบร้อยแล้ว');
    }
  );
}

function requestDeleteProject(projId) {
  const proj = projects.find(p => p.id === projId);
  openConfirmModal(
    'ยืนยันการลบโปรเจกต์?',
    `ต้องการลบ "${proj?.title || 'โปรเจกต์นี้'}" พร้อมฉากทั้งหมดในเรื่องหรือไม่?`,
    () => {
      projects = projects.filter(p => p.id !== projId);
      saveProjects();
      selectFirstProjectInCategory(activeCategoryId);
      renderStudioWorkspace();
      refreshLucideIcons();
      showToast('ลบโปรเจกต์เรียบร้อยแล้ว');
    }
  );
}

function updateFloatingBar() {
  const bar = document.getElementById('floatingCopyBar');
  const badge = document.getElementById('selectedCountBadge');
  const dialBtnText = document.getElementById('batchDialogueBtnText');
  const proj = projects.find(p => p.id === activeProjectId);

  if (selectedSceneIds.size > 0 && proj && currentTab === 'studio' && studioSubView === 'workspace') {
    bar.classList.remove('hidden');
    badge.textContent = selectedSceneIds.size;
    dialBtnText.textContent = proj.category === 'music_mv'
      ? 'ก๊อปท่อนเพลง'
      : proj.category === 'story'
        ? 'ก๊อปบทเล่า+เนื้อเพลง'
        : 'ก๊อปบทพูด';
  } else {
    bar.classList.add('hidden');
  }
}

function copySingleField(sceneId, field) {
  const proj = projects.find(p => p.id === activeProjectId);
  const sc = proj?.scenes?.find(s => s.id === sceneId);
  const text = sc?.[field] || '';
  if (!text.trim()) return showToast('ยังไม่มีข้อความในช่องนี้');
  copyToClipboard(text);
}

function copyMusicField(field) {
  const proj = projects.find(p => p.id === activeProjectId);
  const text = proj?.musicStudio?.[field] || '';
  if (!text.trim()) return showToast('ยังไม่มีข้อความในช่องนี้');
  copyToClipboard(text);
}

function batchCopySelected(mode) {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj?.scenes) return;
  const picked = proj.scenes.filter(s => selectedSceneIds.has(s.id));
  if (picked.length === 0) return;

  const isMV = proj.category === 'music_mv';
  const isStory = proj.category === 'story';
  const chunks = picked.map(sc => {
    if (mode === 'prompt_9_16_full') return `=== ${sc.title} (9:16 + ตัวละคร & ฉากหลัง) ===\n${buildCombinedPromptText(proj, sc, '9:16')}`;
    if (mode === 'prompt_16_9_full') return `=== ${sc.title} (16:9 + ตัวละคร & ฉากหลัง) ===\n${buildCombinedPromptText(proj, sc, '16:9')}`;
    if (mode === 'prompt_9_16') return `[${sc.title} — 9:16]\n${sc.prompt916 || '-'}`;
    if (mode === 'prompt_16_9') return `[${sc.title} — 16:9]\n${sc.prompt169 || '-'}`;
    if (mode === 'dialogue') {
      if (isMV) return `[${sc.title}]\n${sc.lyricCue || '-'}`;
      if (isStory) {
        return `[${sc.title}]\nบทเล่า: ${sc.dialogue || '-'}${sc.songLyrics ? `\nเนื้อเพลงเด็ก:\n${sc.songLyrics}` : ''}`;
      }
      return `[${sc.title}]\n${sc.dialogue || '-'}`;
    }
    return `=== ${sc.title} ===\n${buildCombinedPromptText(proj, sc, '9:16')}\n\n${buildCombinedPromptText(proj, sc, '16:9')}\n${
      isMV ? `ท่อนเพลง: ${sc.lyricCue || '-'}` : `บทพูด: ${sc.dialogue || '-'}`
    }${isStory && sc.songLyrics ? `\nเนื้อเพลงเด็ก:\n${sc.songLyrics}` : ''}`;
  });

  copyToClipboard(chunks.join('\n\n------------------------------\n\n'), `คัดลอก ${picked.length} ฉากที่เลือกเรียบร้อย!`);
}

function setAnalyticsFilter(catId) {
  analyticsCategoryFilter = catId;
  renderEconomicAnalyticsView();
  refreshLucideIcons();
}

function jumpToProjectAnalytics(catId) {
  analyticsCategoryFilter = catId;
  setMainTab('analytics');
}

function updateProjectAnalytics(projId, field, value) {
  const proj = projects.find(p => p.id === projId);
  if (!proj) return;
  if (!proj.analytics) proj.analytics = {};
  proj.analytics[field] = value;

  // Automatically recalculate total viewsYear when platform views change
  if (['ytViews', 'ttViews', 'fbViews'].includes(field)) {
    const sumPlatforms = Number(proj.analytics.ytViews || 0) + Number(proj.analytics.ttViews || 0) + Number(proj.analytics.fbViews || 0);
    if (sumPlatforms > 0) {
      proj.analytics.viewsYear = sumPlatforms;
      if (!proj.analytics.viewsMonth || proj.analytics.viewsMonth > sumPlatforms) {
        proj.analytics.viewsMonth = sumPlatforms;
      }
    }
  }

  saveProjects();
  snapshotCurrentAnalyticsToDate(analyticsHistory.selectedDate || getTodayIsoAnyYear(), true);
  if (currentTab === 'analytics') {
    renderEconomicAnalyticsView();
  }
  refreshLucideIcons();
  showToast('บันทึกและคำนวณยอดสถิติอัตโนมัติเรียบร้อย!');
}

function toggleYoutubeApiKeyBox() {
  window.showYtApiKeyBox = !window.showYtApiKeyBox;
  renderEconomicAnalyticsView();
  refreshLucideIcons();
}

function saveYoutubeApiKey() {
  const key = (document.getElementById('youtubeApiKeyInput')?.value || '').trim();
  if (key) localStorage.setItem('dq_youtube_api_key', key);
  else localStorage.removeItem('dq_youtube_api_key');
  window.showYtApiKeyBox = false;
  showToast(key ? 'บันทึก YouTube API Key แล้ว กำลังรันดึงยอดสด...' : 'ล้าง YouTube API Key แล้ว');
  runAutoSyncAllProjectLinks();
}

function extractYouTubeVideoId(url) {
  if (!url) return '';
  const m = String(url).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([A-Za-z0-9_-]{11})/);
  return m ? m[1] : '';
}

async function handleAnalyticsUrlChanged(projId, field, urlValue) {
  const proj = projects.find(p => p.id === projId);
  if (!proj) return;
  if (!proj.analytics) proj.analytics = {};
  proj.analytics[field] = (urlValue || '').trim();
  saveProjects();
  if (proj.analytics[field]) {
    await runAutoSyncSingleProject(projId);
  }
}

async function runAutoSyncSingleProject(projId, silent = false) {
  const proj = projects.find(p => p.id === projId);
  if (!proj) return false;
  if (!proj.analytics) proj.analytics = {};
  const an = proj.analytics;
  const ytApiKey = (localStorage.getItem('dq_youtube_api_key') || '').trim();
  let fetchedRealYt = false;
  let verifiedLinks = 0;

  // 1. Live YouTube Data API v3 fetch if API key is configured & valid YouTube ID exists
  const ytId = extractYouTubeVideoId(an.youtubeUrl);
  if (ytId) {
    verifiedLinks++;
    if (ytApiKey) {
      try {
        const res = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${encodeURIComponent(ytId)}&key=${encodeURIComponent(ytApiKey)}`);
        if (res.ok) {
          const data = await res.json();
          const stats = data?.items?.[0]?.statistics;
          if (stats && stats.viewCount !== undefined) {
            const liveViews = Number(stats.viewCount || 0);
            const prevYt = Number(an.ytViews || 0);
            const delta = Math.max(0, liveViews - prevYt);
            an.ytViews = liveViews;
            if (delta > 0) an.viewsToday = Number(an.viewsToday || 0) + delta;
            fetchedRealYt = true;
          }
        }
      } catch (err) {
        console.warn('YouTube API fetch warning:', err);
      }
    }
  }

  if (an.tiktokUrl && /^https?:\/\//i.test(an.tiktokUrl)) verifiedLinks++;
  if (an.facebookUrl && /^https?:\/\//i.test(an.facebookUrl)) verifiedLinks++;
  if (an.distroUrl && /^https?:\/\//i.test(an.distroUrl)) verifiedLinks++;

  // Auto-roll up platform views into total viewsYear & viewsMonth
  const platformSum = Number(an.ytViews || 0) + Number(an.ttViews || 0) + Number(an.fbViews || 0);
  if (platformSum > 0) {
    an.viewsYear = Math.max(Number(an.viewsYear || 0), platformSum);
    if (!an.viewsMonth) an.viewsMonth = platformSum;
  }

  const nowTime = new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
  an.lastSyncedAt = `${nowTime}${fetchedRealYt ? ' (YT สด ✓)' : verifiedLinks > 0 ? ` (${verifiedLinks} ลิงก์ ✓)` : ''}`;
  saveProjects();

  if (currentTab === 'analytics') {
    renderEconomicAnalyticsView();
    refreshLucideIcons();
  } else if (currentTab === 'publish') {
    renderPublishHubView();
    refreshLucideIcons();
    hydrateMediaElements();
  }
  snapshotCurrentAnalyticsToDate(analyticsHistory.selectedDate || getTodayIsoAnyYear(), true);
  if (!silent) {
    if (fetchedRealYt) {
      showToast(`⚡ ดึงยอดวิวสดจาก YouTube ของ "${proj.title}" สำเร็จ! (${an.ytViews.toLocaleString()} วิว)`);
    } else if (verifiedLinks > 0) {
      showToast(`⚡ ซิงก์ลิงก์ (${verifiedLinks} แพลตฟอร์ม) และรวมยอดของ "${proj.title}" อัตโนมัติแล้ว!`);
    } else {
      showToast('กรุณาวางลิงก์ผลงาน (YouTube / TikTok / Facebook) ก่อนรันยอด');
    }
  }
  return true;
}

async function runAutoSyncAllProjectLinks() {
  showToast('⚡ กำลังรันซิงก์ยอดจากลิงก์ทุกผลงาน...');
  for (const p of projects) {
    await runAutoSyncSingleProject(p.id, true);
  }
  if (currentTab === 'analytics') {
    renderEconomicAnalyticsView();
    refreshLucideIcons();
  } else if (currentTab === 'publish') {
    renderPublishHubView();
    refreshLucideIcons();
    hydrateMediaElements();
  }
  snapshotCurrentAnalyticsToDate(analyticsHistory.selectedDate || getTodayIsoAnyYear(), true);
  showToast(`⚡ รันอัปเดตยอดจากลิงก์ครบทั้ง ${projects.length} ผลงานเรียบร้อย!`);
}

function copyAnalyticsSummaryForAI() {
  const lines = ['=== สรุปสถิติผลงานทั้ง 6 ช่อง ==='];
  CATEGORIES.forEach(c => {
    const cProjs = projects.filter(p => p.category === c.id);
    const d = cProjs.reduce((s, p) => s + Number(p.analytics?.viewsToday || 0), 0);
    const m = cProjs.reduce((s, p) => s + Number(p.analytics?.viewsMonth || 0), 0);
    const y = cProjs.reduce((s, p) => s + Number(p.analytics?.viewsYear || 0), 0);
    lines.push(`• ${c.name}: วันนี้ ${d.toLocaleString()} | เดือนนี้ ${m.toLocaleString()} | ปีนี้ ${y.toLocaleString()} วิว`);
  });
  copyToClipboard(lines.join('\n'), 'คัดลอกสรุปตัวเลขเรียบร้อย!');
}

function copyToClipboard(text, msg = 'คัดลอกเรียบร้อยแล้ว!') {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(() => showToast(msg))
      .catch(() => fallbackCopy(text, msg));
  } else {
    fallbackCopy(text, msg);
  }
}

function fallbackCopy(text, msg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.left = '-9999px';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(msg);
  } catch (err) {
    showToast('ไม่สามารถคัดลอกได้');
  }
  document.body.removeChild(ta);
}

// =========================================================================
// 12. MODALS (CREATE PROJECT, CREATE SCENE, RESET)
// =========================================================================
function populateCategoryDropdown() {
  const sel = document.getElementById('newProjectCategory');
  if (!sel) return;
  sel.innerHTML = CATEGORIES.map(c => `<option value="${c.id}">${c.emoji} ${c.name}</option>`).join('');
}

function toggleCategorySubFieldsInModal() {
  const cat = document.getElementById('newProjectCategory').value;
  const ebBox = document.getElementById('ebookSubTypeModalField');
  const sfBox = document.getElementById('shortFilmSubTypeModalField');
  const stBox = document.getElementById('storySubTypeModalField');
  if (ebBox) ebBox.classList.toggle('hidden', cat !== 'ebook');
  if (sfBox) sfBox.classList.toggle('hidden', cat !== 'short_film');
  if (stBox) stBox.classList.toggle('hidden', cat !== 'story');
}

function openNewProjectModal() {
  document.getElementById('newProjectCategory').value = activeCategoryId;
  toggleCategorySubFieldsInModal();
  document.getElementById('newProjectTitle').value = '';
  document.getElementById('newProjectEpisode').value = '';
  const skInp = document.getElementById('newProjectSkills');
  if (skInp) skInp.value = '';
  document.getElementById('newProjectEbookAudience').value = '';
  document.getElementById('newProjectEbookPlatform').value = '';
  document.getElementById('newProjectShortFilmMood').value = '';
  document.getElementById('newProjectShortFilmTheme').value = '';
  document.getElementById('newProjectStoryAgeMood').value = '';
  document.getElementById('newProjectStoryMoral').value = '';
  document.getElementById('newProjectModal').classList.remove('hidden');
  refreshLucideIcons();
}

function closeNewProjectModal() {
  document.getElementById('newProjectModal').classList.add('hidden');
}

function handleCreateProject(e) {
  e.preventDefault();
  const catId = document.getElementById('newProjectCategory').value;
  const title = document.getElementById('newProjectTitle').value.trim();
  const episode = document.getElementById('newProjectEpisode').value.trim();
  const skills = (document.getElementById('newProjectSkills')?.value || '').trim();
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
    analytics: { youtubeUrl: '', facebookUrl: '', tiktokUrl: '', viewsToday: 0, viewsMonth: 0, prevMonthViews: 0, viewsYear: 0, ytViews: 0, fbViews: 0, ttViews: 0 },
    ...(isEbook ? {
      ebookMeta: {
        subType: document.getElementById('newProjectEbookType').value,
        audience: document.getElementById('newProjectEbookAudience').value.trim() || 'วัยทำงาน • อ่านง่าย',
        platform: document.getElementById('newProjectEbookPlatform').value.trim()
      }
    } : {}),
    ...(isShortFilm ? {
      shortFilmMeta: {
        subType: document.getElementById('newProjectShortFilmType').value,
        mood: document.getElementById('newProjectShortFilmMood').value.trim() || 'อบอุ่น เป็นธรรมชาติ',
        theme: document.getElementById('newProjectShortFilmTheme').value.trim()
      }
    } : {}),
    ...(isStory ? {
      storyMeta: {
        subType: document.getElementById('newProjectStoryType').value,
        ageMood: document.getElementById('newProjectStoryAgeMood').value.trim() || '0-2 ขวบ • อบอุ่นนุ่มนวล',
        moral: document.getElementById('newProjectStoryMoral').value.trim(),
        musicStylePrompt: ''
      }
    } : {}),
    ...(isMV ? {
      musicStudio: { stylePrompt: '', lyrics: '[Intro]\n\n[Verse 1]\n\n[Chorus]\n\n[Bridge]\n\n[Outro]\n' }
    } : {}),
    scenes: [{
      id: 'sc_' + Date.now() + '_1',
      title: isMV ? 'ฉาก MV ที่ 1 : เปิดเพลง' : isEbook ? 'บทที่ 1 : บทนำ' : 'ฉากที่ 1 : เปิดเรื่อง',
      characterIds: [defaultCharId],
      locationId: defaultLocId,
      prompt916: '',
      prompt169: '',
      dialogue: '',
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
  currentTab = 'studio';
  closeNewProjectModal();
  updateTopTabButtons();
  renderCurrentView();
  showToast(`สร้าง "${title}" เรียบร้อยแล้ว!`);
}

function openNewSceneModal() {
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;
  const nextNum = (proj.scenes || []).length + 1;
  const isEbook = proj.category === 'ebook';
  const isMV = proj.category === 'music_mv';
  const isStory = proj.category === 'story';
  const isContent = proj.category === 'content';

  document.getElementById('newSceneTitle').value = isMV
    ? `ฉาก MV ที่ ${nextNum} : ชื่อฉากใหม่`
    : isEbook
      ? `บทที่ ${nextNum} : ชื่อบทใหม่`
      : `ฉากที่ ${nextNum} : ชื่อฉากใหม่`;

  const locSel = document.getElementById('newSceneLocationSelect');
  const locs = proj.locations || [];
  locSel.innerHTML = `<option value="">-- ไม่ระบุฉากหลัง --</option>` +
    locs.map((l, i) => `<option value="${l.id}" ${i === 0 ? 'selected' : ''}>${escapeHtml(l.name)}</option>`).join('');

  const charWrap = document.getElementById('newSceneCharsCheckboxes');
  const chars = proj.characters || [];
  charWrap.innerHTML = chars.length === 0
    ? `<span class="text-[11px] text-zinc-400">ยังไม่มีตัวละคร</span>`
    : chars.map((c, i) => `
      <label class="inline-flex items-center gap-1 bg-white px-2 py-1 rounded-lg border border-purple-200 text-[11px] font-medium cursor-pointer">
        <input type="checkbox" name="newSceneCharPick" value="${c.id}" ${i === 0 ? 'checked' : ''} class="accent-purple-600" />
        <span>${escapeHtml(c.name)}</span>
      </label>
    `).join('');

  document.getElementById('newSceneBasePrompt').value = '';
  document.getElementById('newSceneDialogue').value = '';
  document.getElementById('newSceneSongLyrics').value = '';
  document.getElementById('newSceneExtraNote').value = '';
  document.getElementById('newSceneDialogueLabel').textContent = isMV
    ? 'ท่อนเพลงอ้างอิงในฉาก MV'
    : isEbook
      ? 'เนื้อหา / ต้นฉบับบทนี้'
      : 'บทพูด / คำบรรยาย';
  document.getElementById('newSceneSongLyricsWrapper').classList.toggle('hidden', !isStory);
  document.getElementById('newSceneExtraNoteWrapper').classList.toggle('hidden', !isContent);
  document.getElementById('newSceneModal').classList.remove('hidden');
  refreshLucideIcons();
}

function closeNewSceneModal() {
  document.getElementById('newSceneModal').classList.add('hidden');
}

function handleCreateScene(e) {
  e.preventDefault();
  const proj = projects.find(p => p.id === activeProjectId);
  if (!proj) return;

  const title = document.getElementById('newSceneTitle').value.trim();
  const locationId = document.getElementById('newSceneLocationSelect').value;
  const pickedCharIds = Array.from(document.querySelectorAll('input[name="newSceneCharPick"]:checked')).map(el => el.value);
  const basePrompt = document.getElementById('newSceneBasePrompt').value.trim();
  const dialogueVal = document.getElementById('newSceneDialogue').value.trim();
  const songLyricsVal = document.getElementById('newSceneSongLyrics').value.trim();
  const extraNoteVal = document.getElementById('newSceneExtraNote').value.trim();
  const isMV = proj.category === 'music_mv';

  const cleaned = basePrompt.replace(/--ar\s+\d+:\d+/gi, '').trim();
  const prompt916 = cleaned ? `Vertical 9:16 shot, ${cleaned} --ar 9:16` : '';
  const prompt169 = cleaned ? `Widescreen 16:9 shot, ${cleaned} --ar 16:9` : '';

  proj.scenes.push({
    id: 'sc_' + Date.now(),
    title: title || `ฉากที่ ${proj.scenes.length + 1}`,
    characterIds: pickedCharIds,
    locationId,
    prompt916,
    prompt169,
    dialogue: isMV ? '' : dialogueVal,
    lyricCue: isMV ? dialogueVal : '',
    songLyrics: songLyricsVal,
    extraNote: extraNoteVal,
    isOpen: true
  });

  saveProjects();
  closeNewSceneModal();
  renderStudioWorkspace();
  refreshLucideIcons();
  showToast('เพิ่มฉากใหม่เรียบร้อย!');
}

function openResetModal() {
  document.getElementById('resetModal').classList.remove('hidden');
  refreshLucideIcons();
}

function closeResetModal() {
  document.getElementById('resetModal').classList.add('hidden');
}

function confirmResetData() {
  projects = structuredClone(DEFAULT_PROJECTS);
  retirementState = structuredClone(DEFAULT_RETIREMENT_STATE);
  saveProjects();
  saveRetirementState();
  activeCategoryId = 'ebook';
  selectFirstProjectInCategory(activeCategoryId);
  closeResetModal();
  renderCurrentView();
  showToast('คืนค่าข้อมูลตัวอย่างเริ่มต้นทั้งหมดเรียบร้อย!');
}

function formatCompactNumber(num) {
  const n = Number(num || 0);
  if (n >= 1000000) return (n / 1000000).toFixed(2).replace(/\.00$/, '') + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return n.toString();
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toastNotification');
  const txt = document.getElementById('toastMessage');
  if (!el || !txt) return;
  txt.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

window.addEventListener('DOMContentLoaded', initApp);

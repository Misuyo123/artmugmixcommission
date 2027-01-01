// ★ 자주 바꾸는 내용은 이 파일에서만 고치세요 ★
// 따옴표와 쉼표는 지우지 마세요. 줄바꿈은 \n 입니다.

// 1) 소개 글
const INTRO = "J-POP 커버를 중심으로 보컬 믹스·마스터링을 작업합니다.\n원곡의 분위기는 살리고, 목소리의 매력이 잘 들리도록.";

// 2) 작업 일정 안내
const SCHEDULE = "";

// 3) 기본 가격 (숫자만, 쉼표 없이)
const PRICES = {
  allInOne: 50000,  // 올인원
  mix: 30000,       // 믹스 · 마스터링
  edit: 30000,      // 보컬 에딧
  chorus: 10000,    // 후렴
  verse: 20000      // 1절
};

// 3-1) 할인가: 할인할 때만 할인된 금액을 적으세요. 0이면 할인 없음.
const SALE = {
  allInOne: 0,      // 올인원
  mix: 0,           // 믹스 · 마스터링
  edit: 0,          // 보컬 에딧
  chorus: 0,        // 후렴
  verse: 0          // 1절
};

// 3-2) 추가 금액 (숫자만, 쉼표 없이)
const FEES = {
  track: 4000,         // 트랙 초과 1개당 (일반)
  shortTrack: 2000,    // 트랙 초과 1개당 (쇼츠·1절)
  length: 5000,        // 4분 30초 초과, 30초마다
  harmony: 10000,      // 인공 화음 (일반, 1인당)
  shortHarmony: 5000,  // 인공 화음 (쇼츠·1절, 1인당)
  effect: 5000,        // 번거로운 효과음 (시작 금액)
  rush3: 20000,        // 3일 마감
  rush2: 35000,        // 2일 마감
  rush24: 15000        // 24시간 마감 (쇼츠·1절만 해당)
};

// 3-3) 믹스 전후 비교: 한 줄이 한 곡이에요. 줄을 복사하면 곡이 추가돼요.
const COMPARE = [
  {"title": "Higma - SKYLINE Cover by Manaka", "before": "before.mp3",  "after": "after.mp3"},
  {"title": "Neru & z'5 - The Disease Called Love Cover by MANAKA", "before": "before2.mp3", "after": "after2.mp3"},
  // {"title": "노래 제목 3", "before": "before3.mp3", "after": "after3.mp3"},
];
// 아트머그에 코드를 붙여넣는 방식이면 "https://아이디.github.io/저장소이름/" 을 적으세요.
const AUDIO_BASE = "";

// 4) 포트폴리오: 한 줄을 복사해 붙이면 추가돼요. 위에 있을수록 먼저 나와요.
// category: edit, shorts, solo, duet, group / video: 유튜브 주소를 그대로 붙여넣기
const PORTFOLIO = [
  // ───── EDIT ─────
  {"category": "edit", "video": "https://youtu.be/Cm5CUihFdw8", "name": "Saya - Karasu", "work": "Vocal Edit"},
  {"category": "edit", "video": "https://youtu.be/vXE74Nj3HgI", "name": "Saya - Brain rot", "work": "Vocal Edit"},

  // ───── SHORTS ─────
  {"category": "shorts", "video": "https://youtu.be/J7dpS3cY5Ug", "name": "모하 Moha - Pioneer", "work": "Vocal Edit & Vocal Mixing & Mastering"},
  {"category": "shorts", "video": "https://youtu.be/lDYEZsPsjCE", "name": "Mill - 로스트원의 호곡", "work": "Vocal Edit & Vocal Mixing & Mastering"},
  {"category": "shorts", "video": "https://youtu.be/dNHSMB62OwQ", "name": "MANAKA - 병명은 사랑이었다", "work": "Vocal Edit & Vocal Mixing & Mastering"},
  {"category": "shorts", "video": "https://youtu.be/jpeRDhefBrE", "name": "MANAKA - AIYOU", "work": "Vocal Edit & Vocal Mixing & Mastering"},
  {"category": "shorts", "video": "https://www.youtube.com/shorts/JjasxqS9zeY", "name": "MANAKA - Culture", "work": "Vocal Edit & Vocal Mixing & Mastering"},

  // ───── SOLO ─────
  {"category": "solo", "video": "https://youtu.be/GlzaPFcin9o", "name": "유스 Youth - 취한줄을 모르고", "work": "Vocal Edit & Mixing & Mastering"},
  {"category": "solo", "video": "https://youtu.be/ly8iNb9DQgw", "name": "유스 Youth - 신 같네", "work": "Vocal Edit & Vocal Mixing & Mastering"},
  {"category": "solo", "video": "https://youtu.be/rtS03JvuYHI", "name": "콩나뭉 - RAIN", "work": "Vocal Mixing & Mastering"},
  {"category": "solo", "video": "https://youtu.be/LIWMQscXz5Q", "name": "란타나 - 17살의 노래", "work": "Vocal Edit & Mixing & Mastering"},
  {"category": "solo", "video": "https://youtu.be/zfUix4YkLMM", "name": "I2NU - CHAINSAW BLOOD", "work": "Vocal Edit & Mixing & Mastering"},
  {"category": "solo", "video": "https://youtu.be/D3CRt9gnXcc", "name": "K_Merald - Kiss Kiss Kiss", "work": "Vocal Edit & Mixing & Mastering"},
  {"category": "solo", "video": "https://youtu.be/krP99_SZfdU", "name": "MANAKA - 창천의 스누즈", "work": "Vocal Edit & Mixing & Mastering"},


  // ───── DUET ─────
  {"category": "duet", "video": "https://youtu.be/ybgejBeUUqE", "name": "MANAKA x 134340 - 하늘 노래", "work": "Vocal Edit & Mixing & Mastering"},
  {"category": "duet", "video": "https://youtu.be/cez09sZMFXI", "name": "MANAKA x Mxu - Blue Ambience", "work": "Vocal Edit & Vocal Mixing & Mastering"},
  {"category": "duet", "video": "https://youtu.be/pXeaFCZCu5g", "name": "NYONG x K_MERALD - One Two Three", "work": "Vocal Mixing & Mastering"},
  {"category": "duet", "video": "https://youtu.be/KAOX-VZlADc", "name": "MANAKA x Parun - Where shall we go", "work": "Vocal Edit & Vocal Mixing & Mastering"},
  {"category": "duet", "video": "https://youtu.be/1Yic-BZG4Y8", "name": "MANAKA x UJU - 크림소다와 샹들리에", "work": "Vocal Edit & Vocal Mixing & Mastering"},
  {"category": "duet", "video": "https://youtu.be/W3Ey62Lvqro", "name": "MANAKA x UJU - PLATONIC GIRL", "work": "Vocal Mixing & Mastering"},

  // ───── GROUP ─────
  {"category": "group", "video": "https://youtu.be/_8gxYkod0AI", "name": "Team Oxy - Beat Eater", "work": "Vocal Mixing & Mastering"},
  {"category": "group", "video": "https://youtu.be/79c-uoS8OYQ", "name": "8人 - El Tango Egoista", "work": "Vocal Edit & Vocal Mixing & Mastering"},
  {"category": "group", "video": "https://youtu.be/rUB0QxsF4sA", "name": "Team NCN - Pandemic", "work": "Vocal Mixing & Mastering"},
];

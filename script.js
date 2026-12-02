/* =========================================================
   i18n (국제화) 시스템
   ========================================================= */

const i18n = {
  ko: {
    settings: "설정",
    language: "언어",
    bgColor: "배경색",
    bgOpacity: "배경 투명도",
    bgImage: "배경 이미지",
    clearImage: "이미지 제거",
    font: "시간 폰트",
    textColors: "텍스트 색상",
    clockColor: "시간",
    dateColor: "날짜",
    messageColor: "응원문구",
    serviceColor: "서비스",
    timeFormat: "시간 형식",
    weather: "날씨",
    enterSearch: "검색",
    mail: "메일",
    cafe: "카페",
    blog: "블로그",
    mybox: "MYBOX",
    shopping: "쇼핑",
    news: "뉴스",
    map: "지도",
    webtoon: "웹툰",
    clearQuery: "검색어 지우기",
    searchLabel: "네이버 검색어",
    placeholder: "검색어를 입력하세요",
    openSettings: "설정 열기",
    closeSettings: "설정 닫기",
    myLocation: "내 위치",
    weatherDetail: "네이버 날씨 자세히 보기",
    minTemp: "최저",
    maxTemp: "최고",
    bgOpacityHint: "배경 이미지를 넣으면 조절할 수 있어요",
    imageSaveFailed: "이미지를 저장하지 못했어요. 더 작은 이미지를 사용해 주세요.",
    imageLoadFailed: "이미지를 불러오지 못했어요.",
    wClear: "맑음",
    wClearNight: "맑은 밤",
    wMostlyClear: "대체로 맑음",
    wPartlyCloudy: "구름 조금",
    wOvercast: "흐림",
    wFog: "안개",
    wDrizzle: "이슬비",
    wRain: "비",
    wShowers: "소나기",
    wSleet: "진눈깨비",
    wSnow: "눈",
    wThunder: "뇌우",
    wClouds: "구름",
    finance: "증권",
    papago: "파파고",
    calendar: "캘린더",
    sports: "스포츠",
    focusSearch: "검색창으로",
    suggestionsLabel: "추천 검색어",
    autocomplete: "검색어 자동완성",
    on: "켜기",
    off: "끄기",
    originalHome: "원래 네이버 홈",
    shortcuts: "바로가기",
    shortcutsHint: "체크한 항목만 표시돼요. 화살표로 순서를 바꿀 수 있어요.",
    moveUp: "위로",
    moveDown: "아래로",
    removeShortcut: "삭제",
    shortcutNamePh: "이름 (예: 깃허브)",
    shortcutUrlPh: "주소 (예: github.com)",
    addShortcut: "바로가기 추가",
    nameRequired: "이름을 입력해 주세요.",
    invalidUrl: "http 또는 https 주소를 입력해 주세요.",
    shortcutLimit: "직접 추가한 바로가기는 최대 12개까지예요.",
    sync: "설정 동기화",
    syncOn: "브라우저에 로그인하고 동기화를 켜 두면 다른 PC와 설정이 자동으로 맞춰져요. 배경 이미지는 이 PC에만 저장돼요.",
    syncOff: "이 환경에서는 동기화를 사용할 수 없어요.",
    resetSettings: "설정 초기화",
    resetConfirm: "한 번 더 누르면 모든 설정이 초기화돼요",
    resetDone: "설정을 초기화했어요.",
    dailyMessages: [
      "오늘도 화이팅! 당신은 충분히 잘하고 있어요.",
      "새로운 하루가 시작됐어요. 긍정적으로 즐겨봐요!",
      "작은 노력이 모여 큰 성공을 이룬답니다.",
      "오늘의 도전을 두려워하지 마세요.",
      "당신의 노력은 절대 헛되지 않습니다.",
      "행복한 하루를 위해 미소를 지어봐요.",
      "오늘도 최선을 다하는 당신을 응원해요!",
      "힘들 땐 한 걸음씩 천천히 나아가도 괜찮아요.",
      "당신은 더 큰 것을 이룰 수 있는 사람이에요.",
      "매일이 새로운 기회이고 새로운 시작이에요.",
      "오늘의 작은 성취도 축하할 가치가 있어요.",
      "당신의 노력과 시간은 소중합니다.",
      "어제보다 오늘이 더 나을 거예요!",
      "이 순간도 당신을 성장시키고 있습니다.",
      "긍정의 마음으로 하루를 시작해봐요.",
      "당신의 꿈은 반드시 이루어질 거예요.",
      "오늘 하루도 소중하니까 즐겨봐요!",
      "힘내요! 당신은 충분히 훌륭합니다.",
      "모든 일이 잘되길 바랄게요!",
      "오늘도 함께 응원하고 있습니다!",
    ]
  },
  en: {
    settings: "Settings",
    language: "Language",
    bgColor: "Background Color",
    bgOpacity: "Background Opacity",
    bgImage: "Background Image",
    clearImage: "Clear Image",
    font: "Clock Font",
    textColors: "Text Colors",
    clockColor: "Clock",
    dateColor: "Date",
    messageColor: "Message",
    serviceColor: "Services",
    timeFormat: "Time Format",
    weather: "Weather",
    enterSearch: "Search",
    mail: "Mail",
    cafe: "Cafe",
    blog: "Blog",
    mybox: "MYBOX",
    shopping: "Shopping",
    news: "News",
    map: "Map",
    webtoon: "Webtoon",
    clearQuery: "Clear search",
    searchLabel: "NAVER search",
    placeholder: "Search NAVER",
    openSettings: "Open settings",
    closeSettings: "Close settings",
    myLocation: "My location",
    weatherDetail: "See weather on NAVER",
    minTemp: "Low",
    maxTemp: "High",
    bgOpacityHint: "Available when a background image is set",
    imageSaveFailed: "Couldn't save the image. Please try a smaller one.",
    imageLoadFailed: "Couldn't load the image.",
    wClear: "Clear",
    wClearNight: "Clear night",
    wMostlyClear: "Mostly clear",
    wPartlyCloudy: "Partly cloudy",
    wOvercast: "Overcast",
    wFog: "Fog",
    wDrizzle: "Drizzle",
    wRain: "Rain",
    wShowers: "Showers",
    wSleet: "Sleet",
    wSnow: "Snow",
    wThunder: "Thunderstorm",
    wClouds: "Cloudy",
    finance: "Finance",
    papago: "Papago",
    calendar: "Calendar",
    sports: "Sports",
    focusSearch: "Focus search",
    suggestionsLabel: "Search suggestions",
    autocomplete: "Search Suggestions",
    on: "On",
    off: "Off",
    originalHome: "Original NAVER home",
    shortcuts: "Shortcuts",
    shortcutsHint: "Only checked items are shown. Use the arrows to reorder.",
    moveUp: "Move up",
    moveDown: "Move down",
    removeShortcut: "Remove",
    shortcutNamePh: "Name (e.g. GitHub)",
    shortcutUrlPh: "URL (e.g. github.com)",
    addShortcut: "Add shortcut",
    nameRequired: "Please enter a name.",
    invalidUrl: "Please enter an http or https URL.",
    shortcutLimit: "You can add up to 12 custom shortcuts.",
    sync: "Settings Sync",
    syncOn: "Sign in to your browser and turn on sync to keep settings in step across PCs. The background image stays on this PC.",
    syncOff: "Sync isn't available here.",
    resetSettings: "Reset settings",
    resetConfirm: "Click again to reset all settings",
    resetDone: "Settings have been reset.",
    dailyMessages: [
      "You're doing great today! Keep it up!",
      "A new day has begun. Enjoy it with positivity!",
      "Small efforts lead to big success.",
      "Don't be afraid of today's challenges.",
      "Your efforts are never wasted.",
      "Smile and enjoy your day!",
      "You're doing amazing! I'm rooting for you!",
      "When it's hard, take one step at a time.",
      "You can achieve great things.",
      "Every day is a new opportunity and fresh start.",
      "Even small achievements today deserve celebration.",
      "Your time and effort are precious.",
      "Today will be better than yesterday!",
      "This moment is helping you grow.",
      "Start your day with a positive mind.",
      "Your dreams will surely come true.",
      "Make today count and enjoy it!",
      "Stay strong! You're more than enough.",
      "I hope everything goes well for you!",
      "Keep going! I'm cheering for you!",
    ]
  },
  ja: {
    settings: "設定",
    language: "言語",
    bgColor: "背景色",
    bgOpacity: "背景の透明度",
    bgImage: "背景画像",
    clearImage: "画像を削除",
    font: "時間フォント",
    textColors: "テキストの色",
    clockColor: "時間",
    dateColor: "日付",
    messageColor: "メッセージ",
    serviceColor: "サービス",
    timeFormat: "時間形式",
    weather: "天気",
    enterSearch: "検索",
    mail: "メール",
    cafe: "カフェ",
    blog: "ブログ",
    mybox: "MYBOX",
    shopping: "ショッピング",
    news: "ニュース",
    map: "マップ",
    webtoon: "ウェブトゥーン",
    clearQuery: "検索語をクリア",
    searchLabel: "NAVER検索",
    placeholder: "検索語を入力してください",
    openSettings: "設定を開く",
    closeSettings: "設定を閉じる",
    myLocation: "現在地",
    weatherDetail: "NAVERで天気を見る",
    minTemp: "最低",
    maxTemp: "最高",
    bgOpacityHint: "背景画像を設定すると調整できます",
    imageSaveFailed: "画像を保存できませんでした。小さい画像をお試しください。",
    imageLoadFailed: "画像を読み込めませんでした。",
    wClear: "晴れ",
    wClearNight: "晴れた夜",
    wMostlyClear: "おおむね晴れ",
    wPartlyCloudy: "晴れ時々曇り",
    wOvercast: "曇り",
    wFog: "霧",
    wDrizzle: "霧雨",
    wRain: "雨",
    wShowers: "にわか雨",
    wSleet: "みぞれ",
    wSnow: "雪",
    wThunder: "雷雨",
    wClouds: "曇り",
    finance: "証券",
    papago: "Papago",
    calendar: "カレンダー",
    sports: "スポーツ",
    focusSearch: "検索欄へ",
    suggestionsLabel: "検索候補",
    autocomplete: "検索候補",
    on: "オン",
    off: "オフ",
    originalHome: "元のNAVERホーム",
    shortcuts: "ショートカット",
    shortcutsHint: "チェックした項目だけが表示されます。矢印で並べ替えできます。",
    moveUp: "上へ",
    moveDown: "下へ",
    removeShortcut: "削除",
    shortcutNamePh: "名前 (例: GitHub)",
    shortcutUrlPh: "URL (例: github.com)",
    addShortcut: "ショートカットを追加",
    nameRequired: "名前を入力してください。",
    invalidUrl: "http または https のURLを入力してください。",
    shortcutLimit: "追加できるショートカットは最大12個です。",
    sync: "設定の同期",
    syncOn: "ブラウザにログインして同期をオンにすると、他のPCと設定が自動で揃います。背景画像はこのPCにのみ保存されます。",
    syncOff: "この環境では同期を利用できません。",
    resetSettings: "設定をリセット",
    resetConfirm: "もう一度押すとすべての設定がリセットされます",
    resetDone: "設定をリセットしました。",
    dailyMessages: [
      "今日も頑張ってください！素晴らしい一日になります。",
      "新しい一日が始まりました。楽しく過ごしましょう！",
      "小さな努力が大きな成功につながります。",
      "今日の挑戦を恐れないでください。",
      "あなたの努力は決して無駄ではありません。",
      "笑顔で素敵な一日を過ごしましょう！",
      "あなたは十分に素晴らしい人です。応援しています！",
      "辛い時は一歩ずつ進みましょう。",
      "あなたはもっと大きなことを成し遂げられます。",
      "毎日が新しい機会と新しい始まりです。",
      "今日の小さな成功も祝う価値があります。",
      "あなたの時間と努力は貴重です。",
      "昨日より今日がもっと良い一日になります！",
      "この瞬間もあなたを成長させています。",
      "ポジティブな気持ちで一日を始めましょう。",
      "あなたの夢は必ず実現します。",
      "今日も大切にして楽しんでください！",
      "頑張ってください！あなたは十分です。",
      "すべてが上手くいくことを願っています！",
      "応援しています。頑張ってください！",
    ]
  },
  zh: {
    settings: "设置",
    language: "语言",
    bgColor: "背景颜色",
    bgOpacity: "背景不透明度",
    bgImage: "背景图像",
    clearImage: "清除图像",
    font: "时钟字体",
    textColors: "文字颜色",
    clockColor: "时间",
    dateColor: "日期",
    messageColor: "消息",
    serviceColor: "服务",
    timeFormat: "时间格式",
    weather: "天气",
    enterSearch: "搜索",
    mail: "邮件",
    cafe: "咖啡馆",
    blog: "博客",
    mybox: "MYBOX",
    shopping: "购物",
    news: "新闻",
    map: "地图",
    webtoon: "网络漫画",
    clearQuery: "清除搜索词",
    searchLabel: "NAVER 搜索",
    placeholder: "请输入搜索词",
    openSettings: "打开设置",
    closeSettings: "关闭设置",
    myLocation: "我的位置",
    weatherDetail: "在 NAVER 查看天气",
    minTemp: "最低",
    maxTemp: "最高",
    bgOpacityHint: "设置背景图像后可调整",
    imageSaveFailed: "无法保存图像，请使用较小的图像。",
    imageLoadFailed: "无法加载图像。",
    wClear: "晴",
    wClearNight: "晴朗的夜晚",
    wMostlyClear: "大部晴朗",
    wPartlyCloudy: "少云",
    wOvercast: "阴",
    wFog: "雾",
    wDrizzle: "毛毛雨",
    wRain: "雨",
    wShowers: "阵雨",
    wSleet: "雨夹雪",
    wSnow: "雪",
    wThunder: "雷雨",
    wClouds: "多云",
    finance: "证券",
    papago: "Papago",
    calendar: "日历",
    sports: "体育",
    focusSearch: "聚焦搜索框",
    suggestionsLabel: "搜索建议",
    autocomplete: "搜索建议",
    on: "开启",
    off: "关闭",
    originalHome: "原版 NAVER 首页",
    shortcuts: "快捷方式",
    shortcutsHint: "只显示勾选的项目。可用箭头调整顺序。",
    moveUp: "上移",
    moveDown: "下移",
    removeShortcut: "删除",
    shortcutNamePh: "名称 (例: GitHub)",
    shortcutUrlPh: "网址 (例: github.com)",
    addShortcut: "添加快捷方式",
    nameRequired: "请输入名称。",
    invalidUrl: "请输入 http 或 https 网址。",
    shortcutLimit: "最多可添加 12 个自定义快捷方式。",
    sync: "设置同步",
    syncOn: "登录浏览器并开启同步后，设置会在多台电脑间自动同步。背景图像仅保存在这台电脑上。",
    syncOff: "此环境无法使用同步。",
    resetSettings: "重置设置",
    resetConfirm: "再点击一次将重置所有设置",
    resetDone: "设置已重置。",
    dailyMessages: [
      "今天也要加油！你正在做得很好。",
      "新的一天开始了。让我们积极地享受它！",
      "小小的努力会积累成大的成功。",
      "不要害怕今天的挑战。",
      "你的努力永远不会白费。",
      "微笑面对美好的一天吧。",
      "你在做得很好！我为你加油！",
      "困难时可以慢慢前进。",
      "你能成就更大的事情。",
      "每一天都是新的机会和新的开始。",
      "今天的小成就也值得庆祝。",
      "你的时间和努力都很珍贵。",
      "今天会比昨天更美好！",
      "这一刻也在帮助你成长。",
      "用积极的心态开始新的一天。",
      "你的梦想一定会实现。",
      "今天也要好好珍惜和享受！",
      "加油！你已经够好了。",
      "希望一切顺利！",
      "我在为你加油！继续努力！",
    ]
  }
};

/* =========================================================
   설정 저장소
   - 화면에는 localStorage 값을 바로 적용해서 깜빡임 없이 표시
   - 같은 값을 chrome.storage.sync에도 올려서 다른 PC와 동기화
   - 배경 이미지, 날씨/응원문구 캐시는 이 PC에만 저장 (sync 용량 제한)
   ========================================================= */

const LS_PREFIX = "naver_minimal_";

// 기존 사용자의 설정이 그대로 유지되도록 localStorage 키 이름은 예전과 동일하게 사용
const SETTING_DEFS = {
  lang: { key: "lang", def: "ko" },
  timeFormat: { key: "time_format", def: "24h" },
  clockFont: { key: "clock_font", def: "inter" },
  clockColor: { key: "clock_color", def: "#f2f3f5" },
  dateColor: { key: "date_color", def: "#858994" },
  messageColor: { key: "message_color", def: "#03c75a" },
  serviceColor: { key: "service_color", def: "#a2a6b0" },
  bgColor: { key: "bg_color", def: "#101114" },
  bgOpacity: { key: "bg_opacity", def: "100" },
  autocomplete: { key: "autocomplete", def: "on" },
  shortcuts: { key: "shortcuts", def: "" }
};
const SETTING_NAMES = Object.keys(SETTING_DEFS);
const BG_IMAGE_KEY = "naver_minimal_bg_image";

function getSetting(name) {
  const def = SETTING_DEFS[name];
  const value = localStorage.getItem(LS_PREFIX + def.key);
  return value === null ? def.def : value;
}

function setSetting(name, value) {
  const def = SETTING_DEFS[name];
  try {
    if (value === null || value === undefined) {
      localStorage.removeItem(LS_PREFIX + def.key);
    } else {
      localStorage.setItem(LS_PREFIX + def.key, String(value));
    }
  } catch (error) {
    console.warn("설정 저장 실패:", error);
  }
  scheduleSyncPush();
}

function snapshotSettings() {
  const values = {};
  for (const name of SETTING_NAMES) {
    const value = localStorage.getItem(LS_PREFIX + SETTING_DEFS[name].key);
    if (value !== null) values[name] = value;
  }
  return values;
}

function writeSnapshot(values) {
  for (const name of SETTING_NAMES) {
    const key = LS_PREFIX + SETTING_DEFS[name].key;
    const value = values ? values[name] : undefined;
    if (typeof value === "string") localStorage.setItem(key, value);
    else localStorage.removeItem(key);
  }
}

// 키 순서와 상관없이 비교할 수 있도록 정해진 순서로 문자열화
function canonical(values) {
  return JSON.stringify(SETTING_NAMES.map(name => [name, values?.[name] ?? null]));
}

/* ---------- chrome.storage.sync 동기화 ---------- */

const syncStorage = (() => {
  try {
    return (typeof chrome !== "undefined" && chrome.storage && chrome.storage.sync) ? chrome.storage.sync : null;
  } catch (e) {
    return null;
  }
})();
const SYNC_KEY = "naver_minimal_settings";
const SYNC_DEBOUNCE = 1000; // 슬라이더·색상 드래그 중에 쓰기 한도를 넘지 않도록 묶어서 전송

let syncTimer = null;
let lastPushedAt = 0;

function scheduleSyncPush() {
  if (!syncStorage) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(pushSettingsNow, SYNC_DEBOUNCE);
}

async function pushSettingsNow() {
  clearTimeout(syncTimer);
  syncTimer = null;
  if (!syncStorage) return;
  const updatedAt = Date.now();
  lastPushedAt = updatedAt;
  try {
    await syncStorage.set({ [SYNC_KEY]: { values: snapshotSettings(), updatedAt } });
  } catch (error) {
    console.warn("설정 동기화 실패:", error);
  }
}

function applyRemoteSettings(remote) {
  const values = remote && remote.values ? remote.values : {};
  if (canonical(values) === canonical(snapshotSettings())) return;
  writeSnapshot(values);
  applyAllSettings();
}

async function initSync() {
  if (!syncStorage) return;
  try {
    const result = await syncStorage.get(SYNC_KEY);
    const remote = result ? result[SYNC_KEY] : null;
    if (remote && remote.values) {
      applyRemoteSettings(remote); // 이미 동기화된 설정이 있으면 그걸 따름
    } else {
      await pushSettingsNow(); // 처음이면 이 PC 설정을 올림
    }
  } catch (error) {
    console.warn("동기화 설정을 불러오지 못했습니다:", error);
  }

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "sync" || !changes[SYNC_KEY]) return;
    const remote = changes[SYNC_KEY].newValue;
    if (!remote) return;
    if (syncTimer) return; // 이 PC에서 바꾼 값이 아직 전송 전이면 이 PC 값이 우선
    if ((remote.updatedAt || 0) <= lastPushedAt) return; // 내가 보낸 값의 메아리 또는 더 오래된 값
    applyRemoteSettings(remote);
  });
}

/* =========================================================
   현재 언어 및 UI 요소 선택
   ========================================================= */

let currentLanguage = getSetting("lang");

function t(key) {
  return i18n[currentLanguage]?.[key] ?? i18n.ko[key] ?? key;
}

const $ = id => document.getElementById(id);

const clockElement = $("clock");
const ampmElement = $("ampm");
const dateElement = $("date");
const searchForm = $("searchForm");
const queryInput = $("query");
const clearButton = $("clearButton");
const suggestionsList = $("suggestions");
const dailyMessageElement = $("dailyMessage");
const servicesNav = $("servicesNav");

const weatherBadge = $("weatherBadge");
const weatherIcon = $("weatherIcon");
const weatherTemp = $("weatherTemp");
const weatherDesc = $("weatherDesc");
const weatherCity = $("weatherCity");

const settingsPanel = $("settingsPanel");
const settingsToggle = $("settingsToggle");
const settingsClose = $("settingsClose");
const originalHomeLink = $("originalHomeLink");
const langButtons = document.querySelectorAll(".lang-btn");
const acButtons = document.querySelectorAll(".format-btn[data-ac]");
const bgColorInput = $("bgColorInput");
const bgOpacitySlider = $("bgOpacitySlider");
const opacityValue = $("opacityValue");
const opacityControl = document.querySelector(".opacity-control");
const bgImageInput = $("bgImageInput");
const bgImageStatus = $("bgImageStatus");
const clearBgBtn = $("clearBgBtn");
const bodyElement = $("bodyElement");

const fontButtons = document.querySelectorAll(".font-btn");
const formatButtons = document.querySelectorAll(".format-btn[data-format]");
const COLOR_INPUTS = {
  clockColor: $("clockColorInput"),
  dateColor: $("dateColorInput"),
  messageColor: $("messageColorInput"),
  serviceColor: $("serviceColorInput")
};

const shortcutList = $("shortcutList");
const shortcutAddForm = $("shortcutAddForm");
const shortcutNameInput = $("shortcutNameInput");
const shortcutUrlInput = $("shortcutUrlInput");
const shortcutAddBtn = $("shortcutAddBtn");
const shortcutStatus = $("shortcutStatus");

const resetBtn = $("resetBtn");
const resetStatus = $("resetStatus");

const fontMap = {
  inter: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  georgia: '"Georgia", serif',
  playfair: '"Playfair Display", serif',
  poppins: '"Poppins", sans-serif',
  courier: '"Courier New", monospace',
  "roboto-mono": '"Roboto Mono", monospace',
  "space-mono": '"Space Mono", monospace',
  outfit: '"Outfit", sans-serif',
  times: '"Times New Roman", serif',
  syne: '"Syne", sans-serif'
};

const LOCALES = { ko: "ko-KR", en: "en-US", ja: "ja-JP", zh: "zh-CN" };

function getLocale() {
  return LOCALES[currentLanguage] || LOCALES.ko;
}

function setStatus(element, message, ok = false) {
  if (!element) return;
  element.textContent = message || "";
  element.hidden = !message;
  element.classList.toggle("ok", !!ok);
}

/* =========================================================
   시간 및 날짜 업데이트
   ========================================================= */

function getDateString(date) {
  // 언어별 날짜 표기는 브라우저 Intl에 맡김 (예: 2026년 12월 2일 수요일 / Wednesday, December 2, 2026)
  return new Intl.DateTimeFormat(getLocale(), {
    year: "numeric", month: "long", day: "numeric", weekday: "long"
  }).format(date);
}

function updateDateTime() {
  const now = new Date();
  const timeFormat = getSetting("timeFormat");

  if (timeFormat === "12h") {
    const hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'pm' : 'am';
    const displayHours = hours % 12 || 12;

    clockElement.textContent = `${displayHours}:${minutes}`;
    ampmElement.textContent = ampm;
  } else {
    clockElement.textContent = new Intl.DateTimeFormat(getLocale(), {
      hour: "2-digit", minute: "2-digit", hour12: false
    }).format(now);
    ampmElement.textContent = '';
  }

  dateElement.textContent = getDateString(now);
}

/* =========================================================
   하루 응원문구 (하루에 한 번만)
   ========================================================= */

function getDailyMessage() {
  // 문장 대신 "번호"를 하루 단위로 저장 → 언어를 바꿔도 같은 문구가 해당 언어로 표시됨
  const today = new Date().toDateString();
  const messages = i18n[currentLanguage]?.dailyMessages || i18n.ko.dailyMessages;
  const cachedDate = localStorage.getItem("naver_minimal_message_date");
  let index = parseInt(localStorage.getItem("naver_minimal_message_index"), 10);

  if (cachedDate !== today || !(index >= 0 && index < messages.length)) {
    index = Math.floor(Math.random() * messages.length);
    localStorage.setItem("naver_minimal_message_date", today);
    localStorage.setItem("naver_minimal_message_index", String(index));
  }
  localStorage.removeItem("naver_minimal_message"); // 예전 버전 캐시 정리

  return messages[index];
}

function updateDailyMessage() {
  const message = getDailyMessage();
  dailyMessageElement.textContent = message;
}

/* =========================================================
   언어 변경
   ========================================================= */

function setText(id, key) {
  const el = $(id);
  if (el) el.textContent = t(key);
}

function updateUITexts() {
  document.documentElement.lang = currentLanguage;

  // 설정 패널
  setText("settingsTitle", "settings");
  setText("langLabel", "language");
  setText("autocompleteLabel", "autocomplete");
  setText("shortcutsLabel", "shortcuts");
  setText("shortcutsHint", "shortcutsHint");
  setText("bgColorLabel", "bgColor");
  setText("bgOpacityLabel", "bgOpacity");
  setText("bgImageLabel", "bgImage");
  setText("fontLabel", "font");
  setText("colorCustomLabel", "textColors");
  setText("clockColorLabel", "clockColor");
  setText("dateColorLabel", "dateColor");
  setText("messageColorLabel", "messageColor");
  setText("serviceColorLabel", "serviceColor");
  setText("timeFormatLabel", "timeFormat");
  setText("syncLabel", "sync");
  $("syncStatus").textContent = syncStorage ? t("syncOn") : t("syncOff");
  acButtons.forEach(btn => { btn.textContent = t(btn.dataset.ac); });

  clearBgBtn.textContent = t("clearImage");
  clearBgBtn.setAttribute("aria-label", t("clearImage"));
  shortcutNameInput.placeholder = t("shortcutNamePh");
  shortcutUrlInput.placeholder = t("shortcutUrlPh");
  shortcutAddBtn.textContent = t("addShortcut");
  if (!resetArmed) resetBtn.textContent = t("resetSettings");

  settingsToggle.setAttribute("aria-label", t("openSettings"));
  settingsToggle.setAttribute("title", t("settings"));
  settingsClose.setAttribute("aria-label", t("closeSettings"));
  originalHomeLink.setAttribute("aria-label", t("originalHome"));
  originalHomeLink.setAttribute("title", t("originalHome"));

  // 검색 영역
  clearButton.setAttribute("aria-label", t("clearQuery"));
  queryInput.placeholder = t("placeholder");
  document.querySelector('label[for="query"]').textContent = t("searchLabel");
  document.querySelector(".search-area").setAttribute("aria-label", t("searchLabel"));
  suggestionsList.setAttribute("aria-label", t("suggestionsLabel"));
  setText("hintSearch", "enterSearch");
  setText("hintFocus", "focusSearch");
}

function setLanguage(lang) {
  setSetting("lang", lang);
  applyAllSettings();
}

langButtons.forEach(btn => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

/* =========================================================
   폰트 및 색상 커스텀
   ========================================================= */

function applyFontAndColors() {
  const clockFont = getSetting("clockFont");
  fontButtons.forEach(btn => btn.classList.toggle("active", btn.dataset.font === clockFont));
  clockElement.style.fontFamily = fontMap[clockFont] || fontMap.inter;

  for (const [name, input] of Object.entries(COLOR_INPUTS)) {
    input.value = getSetting(name);
  }
  clockElement.style.color = getSetting("clockColor");
  dateElement.style.color = getSetting("dateColor");
  dailyMessageElement.style.color = getSetting("messageColor");
  const serviceColor = getSetting("serviceColor");
  document.querySelectorAll(".service-name").forEach(item => { item.style.color = serviceColor; });
}

fontButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    setSetting("clockFont", btn.dataset.font);
    applyFontAndColors();
  });
});

for (const [name, input] of Object.entries(COLOR_INPUTS)) {
  input.addEventListener("input", () => {
    setSetting(name, input.value);
    applyFontAndColors();
  });
}

function applyTimeFormat() {
  const format = getSetting("timeFormat");
  formatButtons.forEach(btn => btn.classList.toggle("active", btn.dataset.format === format));
  updateDateTime();
}

formatButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    setSetting("timeFormat", btn.dataset.format);
    applyTimeFormat();
  });
});

/* =========================================================
   배경화면 커스텀
   ========================================================= */

function loadBackgroundSettings() {
  const bgColor = getSetting("bgColor");
  const bgOpacity = getSetting("bgOpacity");

  bgColorInput.value = bgColor;
  bgOpacitySlider.value = bgOpacity;
  opacityValue.textContent = `${bgOpacity}%`;

  applyBackgroundSettings(bgColor, bgOpacity, localStorage.getItem(BG_IMAGE_KEY));
}

function hexToRgb(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || "");
  if (!m) return { r: 16, g: 17, b: 20 };
  const n = parseInt(m[1], 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function applyBackgroundSettings(bgColor, bgOpacity, bgImageBase64) {
  const opacity = parseInt(bgOpacity, 10) / 100;
  bodyElement.style.background = bgColor;

  if (bgImageBase64) {
    bodyElement.style.backgroundImage = `url(${bgImageBase64})`;
    bodyElement.style.backgroundSize = "cover";
    bodyElement.style.backgroundPosition = "center";
    bodyElement.style.backgroundAttachment = "fixed";
    // 이미지 위에 선택한 배경색을 덮어서 투명도를 표현
    const { r, g, b } = hexToRgb(bgColor);
    document.documentElement.style.setProperty("--bg-overlay", `rgba(${r}, ${g}, ${b}, ${1 - opacity})`);
  } else {
    bodyElement.style.backgroundImage = "none";
    document.documentElement.style.setProperty("--bg-overlay", "transparent");
  }

  // 투명도는 배경 이미지가 있을 때만 의미가 있으므로 이미지가 없으면 비활성화
  const disabled = !bgImageBase64;
  bgOpacitySlider.disabled = disabled;
  if (opacityControl) opacityControl.style.opacity = disabled ? "0.4" : "";
  bgOpacitySlider.title = disabled ? t("bgOpacityHint") : "";
}

bgColorInput.addEventListener("input", (e) => {
  setSetting("bgColor", e.target.value);
  applyBackgroundSettings(e.target.value, bgOpacitySlider.value, localStorage.getItem(BG_IMAGE_KEY));
});

bgOpacitySlider.addEventListener("input", (e) => {
  const opacity = e.target.value;
  opacityValue.textContent = `${opacity}%`;
  setSetting("bgOpacity", opacity);
  applyBackgroundSettings(bgColorInput.value, opacity, localStorage.getItem(BG_IMAGE_KEY));
});

/* 큰 사진을 그대로 base64로 저장하면 localStorage 한도(약 5MB)를 넘기므로
   화면 크기에 맞게 줄이고 JPEG로 압축한 뒤 저장한다. */
const BG_MAX_SIDE = 1920;
const BG_MAX_CHARS = 3_500_000; // 다른 설정 공간을 남겨두기 위한 여유 한도

function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("image decode failed")); };
    img.src = url;
  });
}

function encodeImage(img, maxSide, quality) {
  const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
  const ctx = canvas.getContext("2d");
  // 투명 PNG가 JPEG 변환 시 검게 변하지 않도록 배경색으로 먼저 채움
  ctx.fillStyle = bgColorInput.value || "#101114";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", quality);
}

async function compressImage(file) {
  const img = await loadImageFromFile(file);
  const attempts = [
    [BG_MAX_SIDE, 0.85],
    [BG_MAX_SIDE, 0.7],
    [1280, 0.7],
    [1280, 0.5]
  ];
  let dataUrl = "";
  for (const [side, quality] of attempts) {
    dataUrl = encodeImage(img, side, quality);
    if (dataUrl.length <= BG_MAX_CHARS) return dataUrl;
  }
  return dataUrl;
}

bgImageInput.addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  setStatus(bgImageStatus, "");

  let imageData;
  try {
    imageData = await compressImage(file);
  } catch (error) {
    console.warn("배경 이미지 처리 실패:", error);
    setStatus(bgImageStatus, t("imageLoadFailed"));
    bgImageInput.value = "";
    return;
  }

  try {
    localStorage.setItem(BG_IMAGE_KEY, imageData);
  } catch (error) {
    // QuotaExceededError 등: 저장 실패를 사용자에게 알려줌
    console.warn("배경 이미지 저장 실패:", error);
    setStatus(bgImageStatus, t("imageSaveFailed"));
    bgImageInput.value = "";
    return;
  }

  applyBackgroundSettings(bgColorInput.value, bgOpacitySlider.value, imageData);
});

clearBgBtn.addEventListener("click", () => {
  localStorage.removeItem(BG_IMAGE_KEY);
  bgImageInput.value = "";
  setStatus(bgImageStatus, "");
  applyBackgroundSettings(bgColorInput.value, bgOpacitySlider.value, null);
});

/* =========================================================
   바로가기 (표시/숨김, 순서 변경, 직접 추가)
   ========================================================= */

const SVG = inner => `<svg viewBox="0 0 24 24" aria-hidden="true">${inner}</svg>`;

// visible: 처음 설치했을 때 보이는지 여부. 새 기본 바로가기를 추가하면 기존 사용자에게는 숨김으로 붙음
const BUILTIN_SHORTCUTS = {
  mail: { url: "https://mail.naver.com", visible: true, icon: SVG('<rect x="3" y="5" width="18" height="14" rx="3"></rect><path d="m3 7 9 6 9-6"></path>') },
  cafe: { url: "https://cafe.naver.com", visible: true, icon: SVG('<path d="M17 8h1a4 4 0 0 1 0 8h-1"></path><path d="M3 8h14v7a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"></path><line x1="6" y1="2" x2="6" y2="4"></line><line x1="10" y1="2" x2="10" y2="4"></line><line x1="14" y1="2" x2="14" y2="4"></line>') },
  blog: { url: "https://blog.naver.com", visible: true, icon: SVG('<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"></path><path d="M6 6h10"></path><path d="M6 10h10"></path><path d="M6 14h6"></path>') },
  mybox: { url: "https://mybox.naver.com", visible: true, icon: SVG('<path d="M4 14.9A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 2.5 8.2"></path><path d="m8 17 4 4 4-4"></path><path d="M12 12v9"></path>') },
  shopping: { url: "https://shopping.naver.com", visible: true, icon: SVG('<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path>') },
  news: { url: "https://news.naver.com", visible: true, icon: SVG('<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Z"></path><path d="M18 14h-8"></path><path d="M15 18h-5"></path><path d="M10 6h8v4h-8V6Z"></path>') },
  map: { url: "https://map.naver.com", visible: true, icon: SVG('<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"></polygon><line x1="9" y1="3" x2="9" y2="18"></line><line x1="15" y1="6" x2="15" y2="21"></line>') },
  webtoon: { url: "https://comic.naver.com", visible: true, icon: SVG('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path><circle cx="9" cy="10" r="1.2" fill="currentColor"></circle><circle cx="15" cy="10" r="1.2" fill="currentColor"></circle><path d="M9.5 13.5a3.5 3.5 0 0 0 5 0"></path>') },
  finance: { url: "https://finance.naver.com", visible: false, icon: SVG('<path d="M3 3v18h18"></path><path d="m7 15 4-4 3 3 5-6"></path>') },
  papago: { url: "https://papago.naver.com", visible: false, icon: SVG('<path d="m5 8 6 6"></path><path d="m4 14 6-6 2-3"></path><path d="M2 5h12"></path><path d="M7 2h1"></path><path d="m22 22-5-10-5 10"></path><path d="M14 18h6"></path>') },
  calendar: { url: "https://calendar.naver.com", visible: false, icon: SVG('<rect x="3" y="4" width="18" height="18" rx="2"></rect><path d="M16 2v4M8 2v4M3 10h18"></path>') },
  sports: { url: "https://sports.news.naver.com", visible: false, icon: SVG('<circle cx="12" cy="12" r="9"></circle><path d="m12 7 4 3-1.5 4.5h-5L8 10Z"></path><path d="M12 3v4M20.5 9.5 16 10M17 19.5l-2.5-5M7 19.5l2.5-5M3.5 9.5 8 10"></path>') }
};
const BUILTIN_ORDER = Object.keys(BUILTIN_SHORTCUTS);
const MAX_CUSTOM_SHORTCUTS = 12;
const MAX_SHORTCUT_NAME = 20;

// http/https 주소만 허용 (javascript: 등은 거부). 스킴이 없으면 https://를 붙임
function normalizeUrl(raw) {
  if (typeof raw !== "string") return null;
  let value = raw.trim();
  if (!value) return null;
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(value)) value = `https://${value}`;
  try {
    const url = new URL(value);
    if ((url.protocol !== "http:" && url.protocol !== "https:") || !url.hostname) return null;
    return url.href;
  } catch (e) {
    return null;
  }
}

function defaultShortcuts() {
  return BUILTIN_ORDER.map(id => ({ id, hidden: !BUILTIN_SHORTCUTS[id].visible }));
}

function loadShortcuts() {
  let list = null;
  try {
    list = JSON.parse(getSetting("shortcuts") || "null");
  } catch (e) {
    list = null;
  }
  if (!Array.isArray(list)) return defaultShortcuts();

  // 저장값 검증: 중복/잘못된 항목 제거, 빠진 기본 바로가기는 숨김으로 뒤에 추가
  const seen = new Set();
  const result = [];
  for (const item of list) {
    if (!item || typeof item.id !== "string" || seen.has(item.id)) continue;
    if (BUILTIN_SHORTCUTS[item.id]) {
      result.push({ id: item.id, hidden: !!item.hidden });
    } else if (item.custom) {
      const url = normalizeUrl(item.url);
      const name = typeof item.name === "string" ? item.name.trim().slice(0, MAX_SHORTCUT_NAME) : "";
      if (!url || !name) continue;
      result.push({ id: item.id, custom: true, name, url, hidden: !!item.hidden });
    } else {
      continue;
    }
    seen.add(item.id);
  }
  for (const id of BUILTIN_ORDER) {
    if (!seen.has(id)) result.push({ id, hidden: true });
  }
  return result;
}

function saveShortcuts(list) {
  setSetting("shortcuts", JSON.stringify(list));
  renderShortcuts();
  renderShortcutEditor();
}

function shortcutName(item) {
  return item.custom ? item.name : t(item.id);
}

function renderShortcuts() {
  const serviceColor = getSetting("serviceColor");
  const fragment = document.createDocumentFragment();

  for (const item of loadShortcuts()) {
    if (item.hidden) continue;
    const name = shortcutName(item);
    const link = document.createElement("a");
    link.className = "service-item";
    link.href = item.custom ? item.url : BUILTIN_SHORTCUTS[item.id].url;
    link.title = name;

    const icon = document.createElement("div");
    icon.className = "service-icon";
    if (item.custom) {
      const letter = document.createElement("span");
      letter.className = "service-letter";
      letter.setAttribute("aria-hidden", "true");
      letter.textContent = (Array.from(name)[0] || "?").toUpperCase();
      icon.appendChild(letter);
    } else {
      icon.innerHTML = BUILTIN_SHORTCUTS[item.id].icon; // 코드에 고정된 SVG만 사용
    }

    const label = document.createElement("span");
    label.className = "service-name";
    label.textContent = name;
    label.style.color = serviceColor;

    link.append(icon, label);
    fragment.appendChild(link);
  }
  servicesNav.replaceChildren(fragment);
}

function makeIconButton(text, label, action, index, extraClass = "") {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `icon-btn ${extraClass}`.trim();
  btn.textContent = text;
  btn.title = label;
  btn.setAttribute("aria-label", label);
  btn.dataset.action = action;
  btn.dataset.index = String(index);
  return btn;
}

function renderShortcutEditor() {
  const list = loadShortcuts();
  const fragment = document.createDocumentFragment();

  list.forEach((item, index) => {
    const name = shortcutName(item);
    const row = document.createElement("li");
    row.className = "shortcut-row";
    row.classList.toggle("is-hidden", item.hidden);

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = !item.hidden;
    checkbox.setAttribute("aria-label", name);
    checkbox.dataset.action = "toggle";
    checkbox.dataset.index = String(index);

    const text = document.createElement("span");
    text.className = "shortcut-row-name";
    text.textContent = name;
    if (item.custom) text.title = item.url;

    const up = makeIconButton("↑", `${name} ${t("moveUp")}`, "up", index);
    up.disabled = index === 0;
    const down = makeIconButton("↓", `${name} ${t("moveDown")}`, "down", index);
    down.disabled = index === list.length - 1;

    row.append(checkbox, text, up, down);
    if (item.custom) row.append(makeIconButton("✕", `${name} ${t("removeShortcut")}`, "remove", index, "danger"));
    fragment.appendChild(row);
  });

  shortcutList.replaceChildren(fragment);
  const customCount = list.filter(item => item.custom).length;
  shortcutAddBtn.disabled = customCount >= MAX_CUSTOM_SHORTCUTS;
}

function focusEditorControl(action, index) {
  const target = shortcutList.querySelector(`[data-action="${action}"][data-index="${index}"]`);
  if (target && !target.disabled) target.focus();
}

shortcutList.addEventListener("change", (e) => {
  const target = e.target;
  if (target.dataset.action !== "toggle") return;
  const index = Number(target.dataset.index);
  const list = loadShortcuts();
  if (!list[index]) return;
  list[index].hidden = !target.checked;
  saveShortcuts(list);
  focusEditorControl("toggle", index);
});

shortcutList.addEventListener("click", (e) => {
  const button = e.target.closest("button[data-action]");
  if (!button) return;
  const index = Number(button.dataset.index);
  const list = loadShortcuts();
  if (!list[index]) return;

  if (button.dataset.action === "up" && index > 0) {
    [list[index - 1], list[index]] = [list[index], list[index - 1]];
    saveShortcuts(list);
    focusEditorControl(index - 1 === 0 ? "down" : "up", index - 1);
  } else if (button.dataset.action === "down" && index < list.length - 1) {
    [list[index + 1], list[index]] = [list[index], list[index + 1]];
    saveShortcuts(list);
    focusEditorControl(index + 1 === list.length - 1 ? "up" : "down", index + 1);
  } else if (button.dataset.action === "remove" && list[index].custom) {
    list.splice(index, 1);
    saveShortcuts(list);
    shortcutNameInput.focus();
  }
});

shortcutAddForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = shortcutNameInput.value.trim().slice(0, MAX_SHORTCUT_NAME);
  const url = normalizeUrl(shortcutUrlInput.value);
  const list = loadShortcuts();

  if (!name) {
    setStatus(shortcutStatus, t("nameRequired"));
    shortcutNameInput.focus();
    return;
  }
  if (!url) {
    setStatus(shortcutStatus, t("invalidUrl"));
    shortcutUrlInput.focus();
    return;
  }
  if (list.filter(item => item.custom).length >= MAX_CUSTOM_SHORTCUTS) {
    setStatus(shortcutStatus, t("shortcutLimit"));
    return;
  }

  list.push({ id: `custom-${Date.now().toString(36)}`, custom: true, name, url, hidden: false });
  saveShortcuts(list);
  shortcutNameInput.value = "";
  shortcutUrlInput.value = "";
  setStatus(shortcutStatus, "");
  shortcutNameInput.focus();
});

/* =========================================================
   설정 패널 토글
   ========================================================= */

function closeSettings() {
  settingsPanel.classList.remove("active");
}

settingsToggle.addEventListener("click", () => {
  settingsPanel.classList.add("active");
});

settingsClose.addEventListener("click", closeSettings);

// 패널 외부 클릭 시 닫기
// e.target 대신 composedPath를 쓰는 이유: 바로가기 ↑↓ 클릭 시 목록이 다시 그려져서
// 클릭한 버튼이 DOM에서 빠지면 contains()가 false가 되어 패널이 닫혀버림
document.addEventListener("click", (e) => {
  const path = e.composedPath();
  if (!path.includes(settingsPanel) && !path.includes(settingsToggle)) {
    closeSettings();
  }
});

/* =========================================================
   설정 초기화 (두 번 눌러야 실행)
   ========================================================= */

let resetArmed = false;
let resetTimer = null;

function disarmReset() {
  resetArmed = false;
  clearTimeout(resetTimer);
  resetBtn.classList.remove("armed");
  resetBtn.textContent = t("resetSettings");
}

resetBtn.addEventListener("click", () => {
  if (!resetArmed) {
    resetArmed = true;
    resetBtn.classList.add("armed");
    resetBtn.textContent = t("resetConfirm");
    setStatus(resetStatus, "");
    resetTimer = setTimeout(disarmReset, 4000);
    return;
  }

  disarmReset();
  writeSnapshot({});
  localStorage.removeItem(BG_IMAGE_KEY);
  bgImageInput.value = "";
  setStatus(bgImageStatus, "");
  setStatus(shortcutStatus, "");
  applyAllSettings();
  // 동기화된 다른 PC도 기본값으로 맞추도록 빈 설정을 올림
  pushSettingsNow();
  setStatus(resetStatus, t("resetDone"), true);
});

/* =========================================================
   검색 폼 + 자동완성
   ========================================================= */

function updateClearButton() {
  clearButton.hidden = queryInput.value.length === 0;
}

clearButton.addEventListener("click", () => {
  queryInput.value = "";
  updateClearButton();
  closeSuggestions();
  queryInput.focus();
});

searchForm.addEventListener("submit", event => {
  closeSuggestions();
  if (!queryInput.value.trim()) {
    event.preventDefault();
    queryInput.focus();
  } else {
    queryInput.value = queryInput.value.trim();
  }
});

const AC_ENDPOINT = "https://ac.search.naver.com/nx/ac";
const AC_DEBOUNCE = 120;
const AC_MAX_ITEMS = 8;
const acCache = new Map();

let acTimer = null;
let acController = null;
let acItems = [];
let acActive = -1;
let acTypedQuery = "";

function isAutocompleteOn() {
  return getSetting("autocomplete") !== "off";
}

function buildAcUrl(query) {
  const params = new URLSearchParams({
    q: query, con: "1", frm: "nv", ans: "2", r_format: "json", r_enc: "UTF-8",
    r_unicode: "0", t_koreng: "1", run: "2", rev: "4", q_enc: "UTF-8", st: "100"
  });
  return `${AC_ENDPOINT}?${params}`;
}

// 응답 형식이 조금 바뀌어도 동작하도록 방어적으로 파싱
// 예상 형식: { items: [ [ ["검색어", ...], ["검색어2", ...] ], ... ] }
function parseSuggestions(json) {
  const groups = Array.isArray(json?.items) ? json.items : [];
  const result = [];
  const seen = new Set();
  for (const group of groups) {
    if (!Array.isArray(group)) continue;
    for (const entry of group) {
      let word = null;
      if (typeof entry === "string") word = entry;
      else if (Array.isArray(entry) && typeof entry[0] === "string") word = entry[0];
      else if (entry && typeof entry.keyword === "string") word = entry.keyword;
      word = word && word.trim();
      if (!word || seen.has(word)) continue;
      seen.add(word);
      result.push(word);
      if (result.length >= AC_MAX_ITEMS) return result;
    }
  }
  return result;
}

async function fetchSuggestions(query) {
  if (acCache.has(query)) return acCache.get(query);
  if (acController) acController.abort();
  acController = new AbortController();
  const res = await fetch(buildAcUrl(query), { signal: acController.signal, credentials: "omit" });
  if (!res.ok) throw new Error(`autocomplete ${res.status}`);
  const items = parseSuggestions(await res.json());
  acCache.set(query, items);
  if (acCache.size > 50) acCache.delete(acCache.keys().next().value);
  return items;
}

function closeSuggestions() {
  clearTimeout(acTimer);
  if (acController) acController.abort();
  acItems = [];
  acActive = -1;
  suggestionsList.replaceChildren();
  suggestionsList.hidden = true;
  queryInput.setAttribute("aria-expanded", "false");
  queryInput.removeAttribute("aria-activedescendant");
}

function renderSuggestions(items, query) {
  acItems = items;
  acActive = -1;
  queryInput.removeAttribute("aria-activedescendant");
  if (!items.length) {
    closeSuggestions();
    return;
  }

  const fragment = document.createDocumentFragment();
  const lowerQuery = query.toLowerCase();
  items.forEach((word, index) => {
    const li = document.createElement("li");
    li.className = "suggestion";
    li.id = `suggestion-${index}`;
    li.setAttribute("role", "option");
    li.setAttribute("aria-selected", "false");
    li.dataset.index = String(index);
    // 입력한 부분은 굵게 표시 (textContent만 사용해서 XSS 방지)
    if (word.toLowerCase().startsWith(lowerQuery)) {
      const strong = document.createElement("strong");
      strong.textContent = word.slice(0, query.length);
      li.append(strong, document.createTextNode(word.slice(query.length)));
    } else {
      li.textContent = word;
    }
    fragment.appendChild(li);
  });
  suggestionsList.replaceChildren(fragment);
  suggestionsList.hidden = false;
  queryInput.setAttribute("aria-expanded", "true");
}

function setActiveSuggestion(index) {
  acActive = index;
  suggestionsList.querySelectorAll(".suggestion").forEach((li, i) => {
    const active = i === index;
    li.classList.toggle("active", active);
    li.setAttribute("aria-selected", String(active));
  });
  if (index >= 0) {
    queryInput.value = acItems[index];
    queryInput.setAttribute("aria-activedescendant", `suggestion-${index}`);
  } else {
    queryInput.value = acTypedQuery;
    queryInput.removeAttribute("aria-activedescendant");
  }
  updateClearButton();
}

function requestSuggestions() {
  clearTimeout(acTimer);
  const query = queryInput.value.trim();
  acTypedQuery = queryInput.value;
  if (!query || !isAutocompleteOn()) {
    closeSuggestions();
    return;
  }
  acTimer = setTimeout(async () => {
    try {
      const items = await fetchSuggestions(query);
      // 응답이 오는 사이에 입력이 바뀌었으면 무시
      if (queryInput.value.trim() !== query || document.activeElement !== queryInput) return;
      renderSuggestions(items, query);
    } catch (error) {
      if (error.name !== "AbortError") console.warn("자동완성을 불러오지 못했습니다:", error);
    }
  }, AC_DEBOUNCE);
}

queryInput.addEventListener("input", () => {
  updateClearButton();
  requestSuggestions();
});

queryInput.addEventListener("keydown", (e) => {
  if (e.isComposing || e.keyCode === 229) return; // 한글 조합 중에는 무시

  const open = !suggestionsList.hidden && acItems.length > 0;
  if (e.key === "ArrowDown" && open) {
    e.preventDefault();
    setActiveSuggestion(acActive + 1 >= acItems.length ? -1 : acActive + 1);
  } else if (e.key === "ArrowUp" && open) {
    e.preventDefault();
    setActiveSuggestion(acActive - 1 < -1 ? acItems.length - 1 : acActive - 1);
  } else if (e.key === "Escape") {
    e.preventDefault();
    if (open) {
      if (acActive >= 0) setActiveSuggestion(-1);
      closeSuggestions();
    } else if (queryInput.value) {
      queryInput.value = "";
      updateClearButton();
    } else {
      queryInput.blur();
    }
  }
});

// mousedown에서 처리해야 input의 blur보다 먼저 실행됨
suggestionsList.addEventListener("mousedown", (e) => {
  const li = e.target.closest(".suggestion");
  if (!li) return;
  e.preventDefault();
  queryInput.value = acItems[Number(li.dataset.index)] || queryInput.value;
  searchForm.requestSubmit();
});

suggestionsList.addEventListener("mousemove", (e) => {
  const li = e.target.closest(".suggestion");
  if (!li) return;
  const index = Number(li.dataset.index);
  if (index === acActive) return;
  suggestionsList.querySelectorAll(".suggestion").forEach((item, i) => item.classList.toggle("active", i === index));
});

suggestionsList.addEventListener("mouseleave", () => {
  suggestionsList.querySelectorAll(".suggestion").forEach((item, i) => item.classList.toggle("active", i === acActive));
});

queryInput.addEventListener("blur", () => setTimeout(closeSuggestions, 0));
queryInput.addEventListener("focus", () => { if (queryInput.value.trim()) requestSuggestions(); });

function applyAutocompleteSetting() {
  const value = isAutocompleteOn() ? "on" : "off";
  acButtons.forEach(btn => btn.classList.toggle("active", btn.dataset.ac === value));
  if (value === "off") closeSuggestions();
}

acButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    setSetting("autocomplete", btn.dataset.ac);
    applyAutocompleteSetting();
  });
});

/* =========================================================
   키보드 단축키: "/" 검색창 이동, Esc 설정 닫기
   ========================================================= */

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && settingsPanel.classList.contains("active")) {
    closeSettings();
    settingsToggle.focus();
    return;
  }
  if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
  const el = document.activeElement;
  const typing = el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable);
  if (typing) return;
  e.preventDefault();
  closeSettings();
  queryInput.focus();
  queryInput.select();
});

/* =========================================================
   오늘의 날씨 기능 (Open-Meteo & Geolocation)
   ========================================================= */

const KOREAN_CITIES = [
  { ko: "서울", en: "Seoul", ja: "ソウル", zh: "首尔", lat: 37.5665, lon: 126.978 },
  { ko: "인천", en: "Incheon", ja: "仁川", zh: "仁川", lat: 37.4563, lon: 126.7052 },
  { ko: "수원", en: "Suwon", ja: "水原", zh: "水原", lat: 37.2636, lon: 127.0286 },
  { ko: "춘천", en: "Chuncheon", ja: "春川", zh: "春川", lat: 37.8813, lon: 127.7298 },
  { ko: "강릉", en: "Gangneung", ja: "江陵", zh: "江陵", lat: 37.7519, lon: 128.8761 },
  { ko: "대전", en: "Daejeon", ja: "大田", zh: "大田", lat: 36.3504, lon: 127.3845 },
  { ko: "청주", en: "Cheongju", ja: "清州", zh: "清州", lat: 36.6424, lon: 127.489 },
  { ko: "세종", en: "Sejong", ja: "世宗", zh: "世宗", lat: 36.48, lon: 127.289 },
  { ko: "대구", en: "Daegu", ja: "大邱", zh: "大邱", lat: 35.8714, lon: 128.6014 },
  { ko: "포항", en: "Pohang", ja: "浦項", zh: "浦项", lat: 36.019, lon: 129.3435 },
  { ko: "부산", en: "Busan", ja: "釜山", zh: "釜山", lat: 35.1796, lon: 129.0756 },
  { ko: "울산", en: "Ulsan", ja: "蔚山", zh: "蔚山", lat: 35.5384, lon: 129.3114 },
  { ko: "창원", en: "Changwon", ja: "昌原", zh: "昌原", lat: 35.228, lon: 128.6811 },
  { ko: "전주", en: "Jeonju", ja: "全州", zh: "全州", lat: 35.8242, lon: 127.148 },
  { ko: "광주", en: "Gwangju", ja: "光州", zh: "光州", lat: 35.1595, lon: 126.8526 },
  { ko: "목포", en: "Mokpo", ja: "木浦", zh: "木浦", lat: 34.8118, lon: 126.3922 },
  { ko: "여수", en: "Yeosu", ja: "麗水", zh: "丽水", lat: 34.7604, lon: 127.6622 },
  { ko: "제주", en: "Jeju", ja: "済州", zh: "济州", lat: 33.4996, lon: 126.5312 }
];

const MY_LOCATION = "my-location";

// 가장 가까운 도시의 "키"(한국어 이름)를 반환. 화면 표시는 렌더링 시점에 언어별로 변환.
function getNearestCity(lat, lon) {
  let closest = KOREAN_CITIES[0];
  let minDistance = Infinity;
  for (const city of KOREAN_CITIES) {
    const d = Math.hypot(city.lat - lat, city.lon - lon);
    if (d < minDistance) {
      minDistance = d;
      closest = city;
    }
  }
  return minDistance < 1.6 ? closest.ko : MY_LOCATION;
}

function getCityDisplayName(cityKey) {
  if (!cityKey || cityKey === MY_LOCATION || cityKey === "내 위치") return t("myLocation");
  const city = KOREAN_CITIES.find(c => c.ko === cityKey);
  return city ? (city[currentLanguage] || city.ko) : cityKey;
}

function getWeatherMeta(code, isDay = 1) {
  if (code === 0) {
    return isDay
      ? { key: "wClear", svg: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path></svg>` }
      : { key: "wClearNight", svg: `<svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>` };
  }
  if (code === 1 || code === 2) {
    return isDay
      ? { key: code === 1 ? "wMostlyClear" : "wPartlyCloudy", svg: `<svg viewBox="0 0 24 24"><path d="M12 2v2M4.93 4.93l1.41 1.41M20 12h2M19.07 4.93l-1.41 1.41"></path><path d="M15.5 12A4.5 4.5 0 0 0 8 13.5"></path><path d="M17.5 19H9a5 5 0 0 1 0-10c.34 0 .67.04 1 .1A6 6 0 0 1 20 14.5a4.5 4.5 0 0 1-2.5 4.5Z"></path></svg>` }
      : { key: "wPartlyCloudy", svg: `<svg viewBox="0 0 24 24"><path d="M11 5a5 5 0 0 0 5 5 5 5 0 0 0 4-2"></path><path d="M17.5 19H9a5 5 0 0 1 0-10c.34 0 .67.04 1 .1A6 6 0 0 1 20 14.5a4.5 4.5 0 0 1-2.5 4.5Z"></path></svg>` };
  }
  if (code === 3) {
    return { key: "wOvercast", svg: `<svg viewBox="0 0 24 24"><path d="M17.5 19H9a5 5 0 0 1 0-10c.34 0 .67.04 1 .1A6 6 0 0 1 20 14.5a4.5 4.5 0 0 1-2.5 4.5Z"></path></svg>` };
  }
  if (code === 45 || code === 48) {
    return { key: "wFog", svg: `<svg viewBox="0 0 24 24"><path d="M4 10h16M4 14h16M7 18h10M6 6h12"></path></svg>` };
  }
  if ([51, 53, 55].includes(code)) {
    return { key: "wDrizzle", svg: `<svg viewBox="0 0 24 24"><path d="M20 14.5A4.5 4.5 0 0 0 17.5 10H16a6 6 0 0 0-11.8 1.5A5 5 0 0 0 7 19h10"></path><line x1="8" y1="19" x2="7" y2="21"></line><line x1="12" y1="19" x2="11" y2="21"></line><line x1="16" y1="19" x2="15" y2="21"></line></svg>` };
  }
  if ([61, 63, 65, 80, 81, 82].includes(code)) {
    return { key: code >= 80 ? "wShowers" : "wRain", svg: `<svg viewBox="0 0 24 24"><path d="M20 14.5A4.5 4.5 0 0 0 17.5 10H16a6 6 0 0 0-11.8 1.5A5 5 0 0 0 7 19h10"></path><line x1="8" y1="19" x2="6" y2="22"></line><line x1="12" y1="19" x2="10" y2="22"></line><line x1="16" y1="19" x2="14" y2="22"></line></svg>` };
  }
  if (code === 66 || code === 67) {
    return { key: "wSleet", svg: `<svg viewBox="0 0 24 24"><path d="M20 14.5A4.5 4.5 0 0 0 17.5 10H16a6 6 0 0 0-11.8 1.5A5 5 0 0 0 7 19h10"></path><line x1="9" y1="19" x2="7" y2="22"></line><circle cx="14" cy="21" r="1" fill="currentColor"></circle></svg>` };
  }
  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return { key: "wSnow", svg: `<svg viewBox="0 0 24 24"><path d="M20 14.5A4.5 4.5 0 0 0 17.5 10H16a6 6 0 0 0-11.8 1.5A5 5 0 0 0 7 19h10"></path><circle cx="8" cy="21" r="1.2" fill="currentColor"></circle><circle cx="12" cy="21" r="1.2" fill="currentColor"></circle><circle cx="16" cy="21" r="1.2" fill="currentColor"></circle></svg>` };
  }
  if ([95, 96, 99].includes(code)) {
    return { key: "wThunder", svg: `<svg viewBox="0 0 24 24"><path d="M20 14.5A4.5 4.5 0 0 0 17.5 10H16a6 6 0 0 0-11.8 1.5A5 5 0 0 0 7 19h5"></path><path d="m13 15-3 5h4l-2 4 6-7h-4l2-2h-3z" fill="currentColor"></path></svg>` };
  }
  return { key: "wClouds", svg: `<svg viewBox="0 0 24 24"><path d="M17.5 19H9a5 5 0 0 1 0-10c.34 0 .67.04 1 .1A6 6 0 0 1 20 14.5a4.5 4.5 0 0 1-2.5 4.5Z"></path></svg>` };
}

const WEATHER_CACHE_KEY = "naver_minimal_weather";
const WEATHER_CACHE_DURATION = 25 * 60 * 1000;
const WEATHER_CHECK_INTERVAL = 5 * 60 * 1000;

function renderWeather(data) {
  const meta = getWeatherMeta(data.code, data.isDay);
  const text = t(meta.key);
  const cityKey = data.cityKey || data.cityName; // cityName: 예전 버전 캐시 호환
  const cityLabel = getCityDisplayName(cityKey);
  const temp = Math.round(data.temp);

  weatherIcon.innerHTML = meta.svg;
  weatherTemp.textContent = `${temp}°`;
  weatherDesc.textContent = text;
  weatherCity.textContent = `(${cityLabel})`;

  const minMaxText = (data.minTemp !== undefined && data.maxTemp !== undefined)
    ? `\n${t("minTemp")} ${data.minTemp}° / ${t("maxTemp")} ${data.maxTemp}°`
    : "";
  weatherBadge.title = `${t("weatherDetail")}\n${cityLabel} · ${text} ${temp}°C${minMaxText}`;

  // 네이버 검색은 한국어 검색어가 가장 정확하므로 링크는 항상 한국어로
  const isKnownCity = KOREAN_CITIES.some(c => c.ko === cityKey);
  const query = isKnownCity ? `${cityKey} 날씨` : "날씨";
  weatherBadge.href = `https://search.naver.com/search.naver?query=${encodeURIComponent(query)}`;
}

function readWeatherCache() {
  const cached = localStorage.getItem(WEATHER_CACHE_KEY);
  if (!cached) return null;
  try {
    return JSON.parse(cached);
  } catch (e) {
    localStorage.removeItem(WEATHER_CACHE_KEY);
    return null;
  }
}

function renderCachedWeather() {
  const data = readWeatherCache();
  if (data) renderWeather(data);
}

async function fetchWeather(lat, lon, cityKey) {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Asia%2FSeoul`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Weather fetch failed: ${res.status}`);
    const json = await res.json();
    const data = {
      temp: json.current.temperature_2m,
      code: json.current.weather_code,
      isDay: json.current.is_day !== undefined ? json.current.is_day : 1,
      maxTemp: Math.round(json.daily.temperature_2m_max[0]),
      minTemp: Math.round(json.daily.temperature_2m_min[0]),
      cityKey: cityKey,
      updatedAt: Date.now()
    };
    localStorage.setItem(WEATHER_CACHE_KEY, JSON.stringify(data));
    renderWeather(data);
  } catch (error) {
    console.warn("날씨 정보를 불러오는 중 오류가 발생했습니다:", error);
  }
}

let weatherRequestPending = false;

function initWeather() {
  const data = readWeatherCache();
  if (data) {
    renderWeather(data);
    if (Date.now() - data.updatedAt < WEATHER_CACHE_DURATION) return;
  }

  // 위치 권한 응답을 기다리는 중에 중복 요청하지 않도록
  if (weatherRequestPending) return;
  weatherRequestPending = true;
  const seoul = KOREAN_CITIES[0];
  const done = (lat, lon, cityKey) =>
    fetchWeather(lat, lon, cityKey).finally(() => { weatherRequestPending = false; });

  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude } = position.coords;
        done(latitude, longitude, getNearestCity(latitude, longitude));
      },
      () => done(seoul.lat, seoul.lon, seoul.ko),
      { timeout: 6000, maximumAge: 600000 }
    );
  } else {
    done(seoul.lat, seoul.lon, seoul.ko);
  }
}

/* =========================================================
   초기화 및 시작
   ========================================================= */

// 저장된 설정 전체를 화면에 반영 (처음 로드, 언어 변경, 동기화 수신, 초기화 때 사용)
function applyAllSettings() {
  const lang = getSetting("lang");
  currentLanguage = i18n[lang] ? lang : "ko";
  langButtons.forEach(btn => btn.classList.toggle("active", btn.dataset.lang === currentLanguage));

  updateUITexts();
  renderShortcuts();
  renderShortcutEditor();
  loadBackgroundSettings();
  applyFontAndColors();
  applyTimeFormat();
  applyAutocompleteSetting();
  updateDailyMessage();
  renderCachedWeather();
}

function init() {
  applyAllSettings();
  updateClearButton();
  setInterval(updateDateTime, 1000);

  initWeather();
  // 캐시 만료 여부를 5분마다 확인 → 25분 캐시가 끝나면 늦어도 5분 안에 갱신
  setInterval(initWeather, WEATHER_CHECK_INTERVAL);

  initSync();
}

init();

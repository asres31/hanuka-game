// הגדרות המשחק, שאלות, וחיבור ל-Firebase. משותף לשחקן ולמנהלת.
window.GAME = {
  MINUTES: 16,
  QUESTION_SECONDS: 90,
  AVATARS: ["🦁", "🐼", "🦊", "🐸", "🐵", "🦄", "🐰", "🐯", "🐶", "🐱", "🐨", "🐧"],
  SEVIVON_SVG: '<svg viewBox="0 0 140 160" aria-hidden="true"><rect x="62" y="0" width="16" height="34" rx="6" fill="#ffc83d"/><path d="M20 34h100v62L70 156 20 96z" fill="#ffc83d"/><path d="M70 34h50v62L70 156z" fill="#e0a516"/><text x="45" y="82" font-size="40" font-family="Secular One,sans-serif" fill="#0b2a6b" text-anchor="middle">נ</text><text x="95" y="82" font-size="40" font-family="Secular One,sans-serif" fill="#0b2a6b" text-anchor="middle">ג</text></svg>',
};

// שאלות לגילאי 4–8. התשובה הראשונה ברשימה היא הנכונה (הסדר מתערבב במשחק).
// i = האייקון שמוצג, s = מה שמוקרא בקול
window.QUESTIONS = [
  {id: "q1", q: "מה אוכלים בחנוכה?", a: [{i: "🍩", s: "סופגנייה"}, {i: "🍉", s: "אבטיח"}, {i: "🍦", s: "גלידה"}]},
  {id: "q2", q: "מה מדליקים בחנוכה?", a: [{i: "🕎", s: "חנוכייה"}, {i: "🎃", s: "דלעת"}, {i: "🪁", s: "עפיפון"}]},
  {id: "q3", q: "עם מה משחקים בחנוכה?", a: [{i: "SEVIVON", s: "סביבון"}, {i: "⚽", s: "כדור"}, {i: "🪁", s: "עפיפון"}]},
  {id: "q4", q: "ממה מכינים לביבות?", a: [{i: "🥔", s: "תפוחי אדמה"}, {i: "🍌", s: "בננה"}, {i: "🍇", s: "ענבים"}]},
  {id: "q5", q: "מה יש בתוך הסופגנייה?", a: [{i: "🍓", s: "ריבה"}, {i: "🧀", s: "גבינה"}, {i: "🥒", s: "מלפפון"}]},
  {id: "q6", q: "מה מקבלים הילדים בחנוכה?", a: [{i: "🪙", s: "דמי חנוכה"}, {i: "🥚", s: "ביצה"}, {i: "🧦", s: "גרב"}]},
  {id: "q7", q: "מה מצאו המכבים בבית המקדש?", a: [{i: "🫙", s: "פך שמן"}, {i: "🍕", s: "פיצה"}, {i: "🧸", s: "דובי"}]},
  {id: "q8", q: "כמה ימים יש בחנוכה?", a: [{i: "8️⃣", s: "שמונה"}, {i: "3️⃣", s: "שלושה"}, {i: "🔟", s: "עשרה"}]},
  {id: "q9", q: "מתי מדליקים את נרות החנוכה?", a: [{i: "🌙", s: "בערב"}, {i: "☀️", s: "בצהריים"}, {i: "🌈", s: "כשיש קשת"}]},
  {id: "q10", q: "איפה שמים את החנוכייה, כדי שכולם יראו?", a: [{i: "🪟", s: "בחלון"}, {i: "🛁", s: "באמבטיה"}, {i: "🚗", s: "באוטו"}]},
  {id: "q11", q: "איזו אות כתובה על הסביבון?", a: [{i: "נ", s: "נון"}, {i: "ק", s: "קוף"}, {i: "ל", s: "למד"}]},
  {id: "q12", q: "מה עושים עם סביבון?", a: [{i: "🌀", s: "מסובבים"}, {i: "🦶", s: "בועטים"}, {i: "🍽️", s: "אוכלים"}]},
  {id: "q13", q: "מאיזה פרי עושים את השמן של המכבים?", a: [{i: "🫒", s: "זית"}, {i: "🍋", s: "לימון"}, {i: "🥥", s: "קוקוס"}]},
  {id: "q14", q: "מי היו המכבים?", a: [{i: "🛡️", s: "לוחמים גיבורים"}, {i: "👨‍🍳", s: "טבחים"}, {i: "🤡", s: "ליצנים"}]},
  {id: "q15", q: "באיזו עונה חוגגים את חנוכה?", a: [{i: "❄️", s: "בחורף"}, {i: "☀️", s: "בקיץ"}, {i: "🌸", s: "באביב"}]},
  {id: "q16", q: "מה צריך כדי להדליק נר?", a: [{i: "🔥", s: "אש"}, {i: "💧", s: "מים"}, {i: "🧊", s: "קרח"}]},
  {id: "q17", q: "כמה נרות מדליקים בלילה הראשון, בלי השמש?", a: [{i: "1️⃣", s: "אחד"}, {i: "3️⃣", s: "שלושה"}, {i: "8️⃣", s: "שמונה"}]},
  {id: "q18", q: "כמה נרות מדליקים בלילה האחרון, בלי השמש?", a: [{i: "8️⃣", s: "שמונה"}, {i: "2️⃣", s: "שניים"}, {i: "5️⃣", s: "חמישה"}]},
  {id: "q19", q: "בחנוכה יש חופש מ...?", a: [{i: "🏫", s: "בית הספר והגן"}, {i: "🛝", s: "מגלשה"}, {i: "🛏️", s: "שינה"}]},
  {id: "q20", q: "באיזה חג אוכלים סופגניות?", a: [{i: "🕎", s: "חנוכה"}, {i: "🍎", s: "ראש השנה"}, {i: "🎭", s: "פורים"}]},
  {id: "q21", q: "מה הטעם של מטבעות חנוכה?", a: [{i: "🍫", s: "שוקולד"}, {i: "🧅", s: "בצל"}, {i: "🌶️", s: "פלפל חריף"}]},
  {id: "q22", q: "באיזה צבע העטיפה של מטבעות השוקולד?", a: [{i: "🟡", s: "זהב"}, {i: "🟢", s: "ירוק"}, {i: "🟣", s: "סגול"}]},
  {id: "q23", q: "מה עושים כשהנרות דולקים?", a: [{i: "🎶", s: "שרים"}, {i: "🛌", s: "הולכים לישון"}, {i: "🧹", s: "מטאטאים"}]},
  {id: "q24", q: "מה לובשים כשקר בחנוכה?", a: [{i: "🧥", s: "מעיל"}, {i: "🩳", s: "מכנסיים קצרים"}, {i: "👙", s: "בגד ים"}]},
  {id: "q25", q: "כמה קנים יש לחנוכייה, ביחד עם השמש?", a: [{i: "9️⃣", s: "תשעה"}, {i: "7️⃣", s: "שבעה"}, {i: "4️⃣", s: "ארבעה"}]},
  {id: "q26", q: "מאיפה בא האור בחנוכייה?", a: [{i: "🕯️", s: "מהנרות"}, {i: "🔦", s: "מפנס"}, {i: "📺", s: "מטלוויזיה"}]},
  {id: "q27", q: "במה מטגנים סופגניות?", a: [{i: "🫒", s: "בשמן"}, {i: "💧", s: "במים"}, {i: "🥛", s: "בחלב"}]},
  {id: "q28", q: "מה מפזרים על הסופגנייה מלמעלה?", a: [{i: "🍬", s: "אבקת סוכר"}, {i: "🧂", s: "מלח"}, {i: "🌶️", s: "פלפל"}]},
  {id: "q29", q: "מה המכבים הדליקו בבית המקדש?", a: [{i: "🕎", s: "מנורה"}, {i: "🔥", s: "מדורה"}, {i: "💡", s: "נורה"}]},
  {id: "q30", q: "כמה אותיות יש על הסביבון?", a: [{i: "4️⃣", s: "ארבע"}, {i: "2️⃣", s: "שתיים"}, {i: "6️⃣", s: "שש"}]},
  {id: "q31", q: "מה עושים כשהנרות דולקים?", a: [{i: "👀", s: "מסתכלים ולא נוגעים"}, {i: "🖐️", s: "נוגעים באש"}, {i: "🎈", s: "שמים בלון ליד"}]},
  {id: "q32", q: "באיזה צבע האש של הנר?", a: [{i: "🟠", s: "כתום"}, {i: "🟢", s: "ירוק"}, {i: "🟣", s: "סגול"}]},
  {id: "q33", q: "מה עושים עם מטבעות השוקולד?", a: [{i: "😋", s: "אוכלים"}, {i: "🌱", s: "שותלים"}, {i: "🧽", s: "מנקים איתם"}]},
  {id: "q34", q: "איזה מאכל מטוגן אוכלים בחנוכה?", a: [{i: "🥞", s: "לביבות"}, {i: "🍣", s: "סושי"}, {i: "🥗", s: "סלט"}]},
  {id: "q35", q: "בלילה הראשון, כמה נרות דולקים ביחד עם השמש?", a: [{i: "2️⃣", s: "שניים"}, {i: "1️⃣", s: "אחד"}, {i: "9️⃣", s: "תשעה"}]},
  {id: "q36", q: "איזה בעל חיים גדול היה בצבא היוונים בסיפור חנוכה?", a: [{i: "🐘", s: "פיל"}, {i: "🦒", s: "ג׳ירפה"}, {i: "🐧", s: "פינגווין"}]},
  {id: "q37", q: "מה המכבים ניקו לפני שהדליקו את המנורה?", a: [{i: "🏛️", s: "את בית המקדש"}, {i: "🚗", s: "מכונית"}, {i: "🏫", s: "בית ספר"}]},
  {id: "q38", q: "איך קוראים לנר שמדליק את כל הנרות?", a: [{i: "☀️", s: "שמש"}, {i: "🌙", s: "ירח"}, {i: "⭐", s: "כוכב"}]},
  {id: "q39", q: "בשיר 'סביבון סוב סוב סוב', מה עושה הסביבון?", a: [{i: "🌀", s: "מסתובב"}, {i: "🏃", s: "רץ"}, {i: "💤", s: "ישן"}]},
];

// השאלות בפועל: מה שהמנהלת ערכה (אם ערכה), אחרת ברירת המחדל. רק שאלות שלמות.
window.getQuestions = function (game) {
  const list = game && game.questions
    ? Object.values(game.questions).sort((a, b) => (a.order || 0) - (b.order || 0))
    : [];
  return list.filter(q => q && q.q && Array.isArray(q.a) && q.a.length >= 2 && q.a.every(a => a && a.i));
};

// ההגדרה של החדרים והסביבונים, כפי שהמנהלת קבעה
window.getSetup = function (game) {
  const st = (game && game.setup) || {};
  const rooms = Object.entries(st.rooms || {}).map(([id, r]) => ({id, ...r}))
    .sort((a, b) => (a.order || 0) - (b.order || 0)).map((r, i) => ({...r, num: i + 1}));
  return {rooms, roomById: Object.fromEntries(rooms.map(r => [r.id, r])), cards: st.cards || {},
    definedAt: st.definedAt || 0, dirty: !!st.dirty};
};

// משפטים קבועים שאפשר להקליט (בנוסף לשאלות)
window.PHRASES = [
  {id: "good", t: "כל הכבוד! קיבלת נקודה!"},
  {id: "retry", t: "לא נורא, נסו שוב!"},
  {id: "reveal", t: "לא נורא! הנה התשובה הנכונה."},
  {id: "timeout", t: "נגמר הזמן! הנה התשובה הנכונה."},
];

// הקלטות מהמנהלת (נטענות מ-Firebase). אם אין הקלטה, הטלפון מקריא בעצמו.
window.RECORDINGS = {};
window.AUDIO_EL = new Audio();
window.playClip = function (key, fallbackText) {
  const src = window.RECORDINGS[key];
  try { speechSynthesis.cancel(); } catch (e) {}
  if (src) {
    AUDIO_EL.pause(); AUDIO_EL.src = src; AUDIO_EL.currentTime = 0;
    AUDIO_EL.play().catch(() => speakHe(fallbackText));
  } else speakHe(fallbackText);
};
window.stopClip = function () {
  try { AUDIO_EL.pause(); speechSynthesis.cancel(); } catch (e) {}
};

window.connectFirebase = async function () {
  const cfg = window.FIREBASE_CONFIG || {};
  if (!cfg.apiKey || !cfg.databaseURL) throw new Error("no-config");
  firebase.initializeApp(cfg);
  const cred = await firebase.auth().signInAnonymously();
  const db = firebase.database();
  let offset = 0;
  db.ref(".info/serverTimeOffset").on("value", s => { offset = s.val() || 0; });
  return {db, uid: cred.user.uid, now: () => Date.now() + offset};
};

window.speakHe = function (text) {
  try {
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "he-IL";
    const v = synth.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith("he"));
    if (v) u.voice = v;
    u.rate = 0.72;
    synth.speak(u);
  } catch (e) {}
};

window.fmtTime = function (ms) {
  const t = Math.max(0, Math.ceil(ms / 1000));
  return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
};

window.escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));

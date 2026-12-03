// הגדרות המשחק, שאלות, וחיבור ל-Firebase. משותף לשחקן ולמנהלת.
window.GAME = {
  MINUTES: 16,
  QUESTION_SECONDS: 90,
  ROOMS: ["r1", "r2", "r3", "r4"],
  DEFAULT_ROOM_NAMES: {r1: "הסלון", r2: "המטבח", r3: "חדר הילדים", r4: "חדר השינה"},
  // 8 סביבונים, 2 בכל חדר
  SEVIVONS: {s1: "r1", s2: "r1", s3: "r2", s4: "r2", s5: "r3", s6: "r3", s7: "r4", s8: "r4"},
  // סביבונים מזויפים: נראים בדיוק כמו האמיתיים, 2 בכל חדר
  DECOYS: {f1: "r1", f2: "r1", f3: "r2", f4: "r2", f5: "r3", f6: "r3", f7: "r4", f8: "r4"},
  // המספר שמודפס על כל כרטיס (מעורבב, כדי שלא יהיה אפשר לנחש מי אמיתי)
  CARD_NUM: {s1: 3, s2: 11, s3: 6, s4: 14, s5: 1, s6: 9, s7: 16, s8: 7, f1: 5, f2: 12, f3: 2, f4: 15, f5: 8, f6: 13, f7: 4, f8: 10},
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
];

// השאלות בפועל: מה שהמנהלת ערכה (אם ערכה), אחרת ברירת המחדל. רק שאלות שלמות.
window.getQuestions = function (game) {
  const list = game && game.questions
    ? Object.values(game.questions).sort((a, b) => (a.order || 0) - (b.order || 0))
    : QUESTIONS;
  return list.filter(q => q && q.q && Array.isArray(q.a) && q.a.length >= 2 && q.a.every(a => a && a.i));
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

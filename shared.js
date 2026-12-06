// הגדרות המשחק, שאלות, וחיבור ל-Firebase. משותף לשחקן ולמנהלת.
window.GAME = {
  MINUTES: 16,
  QUESTION_SECONDS: 90,
  AVATARS: ["🦁", "🐼", "🦊", "🐸", "🐵", "🦄", "🐰", "🐯", "🐶", "🐱", "🐨", "🐧"],
  SEVIVON_SVG: '<svg viewBox="-6 -6 152 172" aria-hidden="true"><g stroke="#fff" stroke-width="14" stroke-linejoin="round"><rect x="60" y="0" width="20" height="36" rx="7"/><path d="M18 34h104v62L70 158 18 96z"/></g><g stroke="#201c1d" stroke-width="6" stroke-linejoin="round"><rect x="60" y="0" width="20" height="36" rx="7" fill="#c99bff"/><path d="M18 34h104v62L70 158 18 96z" fill="#d3fb4b"/><path d="M70 34h52v62L70 158z" fill="#00cb83"/></g><text x="44" y="84" font-size="42" font-weight="900" font-family="Heebo,sans-serif" fill="#201c1d" text-anchor="middle">נ</text><text x="96" y="84" font-size="42" font-weight="900" font-family="Heebo,sans-serif" fill="#201c1d" text-anchor="middle">ג</text></svg>',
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
// תשובה תקינה: יש לה אייקון, או טקסט כשהשאלה מציגה טקסט
window.answerOk = (a, showText) => !!(a && ((a.i && a.i.trim()) || (showText && a.s && a.s.trim())));
window.getQuestions = function (game) {
  const list = game && game.questions
    ? Object.values(game.questions).sort((a, b) => (a.order || 0) - (b.order || 0))
    : [];
  return list.filter(q => q && q.q && Array.isArray(q.a) && q.a.length >= 2 && q.a.every(a => answerOk(a, q.showText)));
};

// הגדרות זמן וסגנון שהמנהלת קובעת
window.getSettings = function (game) {
  const st = (game && game.settings) || {};
  return {
    minutes: Math.min(60, Math.max(3, +st.minutes || GAME.MINUTES)),
    qSeconds: Math.min(300, Math.max(20, +st.qSeconds || GAME.QUESTION_SECONDS)),
    iconStyle: st.iconStyle === "native" ? "native" : "openmoji",
  };
};

// ציור אייקון: תמונה שהועלתה, סביבון, או אימוג׳י (בסגנון מדבקות של OpenMoji, עם גיבוי לאימוג׳י של הטלפון)
window.ICON_STYLE = "openmoji";
window.openmojiUrl = function (emoji) {
  let cps = Array.from(emoji).map(c => c.codePointAt(0).toString(16).toUpperCase().padStart(4, "0"));
  if (!cps.includes("20E3")) cps = cps.filter(c => c !== "FE0F");
  return "https://cdn.jsdelivr.net/npm/openmoji@15.1.0/color/svg/" + cps.join("-") + ".svg";
};
window.iconFallback = function (img) {
  const s = document.createElement("span"); s.className = "emo"; s.textContent = img.alt; img.replaceWith(s);
};
window.iconHTML = function (icon) {
  if (!icon) return "";
  if (icon === "SEVIVON") return GAME.SEVIVON_SVG;
  const safe = escapeHtml(icon);
  if (icon.startsWith("data:image/")) return `<img class="ico" src="${safe}" alt="">`;
  if (window.ICON_STYLE === "native" || icon.includes("\u20E3") || !/\p{Extended_Pictographic}/u.test(icon)) return `<span class="emo">${safe}</span>`;
  return `<img class="ico" src="${openmojiUrl(icon)}" alt="${safe}" onerror="iconFallback(this)">`;
};

// הקטנת תמונה שהמנהלת מעלה לאייקון קטן (נשמר במסד הנתונים)
window.imageToIcon = function (file, size = 160) {
  return new Promise((ok, bad) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const c = document.createElement("canvas"), k = Math.min(1, size / Math.max(img.width, img.height));
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); ok(c.toDataURL("image/png"));
    };
    img.onerror = () => { URL.revokeObjectURL(url); bad(new Error("bad-image")); };
    img.src = url;
  });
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

// ---------- הקראה (מתוקן לאנדרואיד) ----------
// באנדרואיד רשימת הקולות נטענת מאוחר, ועברית לפעמים רשומה כ-"iw". וגם: speak מיד אחרי cancel לפעמים נבלע.
window.HE_VOICE = null;
window.TTS_READY = false;
(function loadVoices() {
  const synth = window.speechSynthesis; if (!synth) return;
  const pick = () => {
    const vs = synth.getVoices(); if (!vs.length) return;
    TTS_READY = true;
    const he = vs.filter(v => /^(he|iw)([-_]|$)/i.test(v.lang || ""));
    HE_VOICE = he.find(v => v.localService) || he[0] || null;
  };
  pick();
  try { synth.addEventListener("voiceschanged", pick); } catch (e) { synth.onvoiceschanged = pick; }
})();
window.hasHebrewVoice = () => !window.speechSynthesis ? false : (TTS_READY ? !!HE_VOICE : true);
window.speakHe = function (text) {
  try {
    const synth = window.speechSynthesis;
    if (!synth) return;
    const go = () => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = HE_VOICE ? HE_VOICE.lang.replace("_", "-") : "he-IL";
      if (HE_VOICE) u.voice = HE_VOICE;
      u.rate = 0.75;
      synth.speak(u);
      try { synth.resume(); } catch (e) {}
    };
    if (synth.speaking || synth.pending) { synth.cancel(); setTimeout(go, 120); } else go();
  } catch (e) {}
};
window.isSpeaking = () => { try { return speechSynthesis.speaking || (window.AUDIO_EL && !AUDIO_EL.paused); } catch (e) { return false; } };

// ---------- צלילים קטנים (נוצרים בקוד, בלי קבצים) ----------
window.SFX = (function () {
  let ctx = null, muted = false;
  try { muted = localStorage.getItem("sfxMuted") === "1"; } catch (e) {}
  const ac = () => { if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (C) ctx = new C(); } return ctx; };
  function tone(f, t, d, {type = "sine", g = .18, to = null, att = .008} = {}) {
    const c = ac(); if (!c) return;
    const o = c.createOscillator(), v = c.createGain(), t0 = c.currentTime + t;
    o.type = type; o.frequency.setValueAtTime(f, t0);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + d);
    v.gain.setValueAtTime(0, t0); v.gain.linearRampToValueAtTime(g, t0 + att);
    v.gain.exponentialRampToValueAtTime(.0001, t0 + d);
    o.connect(v).connect(c.destination); o.start(t0); o.stop(t0 + d + .02);
  }
  function noise(t, d, g = .12, hp = 3000) {
    const c = ac(); if (!c) return;
    const b = c.createBuffer(1, Math.max(1, c.sampleRate * d), c.sampleRate), ch = b.getChannelData(0);
    for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length);
    const s = c.createBufferSource(), f = c.createBiquadFilter(), v = c.createGain(), t0 = c.currentTime + t;
    f.type = "highpass"; f.frequency.value = hp; v.gain.value = g;
    s.buffer = b; s.connect(f).connect(v).connect(c.destination); s.start(t0);
  }
  const N = {C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880, C6: 1046.5, E6: 1318.5, G6: 1568};
  const S = {
    // תשובה נכונה: ארפג׳ו עולה ושמח
    correct() { [N.C5, N.E5, N.G5, N.C6].forEach((f, i) => tone(f, i * .08, .28, {type: "triangle", g: .2})); tone(N.E6, .34, .45, {g: .12}); },
    // חדר עם סביבון: שני צלילים חמים עולים
    hot() { tone(392, 0, .16, {type: "square", g: .07}); tone(587, .12, .22, {type: "square", g: .08}); },
    // חדר בלי סביבון / חדר פקטיבי: צליל קריר יורד
    cold() { tone(700, 0, .32, {g: .14, to: 300}); tone(980, .05, .25, {g: .05, to: 500}); },
    // מצאנו סביבון: ניצוצות קסם
    found() { [N.G5, N.C6, N.E6, N.G6, N.C6 * 2].forEach((f, i) => tone(f, i * .055, .35, {g: .12})); noise(0, .5, .05, 6000); },
    // השאלה נפתחת: פופ קטן
    open() { tone(260, 0, .12, {g: .22, to: 720}); tone(N.A5, .1, .18, {type: "triangle", g: .12}); },
    // תקתוק שעון (חזק יותר בעשר השניות האחרונות)
    tick(urgent) { noise(0, .03, urgent ? .22 : .07, urgent ? 2500 : 4000); if (urgent) tone(1200, 0, .05, {type: "square", g: .05}); },
    // טעות (עדין)
    wrong() { tone(220, 0, .22, {type: "triangle", g: .14, to: 160}); },
    // סוף המשחק: פנפרה קטנה
    end() { const m = [[N.G5, 0, .14], [N.G5, .15, .14], [N.G5, .3, .14], [N.C6, .45, .5], [N.A5, .98, .14], [N.C6, 1.13, .7]];
      m.forEach(([f, t, d]) => { tone(f, t, d, {type: "triangle", g: .18}); tone(f / 2, t, d, {g: .08}); }); },
  };
  return {
    unlock() { const c = ac(); if (c && c.state === "suspended") c.resume(); },
    play(name, arg) { if (muted) return; try { const c = ac(); if (!c) return; if (c.state === "suspended") c.resume(); S[name] && S[name](arg); } catch (e) {} },
    get muted() { return muted; },
    toggle() { muted = !muted; try { localStorage.setItem("sfxMuted", muted ? "1" : "0"); } catch (e) {} return muted; },
  };
})();

window.fmtTime = function (ms) {
  const t = Math.max(0, Math.ceil(ms / 1000));
  return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
};

window.escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));

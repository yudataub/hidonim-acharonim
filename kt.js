/* kt.js – משותף לכל סדרות רמה ג׳: hidonim-acharonim/ (71), וגם hidonim-gdolei-hadorot, hidonim-tannaim, hidonim-amoraim, hidonim-rishonim,
   hidonei-tefila, hidonim-rama-gimel, hidonei-parasha, hidonei-devarim ו-hidonim-toldot, ששם הוא נטען מ-../hidonim-acharonim/kt.js. סדרה חדשה = שורה ב-SERIES ושורה ב-GROUPS של kt-game.js.
   מחבר את החידונים לשכבה המשותפת parasha-games/kt-game.js (25.12.2026, בקשת המשתמש: "צלילים, ציונים, מחמאות
   וכל הדברים הטובים שיש בסיפורי התנאים"): רישום, נקודות, רצף עם פעמון עולה, תרועה באמצע הדרך, זיקוקים בסוף ולוח מצטיינים.
   הקובץ עוטף את feedback ו-finish של החידון ולא משנה את השאלות. בלי kt-game.js החידון עובד כמו קודם. */
(function () {
  if (!window.KT || typeof QUIZ === "undefined" || typeof S === "undefined") return;
  // תחילת ה-id של החידון: [מזהה בלוח, הקישור לסדרה, דף אחר במקום דף הרב]
  var SERIES = {
    acharonim: ["ach", "לְכָל חִידוֹנֵי הָאַחֲרוֹנִים"], dor: ["dor", "לְכָל חִידוֹנֵי גְּדוֹלֵי הַדּוֹרוֹת"],
    tannaim: ["tan", "לְכָל חִידוֹנֵי הַתַּנָּאִים"], amoraim: ["amo", "לְכָל חִידוֹנֵי הָאָמוֹרָאִים"], rishonim: ["ris", "לְכָל חִידוֹנֵי הָרִאשׁוֹנִים"],
    toldot: ["tol", "לְכָל סִפּוּרֵי הַחַיִּים"],   // hidonim-toldot (28.12.2026): סיפור החיים
    tefila: ["tfl", "לְכָל חִידוֹנֵי הַתְּפִלָּה", ["https://www.kol-toda.co.il/tefila/", "🙏 עוֹד חֳמָרִים עַל הַתְּפִלָּה"]],
    "rama-gimel": ["rgm", "לְכָל הַחִידוֹנִים בַּסִּדְרָה", ["https://www.kol-toda.co.il/search/", "🔎 עוֹד חֳמָרִים בָּאֲתָר"]],
    parasha: ["prs", "לְכָל חִידוֹנֵי הַפָּרָשָׁה", ["https://www.kol-toda.co.il/t/parasha.html", "📖 עוֹד חֳמָרִים עַל פָּרָשַׁת הַשָּׁבוּעַ"]],
    devarim: ["dvr", "לְכָל חִידוֹנֵי חֻמַּשׁ דְּבָרִים", ["https://www.kol-toda.co.il/t/parasha.html", "📖 עוֹד חֳמָרִים עַל פָּרָשַׁת הַשָּׁבוּעַ"]]
  };
  var kind = (String(QUIZ.id).match(/^(acharonim|dor|tannaim|amoraim|rishonim|tefila|rama-gimel|parasha|devarim|toldot)-/) || [])[1] || "acharonim", ser = SERIES[kind];
  var slug = String(QUIZ.id).replace(kind + "-", "").replace(/^(.+)-c$/, /^(tannaim|amoraim|rishonim|devarim)$/.test(kind) ? "$1" : "$&"), full = QUIZ.levels[0].points, given = {}, dirty = false, half = false;
  var PRAISE = {
    at: [0, 5, 15, 40],
    tiers: [
      ["נָכוֹן מְאוֹד, {n}! ⭐", "הַתְחָלָה מְצֻיֶּנֶת, {n}! 🎯", "יָפֶה חֲשַׁבְתֶּם, {n}! 💡", "כָּל הַכָּבוֹד, {n}! 💪"],
      ["אֵיזוֹ חֲשִׁיבָה יָפָה, {n}! 🧠", "יָשָׁר לַמַּטָּרָה, {n}! 🎯", "קְרָאתֶם הֵיטֵב וְהֵבַנְתֶּם, {n}! 🔍", "רוֹאִים שֶׁהִשְׁקַעְתֶּם מַחֲשָׁבָה, {n}! 🌟"],
      ["זוֹ תְּשׁוּבָה שֶׁל תַּלְמִידֵי חֲכָמִים, {n}! 📚", "יֵשׁ לָכֶם רֹאשׁ לְתוֹרָה, {n}! ✨", "הֶעֱמַקְתֶּם וּמְצָאתֶם, {n}! 💎", "אֵיזֶה דִּיּוּק, {n}! 🏅"],
      ["הַגְּדוֹלִים הָיוּ שְׂמֵחִים לִשְׁמֹעַ תְּשׁוּבָה כָּזֹאת, {n}! 👑", "לִמּוּד כָּזֶה מֵאִיר אֶת הָעוֹלָם, {n}! 🕯️", "אַשְׁרֵיכֶם, {n}! הַתּוֹרָה מְתוּקָה אֶצְלְכֶם 🍯", "וָאוּ, {n}! אֵיזוֹ הַתְמָדָה 🔥"]
    ],
    love: ["הַשֵּׁם שָׂמֵחַ כְּשֶׁלּוֹמְדִים אֶת הַתּוֹרָה שֶׁלּוֹ בְּאַהֲבָה 💖", "כָּל דְּבַר תּוֹרָה שֶׁלְּמַדְתֶּם נִשְׁאָר אִתְּכֶם לְתָמִיד 💎",
      "הַתּוֹרָה הִיא מַתָּנָה מֵהַשֵּׁם, וְאַתֶּם פּוֹתְחִים אוֹתָהּ 🎁", "״מָה אָהַבְתִּי תוֹרָתֶךָ״ – גַּם אַתֶּם אוֹהֲבִים אוֹתָהּ! 📖",
      "הַשֵּׁם אוֹהֵב אֶת הַלֵּב שֶׁלָּכֶם שֶׁרוֹצֶה לָדַעַת 💗", "מִי שֶׁלּוֹמֵד מִן הַגְּדוֹלִים – גָּדֵל בְּעַצְמוֹ 🌱", "עוֹד צַעַד קָטָן בְּאַהֲבַת הַשֵּׁם 🛤️"]
  };
  function quietly(fn, args) {   // הצליל של השכבה מנגן במקום הצליל של החידון, ולא יחד איתו
    var t = tone; tone = function () {};
    try { return fn.apply(null, args); } finally { tone = t; }
  }
  var fb0 = feedback, fin0 = finish;
  feedback = function (ok, q, pts) {
    var i = S.q;
    quietly(fb0, [ok, q, pts]); dirty = true;
    var now = (S.done[i] || {}).pts || 0, add = Math.max(0, now - (given[i] || 0));
    if (ok) KT.ok(1, null, add); else KT.bad();
    given[i] = Math.max(given[i] || 0, now);
    var n = Object.keys(S.done).length;
    if (!half && n === Math.ceil(S.list.length / 2)) { half = true; setTimeout(function () { KT.stage("חֲצִי הַדֶּרֶךְ כְּבָר מֵאֲחוֹרֵיכֶם!"); }, 2600); }
  };
  finish = function () {
    quietly(fin0, []);
    if (!dirty) return;
    dirty = false;
    var miss = total() - KT.points();   // חידון שהמשיכו אחרי הפסקה: גם מה שנפתר בפעם הקודמת נספר
    if (miss > 0) KT.pts(miss);
    KT.end(2500);
  };
  $("fAgain").addEventListener("click", function () { given = {}; half = false; });
  $("fRetry").addEventListener("click", function () { half = true; });
  var css = document.createElement("style");
  css.textContent = ".top,.inq .top{padding-top:50px}.kt-links{display:flex;flex-wrap:wrap;gap:6px 18px;justify-content:center;margin-top:12px;font-size:.92em}.kt-links a{color:#1746a2;font-weight:700}.g-say.kt-long{text-align:right;color:inherit;background:rgba(90,110,200,.09);border-radius:14px;padding:12px 14px;line-height:1.85;margin:4px 0 12px}";
  document.head.appendChild(css);
  // רקע ארוך לפני המשחק: תיבה מיושרת לימין ובצבע רגיל, במקום שורות אפורות ממורכזות
  new MutationObserver(function () {
    var e = $("qBody").querySelector(".g-say");
    if (e && e.textContent.replace(/[\u0591-\u05c7]/g, "").length > 170) e.classList.add("kt-long");
  }).observe($("qBody"), { childList: true });
  var nav = document.createElement("div");
  nav.className = "kt-links";
  var page = ser[2] || (window.KT_RABBIS || window.KT_NOPAGE ? ["https://www.kol-toda.co.il/gedolim/", "📖 גְּדוֹלֵי יִשְׂרָאֵל לְפִי סֵדֶר הַדּוֹרוֹת"] :
    ["https://www.kol-toda.co.il/gedolim/r/" + slug + ".html", kind === "acharonim" ? "📖 לַסִּפּוּר וְלַחֳמָרִים עַל הָרַב" : "📖 לַסִּפּוּר וְלַחֳמָרִים נוֹסָפִים"]);
  nav.innerHTML = '<a href="index.html">🎲 ' + ser[1] + '</a><a href="' + page[0] + '">' + page[1] + '</a>';
  if (window.KT_RABBIS) {   // חידון משותף: קישורים לדפי הרבנים, כדי שאפשר יהיה לקרוא עליהם לפני שמשחקים
    var rb = document.createElement("div");
    rb.className = "kt-links";
    rb.innerHTML = '<span style="flex-basis:100%">💡 כְּדַאי לִקְרֹא קֹדֶם עַל הַגְּדוֹלִים שֶׁבַּחִידוֹן:</span>' + window.KT_RABBIS.map(function (r) {
      return '<a href="https://www.kol-toda.co.il/gedolim/r/' + r[0] + '.html">' + r[1].replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</a>"; }).join("");
    $("sStart").querySelector(".box").appendChild(rb);
  }
  $("sStart").querySelector(".box").appendChild(nav);
  KT.init({ id: ser[0] + "-" + slug, title: kind === "acharonim" ? QUIZ.title.replace(/^.*?:\s*/, "") : QUIZ.title, praise: PRAISE, again: function () { $("fAgain").click(); } });
  $("ktMute").addEventListener("click", muteLabel);
  $("muteBtn").addEventListener("click", function () { $("ktMute").textContent = store("hq-mute") === "1" ? "🔇" : "🔊"; });
})();

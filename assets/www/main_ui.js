(function initRafeeqUI() {
  const st = document.createElement("style");
  st.innerHTML = `
    @keyframes fadeZoom { 0% { opacity: 0; transform: scale(0.9); } 100% { opacity: 1; transform: scale(1); } }
    @keyframes swingL { 0%, 100% { transform: rotate(-6deg); } 50% { transform: rotate(6deg); } }
    @keyframes peekF { 0%, 60%, 100% { transform: translateX(110%); opacity: 0; } 72%, 90% { transform: translateX(5%); opacity: 1; } }
    @keyframes slideTab { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
    .r-lantern { transform-origin: top center; animation: swingL 3s ease-in-out infinite; }
    
@keyframes peekLeft { 0%, 50%, 100% { transform: translateX(-115%); opacity: 0; } 62%, 85% { transform: translateX(-5%); opacity: 1; } }
.r-peek-left { position: fixed; left: 0; top: 52%; z-index: 999; pointer-events: none; animation: peekLeft 10s ease-in-out infinite; animation-delay: 4s; }

.r-peek { position: fixed; right: 0; top: 45%; z-index: 999; pointer-events: none; animation: peekF 8s ease-in-out infinite; }
    .tab-anim { animation: slideTab 0.35s ease forwards; }
  `;
  document.head.appendChild(st);

  // 1. شاشة البداية
  const sp = document.createElement("div");
  sp.style.cssText = "position:fixed;inset:0;background:#ffffff;z-index:9999999;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:all 0.8s ease;text-align:center;padding:20px;";
  sp.innerHTML = `<div style="animation:fadeZoom 1.2s ease forwards;"><div style="font-size:60px;margin-bottom:10px;">🌙</div><h1 style="font-size:28px;font-weight:900;background:linear-gradient(135deg,#00695c,#d4af37,#004d40);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin:0;">أهلاً في رفيق المسلم</h1></div>`;
  document.body.appendChild(sp);

  setTimeout(() => {
    sp.style.background = "linear-gradient(135deg,#004d40,#00695c,#002b24)";
    sp.innerHTML = `<div style="animation:fadeZoom 1s ease forwards;"><div style="font-size:55px;margin-bottom:10px;">🕌✨</div><h2 style="color:#ffd54f;font-size:26px;font-weight:900;margin:0 0 8px;">رمضان كريم</h2><p style="color:#fff;font-size:19px;font-weight:bold;margin:0;">وكل عام وأنتم بخير 🌙</p></div>`;
  }, 2200);

  setTimeout(() => { sp.style.opacity = "0"; setTimeout(() => sp.remove(), 700); }, 4400);

  // 2. بناء الصفحة الرئيسية
  function buildHome() {
    const header = document.querySelector("header");
    if (!header || document.getElementById("rafeeq-main-home")) return;

    const now = new Date();
    const hijri = new Intl.DateTimeFormat("ar-SA-u-ca-islamic", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now);
    const greg = new Intl.DateTimeFormat("ar-EG", { day: "numeric", month: "long", year: "numeric" }).format(now);
    const idx = Math.floor(now.getTime() / 86400000);

    const verses = ["﴿ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ ﴾", "﴿ فَإِنَّ مَعَ الْعُسْرِ يُسْرًا • إِنَّ مَعَ الْعُسْرِ يُسْرًا ﴾", "﴿ وَقُل رَّبِّ زِدْنِي عِلْمًا ﴾"];
    const hadiths = ["قال ﷺ: «أحب الأعمال إلى الله أدومها وإن قل»", "قال ﷺ: «كلمتان خفيفتان على اللسان ثقيلتان في الميزان: سبحان الله وبحمده، سبحان الله العظيم»"];
    const duas = ["اللهم بلغنا رمضان لا فاقدين ولا مفقودين", "اللهم آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار"];

    const lantern = `<svg class="r-lantern" width="32" height="54" viewBox="0 0 40 70"><line x1="20" y1="0" x2="20" y2="14" stroke="#ffd54f" stroke-width="2"/><polygon points="12,14 28,14 34,26 6,26" fill="#ffb300"/><rect x="8" y="26" width="24" height="26" rx="4" fill="#ffd54f" stroke="#ff8f00" stroke-width="2"/><circle cx="20" cy="39" r="5" fill="#fff"/></svg>`;
    const fananees = `<svg width="88" height="108" viewBox="0 0 110 130"><polygon points="55,6 32,42 78,42" fill="#d32f2f" stroke="#ffd54f" stroke-width="2.5"/><circle cx="55" cy="6" r="5" fill="#ffd54f"/><rect x="30" y="38" width="50" height="7" rx="3" fill="#ffd54f"/><ellipse cx="55" cy="68" rx="28" ry="26" fill="#ffcc80" stroke="#e65100" stroke-width="2.5"/><ellipse cx="45" cy="62" rx="7" ry="9" fill="#fff" stroke="#111" stroke-width="2"/><ellipse cx="63" cy="62" rx="7" ry="9" fill="#fff" stroke="#111" stroke-width="2"/><circle cx="43" cy="62" r="3.5" fill="#111"/><circle cx="61" cy="62" r="3.5" fill="#111"/><path d="M32 76 Q44 70 55 77 Q66 70 78 76 Q66 84 55 79 Q44 84 32 76 Z" fill="#1a1a1a"/><rect x="6" y="88" width="20" height="22" rx="3" fill="#ffd54f" stroke="#e65100" stroke-width="2"/></svg>`;

    const box = document.createElement("div");
    box.id = "rafeeq-main-home";
    box.style.cssText = "padding:14px 12px 95px 12px;max-width:600px;margin:auto;";
    box.innerHTML = `
      <div class="r-peek"><svg width="100" height="120" viewBox="0 0 120 140"><ellipse cx="62" cy="36" rx="38" ry="24" fill="#d32f2f" stroke="#ffd54f" stroke-width="3"/><path d="M26 32 Q62 15 98 32" fill="none" stroke="#ffd54f" stroke-width="3"/><circle cx="62" cy="24" r="7" fill="#ffd54f"/><ellipse cx="62" cy="74" rx="29" ry="27" fill="#ffcc80" stroke="#e65100" stroke-width="2.5"/><ellipse cx="55" cy="76" rx="9" ry="7" fill="#f0935b"/><ellipse cx="48" cy="63" rx="6" ry="8" fill="#fff"/><ellipse cx="68" cy="63" rx="6" ry="8" fill="#fff"/><circle cx="46" cy="63" r="3.5" fill="#111"/><circle cx="66" cy="63" r="3.5" fill="#111"/><path d="M35 84 Q56 76 80 84 Q68 92 56 86 Q44 92 35 84 Z" fill="#4e342e"/><rect x="6" y="84" width="22" height="28" rx="5" fill="#ffd54f" stroke="#ff6f00" stroke-width="2.5"/><circle cx="17" cy="98" r="6" fill="#fff"/></svg></div><div class="r-peek-left"><svg width="95" height="115" viewBox="0 0 120 140"><polygon points="58,8 30,45 86,45" fill="#00796b" stroke="#ffd54f" stroke-width="3"/><circle cx="58" cy="8" r="6" fill="#ffd54f"/><ellipse cx="58" cy="75" rx="28" ry="26" fill="#ffe0b2" stroke="#d87a38" stroke-width="2.5"/><ellipse cx="48" cy="64" rx="6" ry="8" fill="#fff"/><ellipse cx="68" cy="64" rx="6" ry="8" fill="#fff"/><circle cx="50" cy="64" r="3.5" fill="#111"/><circle cx="70" cy="64" r="3.5" fill="#111"/><path d="M38 83 Q58 74 78 83" fill="none" stroke="#3e2723" stroke-width="5" stroke-linecap="round"/><path d="M48 91 Q58 98 68 91" fill="none" stroke="#b71c1c" stroke-width="2.5"/><rect x="92" y="84" width="22" height="28" rx="5" fill="#ffd54f" stroke="#ff6f00" stroke-width="2.5"/></svg></div>
      <div style="background:linear-gradient(135deg,#064e49,#022c29);color:#fff;padding:16px;border-radius:20px;margin-bottom:12px;text-align:center;border:1.5px solid #ffd54f;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:-16px;">${lantern}<span style="font-size:14px;color:#ffd54f;font-weight:bold;">📅 ${hijri}</span>${lantern}</div>
        <div style="font-size:12px;color:#b2dfdb;">الموافق ${greg} م</div>
        <div id="r-countdown" style="margin-top:10px;background:rgba(0,0,0,0.45);padding:8px 14px;border-radius:14px;font-size:13px;color:#ffd54f;font-weight:900;display:inline-block;">⏳ جاري الحساب...</div>
      </div>
      <div class="card" style="border-right:4px solid #ffd54f;margin-bottom:10px;"><small style="color:#ffd54f;font-weight:bold;">📖 آية اليوم</small><p style="font-size:16px;font-weight:bold;margin:4px 0 0;">${verses[idx % verses.length]}</p></div>
      <div class="card" style="border-right:4px solid #00897b;margin-bottom:10px;"><small style="color:#4db6ac;font-weight:bold;">🕌 حديث اليوم</small><p style="font-size:15px;margin:4px 0 0;">${hadiths[idx % hadiths.length]}</p></div>
      <div class="card" style="border-right:4px solid #ffd54f;margin-bottom:12px;"><small style="color:#ffd54f;font-weight:bold;">🤲 دعاء اليوم</small><p style="font-size:15px;margin:4px 0 0;">${duas[idx % duas.length]}</p></div><div style="display:flex;gap:8px;margin-top:10px;"><div onclick="document.querySelectorAll('nav button').forEach(b=>{if(b.innerText.includes('المتنافسون'))b.click()})" style="flex:1;background:linear-gradient(135deg,#ffd54f,#ffb300);color:#000;padding:12px;border-radius:14px;text-align:center;font-weight:900;font-size:13px;cursor:pointer;">🏆 سباق الحسنات</div><div onclick="shareAppNow()" style="flex:1;background:#00897b;color:#fff;padding:12px;border-radius:14px;text-align:center;font-weight:900;font-size:13px;cursor:pointer;">📲 شارك التطبيق (+20)</div></div>`;
    header.insertAdjacentElement("afterend", box);

    setInterval(() => {
      const active = document.querySelector("nav button.active");
      box.style.display = (!active || active.innerText.includes("الرئيسية")) ? "block" : "none";
      const cd = document.getElementById("r-countdown");
      if (cd) {
        const diff = new Date(2027, 1, 8) - new Date();
        if (diff > 0) {
          const d = Math.floor(diff / 86400000), h = Math.floor((diff % 86400000) / 3600000), m = Math.floor((diff % 3600000) / 60000), s = Math.floor((diff % 60000) / 1000);
          cd.innerText = `🌙 متبقي: ${d} يوم • ${h} س • ${m} د • ${s} ث`;
        } else cd.innerText = "🌙 رمضان كريم • كل عام وأنتم بخير";
      }
    }, 1000);
  }

  document.addEventListener("click", e => {
    if (e.target.closest("nav button")) {
      document.querySelectorAll("section, .tab-page, #rafeeq-main-home, #smart-adhan-box").forEach(el => {
        el.classList.remove("tab-anim"); void el.offsetWidth; el.classList.add("tab-anim");
      });
    }
  });

  if (document.readyState === "loading") window.addEventListener("DOMContentLoaded", buildHome);
  else buildHome();
})();


function shareAppNow() {
  if (typeof changePts === "function") changePts(20);
  const url = "https://faresmazen913-oss.github." + "io/ramadan_app/";
  const msg = "حمّل تطبيق رفيق المسلم 🌙 مصحف وأذان وقصص أنبياء ومسابقة حسنات: " + url;
  if (navigator.share) { navigator.share({ title: "رفيق المسلم", text: msg, url: url }).catch(() => {}); }
  else { window.open("https://wa." + "me/?text=" + encodeURIComponent(msg)); }
}


(function fixNavHighlight() {
  const st = document.createElement("style");
  st.innerHTML = "nav button { background: transparent !important; border-radius: 12px !important; opacity: 0.7; } nav button.active { background: rgba(0, 137, 123, 0.35) !important; border: 1px solid #ffd54f !important; opacity: 1 !important; color: #ffd54f !important; }";
  document.head.appendChild(st);
  document.addEventListener("click", e => {
    const btn = e.target.closest("nav button");
    if (btn) {
      document.querySelectorAll("nav button").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    }
  }, true);
})();

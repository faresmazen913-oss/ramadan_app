function renderHomeDashboard() {
  if (document.getElementById("rafeeq-home-dash")) return;
  const header = document.querySelector("header");
  if (!header) return;
  const st = document.createElement("style");
  st.innerHTML = `
    @keyframes swingLantern { 0%, 100% { transform: rotate(-6deg); } 50% { transform: rotate(6deg); } }
    @keyframes peekSide { 0%, 60%, 100% { transform: translateX(110%) rotate(12deg); opacity: 0; } 72%, 90% { transform: translateX(8%) rotate(-5deg); opacity: 1; } }
    @keyframes tabSlideIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
    .ramadan-lantern { transform-origin: top center; animation: swingLantern 3.2s ease-in-out infinite; }
    .peek-character { position: fixed; right: 0; top: 45%; z-index: 999; pointer-events: none; animation: peekSide 8s ease-in-out infinite; }
    .tab-animate { animation: tabSlideIn 0.35s ease forwards; }
    nav button { transition: all 0.25s ease !important; }
    nav button.active { transform: translateY(-4px) scale(1.08) !important; }
  `;
  document.head.appendChild(st);
  document.addEventListener("click", e => {
    if (e.target.closest("nav button")) {
      document.querySelectorAll("section, .tab-page, #rafeeq-home-dash, #smart-adhan-box").forEach(el => {
        el.classList.remove("tab-animate"); void el.offsetWidth; el.classList.add("tab-animate");
      });
    }
  });
  const now = new Date();
  const hijri = new Intl.DateTimeFormat("ar-SA-u-ca-islamic", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now);
  const gregorian = new Intl.DateTimeFormat("ar-EG", { day: "numeric", month: "long", year: "numeric" }).format(now);
  const dayIdx = Math.floor(now.getTime() / 86400000);
  const verses = ["﴿ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ ﴾", "﴿ فَإِنَّ مَعَ الْعُسْرِ يُسْرًا • إِنَّ مَعَ الْعُسْرِ يُسْرًا ﴾", "﴿ وَقُل رَّبِّ زِدْنِي عِلْمًا ﴾"];
  const hadiths = ["قال ﷺ: «أحب الأعمال إلى الله أدومها وإن قل»", "قال ﷺ: «كلمتان خفيفتان على اللسان ثقيلتان في الميزان: سبحان الله وبحمده، سبحان الله العظيم»"];
  const duas = ["اللهم بلغنا رمضان لا فاقدين ولا مفقودين", "اللهم آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار"];
  const lanternSVG = `<svg class="ramadan-lantern" width="34" height="58" viewBox="0 0 40 70"><line x1="20" y1="0" x2="20" y2="14" stroke="#ffd54f" stroke-width="2"/><polygon points="12,14 28,14 34,26 6,26" fill="#ffb300"/><rect x="8" y="26" width="24" height="26" rx="4" fill="#ffd54f" stroke="#ff8f00" stroke-width="2"/><circle cx="20" cy="39" r="5" fill="#fff"/></svg>`;
  const fananeesSVG = `<svg width="90" height="110" viewBox="0 0 110 130"><polygon points="55,6 32,42 78,42" fill="#d32f2f" stroke="#ffd54f" stroke-width="2.5"/><circle cx="55" cy="6" r="5" fill="#ffd54f"/><rect x="30" y="38" width="50" height="7" rx="3" fill="#ffd54f"/><ellipse cx="55" cy="68" rx="28" ry="26" fill="#ffcc80" stroke="#e65100" stroke-width="2.5"/><ellipse cx="45" cy="62" rx="7" ry="9" fill="#fff" stroke="#111" stroke-width="2"/><ellipse cx="63" cy="62" rx="7" ry="9" fill="#fff" stroke="#111" stroke-width="2"/><circle cx="43" cy="62" r="3.5" fill="#111"/><circle cx="61" cy="62" r="3.5" fill="#111"/><path d="M32 76 Q44 70 55 77 Q66 70 78 76 Q66 84 55 79 Q44 84 32 76 Z" fill="#1a1a1a"/><rect x="6" y="88" width="20" height="22" rx="3" fill="#ffd54f" stroke="#e65100" stroke-width="2"/></svg>`;
  const dash = document.createElement("div");
  dash.id = "rafeeq-home-dash";
  dash.style.cssText = "padding:14px 12px 95px 12px;max-width:600px;margin:auto;position:relative;";
  dash.innerHTML = `<div class="peek-character">${fananeesSVG}</div><div style="background:linear-gradient(135deg,#064e49,#022c29);color:#fff;padding:16px;border-radius:20px;margin-bottom:12px;text-align:center;border:1.5px solid #ffd54f;"><div style="display:flex;justify-content:space-between;align-items:center;margin-top:-16px;">${lanternSVG}<span style="font-size:14px;color:#ffd54f;font-weight:bold;">📅 ${hijri}</span>${lanternSVG}</div><div style="font-size:12px;color:#b2dfdb;">الموافق ${gregorian} م</div><div id="ramadan-countdown-pill" style="margin-top:10px;background:rgba(0,0,0,0.45);padding:8px 14px;border-radius:14px;font-size:13px;color:#ffd54f;font-weight:900;display:inline-block;">⏳ جاري الحساب...</div></div><div class="card" style="border-right:4px solid #ffd54f;margin-bottom:10px;"><p style="font-size:16px;font-weight:bold;margin:4px 0 0;">${verses[dayIdx % verses.length]}</p></div><div class="card" style="border-right:4px solid #00897b;margin-bottom:10px;"><small style="color:#4db6ac;font-weight:bold;">🕌 حديث اليوم</small><p style="font-size:15px;margin:4px 0 0;">${hadiths[dayIdx % hadiths.length]}</p></div><div class="card" style="border-right:4px solid #ffd54f;margin-bottom:12px;"><small style="color:#ffd54f;font-weight:bold;">🤲 دعاء اليوم</small><p style="font-size:15px;margin:4px 0 0;">${duas[dayIdx % duas.length]}</p></div>`;
  header.insertAdjacentElement("afterend", dash);
  setInterval(() => {
    const activeBtn = document.querySelector("nav button.active");
    dash.style.display = (!activeBtn || activeBtn.innerText.includes("الرئيسية")) ? "block" : "none";
    const pill = document.getElementById("ramadan-countdown-pill");
    if (pill) {
      const diff = new Date(2027, 1, 8) - new Date();
      if (diff > 0) {
        const d = Math.floor(diff / 86400000), h = Math.floor((diff % 86400000) / 3600000), m = Math.floor((diff % 3600000) / 60000), sec = Math.floor((diff % 60000) / 1000);
        pill.innerText = `🌙 متبقي: ${d} يوم • ${h} س • ${m} د • ${sec} ث`;
      } else pill.innerText = "🌙 رمضان كريم • كل عام وأنتم بخير";
    }
  }, 1000);
}
window.addEventListener("DOMContentLoaded", renderHomeDashboard);
if (document.readyState !== "loading") renderHomeDashboard();
(function(){const h=document.getElementById("home");if(h&&!h.innerHTML.trim()){h.innerHTML=`<div class="card" style="border:1.5px solid #ffd54f;text-align:center;margin:12px;"><h3 style="color:#ffd54f;margin:0 0 8px;">🏆 سِبَاقُ الْحَسَنَاتِ</h3><button onclick="go('points',document.querySelector('[onclick*=points]'))" style="width:100%;padding:11px;background:#ffd54f;color:#000;border:none;border-radius:10px;font-weight:900;">🏅 عَرْضُ لَوْحَةِ الْمُتَنَافِسِينَ</button></div><div class="card" style="border:1.5px solid #00897b;text-align:center;margin:12px;"><h3 style="color:#ffd54f;margin:0 0 8px;">💚 الدَّالُّ عَلَى الْخَيْرِ كَفَاعِلِهِ</h3><a href="https://wa.me{encodeURIComponent('تطبيق رفيق المسلم - مصحف كامل وأذان وأذكار وقصص الأنبياء أوفلاين بدون نت 🌙🕌')}" style="display:block;width:100%;padding:11px;background:#25D366;color:#000;text-decoration:none;border-radius:10px;font-weight:900;">📲 مُشَارَكَةٌ عَبْرَ وَاتْسَاب</a></div>`;}})();

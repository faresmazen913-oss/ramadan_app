function renderHomeDashboard() {
  if (document.getElementById("rafeeq-home-dash")) return;
  const header = document.querySelector("header");
  if (!header) return;

  const st = document.createElement("style");
  st.innerHTML = `
    @keyframes swingLantern { 0%, 100% { transform: rotate(-6deg); } 50% { transform: rotate(6deg); } }
    @keyframes bounceChar { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-6px); } }
    .ramadan-lantern { transform-origin: top center; animation: swingLantern 3.2s ease-in-out infinite; }
    .ramadan-char { animation: bounceChar 2.8s ease-in-out infinite; }
  `;
  document.head.appendChild(st);

  const now = new Date();
  const hijri = new Intl.DateTimeFormat("ar-SA-u-ca-islamic", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now);
  const gregorian = new Intl.DateTimeFormat("ar-EG", { day: "numeric", month: "long", year: "numeric" }).format(now);
  const dayIdx = Math.floor(now.getTime() / 86400000);

  const verses = [
    "﴿ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ ﴾",
    "﴿ فَإِنَّ مَعَ الْعُسْرِ يُسْرًا • إِنَّ مَعَ الْعُسْرِ يُسْرًا ﴾",
    "﴿ وَقُل رَّبِّ زِدْنِي عِلْمًا ﴾",
    "﴿ وَاصْبِرْ لِحُكْمِ رَبِّكَ فَإِنَّكَ بِأَعْيُنِنَا ﴾",
    "﴿ ادْعُونِي أَسْتَجِبْ لَكُمْ ﴾",
    "﴿ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ ﴾"
  ];
  const hadiths = [
    "قال ﷺ: «أحب الأعمال إلى الله أدومها وإن قل»",
    "قال ﷺ: «كلمتان خفيفتان على اللسان ثقيلتان في الميزان: سبحان الله وبحمده، سبحان الله العظيم»",
    "قال ﷺ: «من صلى عليّ صلاة صلى الله عليه بها عشراً»",
    "قال ﷺ: «تبسمك في وجه أخيك لك صدقة»",
    "قال ﷺ: «خيركم من تعلم القرآن وعلمه»"
  ];
  const duas = [
    "اللهم بلغنا رمضان لا فاقدين ولا مفقودين، وأعنا فيه على الصيام والقيام",
    "اللهم آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار",
    "يا مقلب القلوب ثبت قلبي على دينك",
    "اللهم أعني على ذكرك وشكرك وحسن عبادتك"
  ];

  const lanternSVG = `<svg class="ramadan-lantern" width="38" height="64" viewBox="0 0 40 70"><line x1="20" y1="0" x2="20" y2="14" stroke="#ffd54f" stroke-width="2"/><polygon points="12,14 28,14 34,26 6,26" fill="#ffb300"/><rect x="8" y="26" width="24" height="26" rx="4" fill="#ffd54f" fill-opacity="0.85" stroke="#ff8f00" stroke-width="2"/><circle cx="20" cy="39" r="5" fill="#fff8e1"/><polygon points="6,52 34,52 26,62 14,62" fill="#ffb300"/></svg>`;

  const dash = document.createElement("div");
  dash.id = "rafeeq-home-dash";
  dash.style.cssText = "padding:14px 12px 95px 12px;max-width:600px;margin:auto;position:relative;";
  dash.innerHTML = `
    <div style="position:fixed;inset:0;pointer-events:none;z-index:0;opacity:0.22;overflow:hidden;">
      <div style="position:absolute;top:58px;left:14px;">${lanternSVG}</div>
      <div style="position:absolute;top:58px;right:14px;animation-delay:1s;">${lanternSVG}</div>
      <div class="ramadan-char" style="position:absolute;bottom:85px;left:10px;font-size:68px;">🥁🧔🏻‍♂️</div>
      <div class="ramadan-char" style="position:absolute;bottom:85px;right:10px;font-size:68px;animation-delay:1.2s;">🏮🧕🏻</div>
      <div style="position:absolute;top:35%;left:50%;transform:translate(-50%,-50%);font-size:130px;opacity:0.25;">🕌</div>
    </div>

    <div style="position:relative;z-index:1;background:linear-gradient(135deg,rgba(6,78,73,0.92),rgba(2,44,41,0.95));color:#fff;padding:16px;border-radius:20px;margin-bottom:12px;text-align:center;border:1.5px solid #ffd54f;box-shadow:0 6px 18px rgba(0,0,0,0.3);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:-16px;margin-bottom:4px;">${lanternSVG}<span style="font-size:14px;color:#ffd54f;font-weight:bold;">📅 ${hijri}</span>${lanternSVG}</div>
      <div style="font-size:12px;color:#b2dfdb;margin-top:-8px;">الموافق ${gregorian} م</div>
      <div id="ramadan-countdown-pill" style="margin-top:10px;background:rgba(0,0,0,0.45);padding:8px 14px;border-radius:14px;font-size:13px;color:#ffd54f;font-weight:900;display:inline-block;border:1px solid rgba(255,213,79,0.4);">⏳ جاري حساب المتبقي على رمضان...</div>
    </div>

    <div class="card" style="position:relative;z-index:1;border-right:4px solid #ffd54f;margin-bottom:10px;background:rgba(8,53,50,0.88);">
      <small style="color:#ffd54f;font-weight:bold;">📖 آية اليوم</small>
      <p style="font-size:16px;line-height:1.8;margin:4px 0 0;font-weight:bold;">${verses[dayIdx % verses.length]}</p>
    </div>

    <div class="card" style="position:relative;z-index:1;border-right:4px solid #00897b;margin-bottom:10px;background:rgba(8,53,50,0.88);">
      <small style="color:#4db6ac;font-weight:bold;">🕌 حديث اليوم</small>
      <p style="font-size:15px;line-height:1.8;margin:4px 0 0;">${hadiths[dayIdx % hadiths.length]}</p>
    </div>

    <div class="card" style="position:relative;z-index:1;border-right:4px solid #ffd54f;margin-bottom:12px;background:rgba(8,53,50,0.88);">
      <small style="color:#ffd54f;font-weight:bold;">🤲 دعاء اليوم</small>
      <p style="font-size:15px;line-height:1.8;margin:4px 0 0;">${duas[dayIdx % duas.length]}</p>
    </div>

    <div style="position:relative;z-index:1;display:flex;gap:8px;">
      <div onclick="document.querySelectorAll('nav button').forEach(b=>{if(b.innerText.includes('المتنافسون'))b.click()})" style="flex:1;background:linear-gradient(135deg,#ffd54f,#ffb300);color:#000;padding:12px;border-radius:14px;text-align:center;font-weight:900;font-size:13px;cursor:pointer;">
        🏆 سباق الحسنات
      </div>
      <div onclick="shareRafeeqApp()" style="flex:1;background:#00897b;color:#fff;padding:12px;border-radius:14px;text-align:center;font-weight:900;font-size:13px;cursor:pointer;">
        📲 شارك التطبيق (+20)
      </div>
    </div>
  `;
  header.insertAdjacentElement("afterend", dash);

  setInterval(() => {
    const activeBtn = document.querySelector("nav button.active");
    const isHome = !activeBtn || activeBtn.innerText.includes("الرئيسية");
    dash.style.display = isHome ? "block" : "none";

    const pill = document.getElementById("ramadan-countdown-pill");
    if (pill) {
      const diff = new Date(2027, 1, 8) - new Date();
      if (diff > 0) {
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const sec = Math.floor((diff % 60000) / 1000);
        pill.innerText = `🌙 متبقي: ${d} يوم • ${h} س • ${m} د • ${sec} ث`;
      } else {
        pill.innerText = "🌙 رمضان كريم • كل عام وأنتم بخير";
      }
    }
  }, 1000);
}
function shareRafeeqApp() {
  if (typeof changePts === "function") changePts(20);
  const url = "https://faresmazen913-oss.github." + "io/ramadan_app/";
  const txt = encodeURIComponent("حمّل تطبيق رفيق المسلم 🌙 مصحف وأذان وقصص أنبياء ومسابقة حسنات: " + url);
  window.open("https://wa." + "me/?text=" + txt);
}
window.addEventListener("DOMContentLoaded", renderHomeDashboard);
if (document.readyState !== "loading") renderHomeDashboard();

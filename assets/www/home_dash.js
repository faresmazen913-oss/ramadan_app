function renderHomeDashboard() {
  if (document.getElementById("rafeeq-home-dash")) return;
  const header = document.querySelector("header");
  if (!header) return;

  const st = document.createElement("style");
  st.innerHTML = `
    @keyframes swingLantern { 0%, 100% { transform: rotate(-6deg); } 50% { transform: rotate(6deg); } }
    @keyframes peekSide {
      0%, 65%, 100% { transform: translateX(110%) rotate(12deg); opacity: 0; }
      75%, 90% { transform: translateX(12%) rotate(-6deg); opacity: 0.95; }
    }
    @keyframes tabSlideIn {
      from { opacity: 0; transform: translateY(14px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .ramadan-lantern { transform-origin: top center; animation: swingLantern 3.2s ease-in-out infinite; }
    .peek-character {
      position: fixed; right: 0; top: 46%; z-index: 999; pointer-events: none;
      animation: peekSide 9s ease-in-out infinite;
    }
    .tab-animate { animation: tabSlideIn 0.35s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    nav button { transition: all 0.25s ease !important; }
    nav button.active { transform: translateY(-4px) scale(1.08) !important; }
  `;
  document.head.appendChild(st);

  document.addEventListener("click", e => {
    const btn = e.target.closest("nav button");
    if (btn) {
      document.querySelectorAll("section, .tab-page, #rafeeq-home-dash, #smart-adhan-box").forEach(el => {
        el.classList.remove("tab-animate");
        void el.offsetWidth;
        el.classList.add("tab-animate");
      });
    }
  });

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

  const lanternSVG = `<svg class="ramadan-lantern" width="34" height="58" viewBox="0 0 40 70"><line x1="20" y1="0" x2="20" y2="14" stroke="#ffd54f" stroke-width="2"/><polygon points="12,14 28,14 34,26 6,26" fill="#ffb300"/><rect x="8" y="26" width="24" height="26" rx="4" fill="#ffd54f" fill-opacity="0.85" stroke="#ff8f00" stroke-width="2"/><circle cx="20" cy="39" r="5" fill="#fff8e1"/><polygon points="6,52 34,52 26,62 14,62" fill="#ffb300"/></svg>`;

  const fanoosCharSVG = `<svg width="95" height="115" viewBox="0 0 110 130">
    <!-- الطرطور الرمضاني -->
    <polygon points="55,6 32,42 78,42" fill="#d32f2f" stroke="#ffd54f" stroke-width="2.5"/>
    <circle cx="55" cy="6" r="5" fill="#ffd54f"/>
    <rect x="30" y="38" width="50" height="7" rx="3" fill="#ffd54f"/>
    <!-- الرأس -->
    <ellipse cx="55" cy="68" rx="28" ry="26" fill="#ffcc80" stroke="#e65100" stroke-width="2.5"/>
    <!-- العيون الكرتونية الكبيرة -->
    <ellipse cx="45" cy="62" rx="7" ry="9" fill="#ffffff" stroke="#111" stroke-width="2"/>
    <ellipse cx="63" cy="62" rx="7" ry="9" fill="#ffffff" stroke="#111" stroke-width="2"/>
    <circle cx="43" cy="62" r="3.5" fill="#111"/><circle cx="61" cy="62" r="3.5" fill="#111"/>
    <!-- الشنب المبروم المميز لفنانيسو -->
    <path d="M32 76 Q44 70 55 77 Q66 70 78 76 Q66 84 55 79 Q44 84 32 76 Z" fill="#1a1a1a"/>
    <!-- الابتسامة -->
    <path d="M46 84 Q55 91 64 84" fill="none" stroke="#b71c1c" stroke-width="2.5" stroke-linecap="round"/>
    <!-- الفانوس المضيء في يده -->
    <line x1="16" y1="68" x2="16" y2="80" stroke="#ffd54f" stroke-width="2.5"/>
    <polygon points="8,80 24,80 28,90 4,90" fill="#ffb300"/>
    <rect x="6" y="90" width="20" height="22" rx="3" fill="#ffd54f" stroke="#e65100" stroke-width="2"/>
    <circle cx="16" cy="101" r="4.5" fill="#ffffff"/>
    <polygon points="4,112 28,112 22,120 10,120" fill="#ffb300"/>
  </svg>`;

  const dash = document.createElement("div");
  dash.id = "rafeeq-home-dash";
  dash.style.cssText = "padding:14px 12px 95px 12px;max-width:600px;margin:auto;position:relative;";
  dash.innerHTML = `
    <div class="peek-character">${fanoosCharSVG}</div>

    <div style="background:linear-gradient(135deg,rgba(6,78,73,0.95),rgba(2,44,41,0.98));color:#fff;padding:16px;border-radius:20px;margin-bottom:12px;text-align:center;border:1.5px solid #ffd54f;box-shadow:0 6px 18px rgba(0,0,0,0.3);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:-16px;margin-bottom:4px;">${lanternSVG}<span style="font-size:14px;color:#ffd54f;font-weight:bold;">📅 ${hijri}</span>${lanternSVG}</div>
      <div style="font-size:12px;color:#b2dfdb;margin-top:-8px;">الموافق ${gregorian} م</div>
      <div id="ramadan-countdown-pill" style="margin-top:10px;background:rgba(0,0,0,0.45);padding:8px 14px;border-radius:14px;font-size:13px;color:#ffd54f;font-weight:900;display:inline-block;border:1px solid rgba(255,213,79,0.4);">⏳ جاري حساب المتبقي على رمضان...</div>
    </div>

    <div class="card" style="border-right:4px solid #ffd54f;margin-bottom:10px;">
      <small style="color:#ffd54f;font-weight:bold;">📖 آية اليوم</small>
      <p style="font-size:16px;line-height:1.8;margin:4px 0 0;font-weight:bold;">${verses[dayIdx % verses.length]}</p>
    </div>

    <div class="card" style="border-right:4px solid #00897b;margin-bottom:10px;">
      <small style="color:#4db6ac;font-weight:bold;">🕌 حديث اليوم</small>
      <p style="font-size:15px;line-height:1.8;margin:4px 0 0;">${hadiths[dayIdx % hadiths.length]}</p>
    </div>

    <div class="card" style="border-right:4px solid #ffd54f;margin-bottom:12px;">
      <small style="color:#ffd54f;font-weight:bold;">🤲 دعاء اليوم</small>
      <p style="font-size:15px;line-height:1.8;margin:4px 0 0;">${duas[dayIdx % duas.length]}</p>
    </div>

    <div style="display:flex;gap:8px;">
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

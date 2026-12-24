function renderHomeDashboard() {
  if (document.getElementById("rafeeq-home-dash")) return;
  const header = document.querySelector("header");
  if (!header) return;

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

  const dash = document.createElement("div");
  dash.id = "rafeeq-home-dash";
  dash.style.cssText = "padding:14px 12px 95px 12px;max-width:600px;margin:auto;";
  dash.innerHTML = `
    <div style="background:linear-gradient(135deg,#064e49,#022c29);color:#fff;padding:18px;border-radius:20px;margin-bottom:12px;text-align:center;border:1.5px solid #ffd54f;box-shadow:0 6px 18px rgba(0,0,0,0.3);position:relative;overflow:hidden;">
      <div style="font-size:18px;letter-spacing:6px;opacity:0.75;margin-bottom:4px;">✨ 🌙 🏮 🌙 ✨</div>
      <div style="font-size:14px;color:#ffd54f;font-weight:bold;">📅 ${hijri}</div>
      <div style="font-size:12px;color:#b2dfdb;margin-top:2px;">الموافق ${gregorian} م</div>
      <div id="ramadan-countdown-pill" style="margin-top:10px;background:rgba(0,0,0,0.35);padding:6px 12px;border-radius:12px;font-size:13px;color:#ffd54f;font-weight:bold;display:inline-block;">⏳ جاري حساب المتبقي على رمضان...</div>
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
      <div onclick="window.open('https://wa.me('حمّل تطبيق رفيق المسلم 🌙 مصحف وأذان وقصص أنبياء ومسابقة حسنات: https://github.io'))" style="flex:1;background:#00897b;color:#fff;padding:12px;border-radius:14px;text-align:center;font-weight:900;font-size:13px;cursor:pointer;">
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
        pill.innerText = `🌙 متبقي على رمضان: ${d} يوم و ${h} ساعة`;
      } else {
        pill.innerText = "🌙 رمضان كريم • كل عام وأنتم بخير";
      }
    }
  }, 500);
}
window.addEventListener("DOMContentLoaded", renderHomeDashboard);
if (document.readyState !== "loading") renderHomeDashboard();

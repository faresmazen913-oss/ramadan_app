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
    "اللهم آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار",
    "اللهم إني أسألك الهدى والتقى والعفاف والغنى",
    "يا مقلب القلوب ثبت قلبي على دينك",
    "اللهم أعني على ذكرك وشكرك وحسن عبادتك"
  ];

  const dash = document.createElement("div");
  dash.id = "rafeeq-home-dash";
  dash.style.cssText = "padding:14px 12px 95px 12px;max-width:600px;margin:auto;";
  dash.innerHTML = `
    <div style="background:linear-gradient(135deg,#00695c,#004d40);color:#fff;padding:18px;border-radius:20px;margin-bottom:14px;text-align:center;box-shadow:0 6px 16px rgba(0,0,0,0.2);">
      <div style="font-size:13px;color:#ffd54f;font-weight:bold;">📅 ${hijri}</div>
      <div style="font-size:12px;color:#b2dfdb;margin-top:2px;">الموافق ${gregorian} م</div>
    </div>

    <div class="card" style="border-right:4px solid #ffd54f;margin-bottom:12px;">
      <small style="color:#ffd54f;font-weight:bold;">📖 آية اليوم</small>
      <p style="font-size:16px;line-height:1.8;margin:6px 0 0;font-weight:bold;">${verses[dayIdx % verses.length]}</p>
    </div>

    <div class="card" style="border-right:4px solid #00897b;margin-bottom:12px;">
      <small style="color:#00897b;font-weight:bold;">🕌 حديث اليوم</small>
      <p style="font-size:15px;line-height:1.8;margin:6px 0 0;">${hadiths[dayIdx % hadiths.length]}</p>
    </div>

    <div class="card" style="border-right:4px solid #4db6ac;margin-bottom:14px;">
      <small style="color:#4db6ac;font-weight:bold;">🤲 دعاء اليوم</small>
      <p style="font-size:15px;line-height:1.8;margin:6px 0 0;">${duas[dayIdx % duas.length]}</p>
    </div>

    <div onclick="document.querySelectorAll('nav button').forEach(b=>{if(b.innerText.includes('المتنافسون'))b.click()})" style="background:linear-gradient(135deg,rgba(255,213,79,0.18),rgba(0,137,123,0.18));border:1px solid #ffd54f;padding:14px;border-radius:16px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
      <div>
        <b style="color:#ffd54f;font-size:15px;">🏆 سباق الحسنات والمراكز</b><br>
        <small>تصدّر المنصة واجمع النقاط يومياً!</small>
      </div>
      <span style="background:#ffd54f;color:#000;padding:6px 12px;border-radius:10px;font-weight:bold;font-size:12px;">دخول ◀</span>
    </div>
  `;
  header.insertAdjacentElement("afterend", dash);

  setInterval(() => {
    const activeBtn = document.querySelector("nav button.active");
    const isHome = !activeBtn || activeBtn.innerText.includes("الرئيسية");
    dash.style.display = isHome ? "block" : "none";
  }, 200);
}
window.addEventListener("DOMContentLoaded", renderHomeDashboard);
if (document.readyState !== "loading") renderHomeDashboard();

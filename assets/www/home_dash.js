function renderHomeDashboard() {
  if (document.getElementById("rafeeq-home-dash")) return;
  const header = document.querySelector("header");
  if (!header) return;

  const hijri = new Intl.DateTimeFormat("ar-SA-u-ca-islamic", { day: "numeric", month: "long", year: "numeric" }).format(new Date());
  const verses = [
    "﴿ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ ﴾",
    "﴿ فَإِنَّ مَعَ الْعُسْرِ يُسْرًا • إِنَّ مَعَ الْعُسْرِ يُسْرًا ﴾",
    "﴿ وَقُل رَّبِّ زِدْنِي عِلْمًا ﴾",
    "﴿ إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا ﴾"
  ];
  const todayVerse = verses[new Date().getDate() % verses.length];

  const dash = document.createElement("div");
  dash.id = "rafeeq-home-dash";
  dash.style.cssText = "padding:12px 12px 95px 12px;max-width:600px;margin:auto;";
  dash.innerHTML = `
    <div style="background:linear-gradient(135deg,#00695c,#004d40);color:#fff;padding:18px;border-radius:20px;margin-bottom:14px;box-shadow:0 6px 16px rgba(0,0,0,0.2);text-align:center;">
      <div style="font-size:12px;color:#a5d6a7;margin-bottom:4px;">📅 ${hijri}</div>
      <h2 style="margin:4px 0 10px;color:#ffd54f;font-size:20px;">أهلاً بك في رفيق المسلم 🌙</h2>
      <div style="background:rgba(0,0,0,0.22);padding:12px;border-radius:14px;font-size:15px;line-height:1.7;border:1px solid rgba(255,213,79,0.3);">
        ${todayVerse}
      </div>
    </div>

    <h3 style="margin:10px 6px;font-size:15px;">⚡ الوصول السريع</h3>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;">
      <div onclick="document.querySelectorAll('nav button').forEach(b=>{if(b.innerText.includes('المصحف'))b.click()})" style="background:var(--card);border:1px solid var(--border);padding:16px 10px;border-radius:16px;text-align:center;cursor:pointer;">
        <div style="font-size:28px;margin-bottom:6px;">📖</div>
        <b style="font-size:14px;">المصحف الشريف</b><br><small style="opacity:0.75;">قراءة وتلاوة</small>
      </div>
      <div onclick="document.querySelectorAll('nav button').forEach(b=>{if(b.innerText.includes('المواقيت'))b.click()})" style="background:var(--card);border:1px solid var(--border);padding:16px 10px;border-radius:16px;text-align:center;cursor:pointer;">
        <div style="font-size:28px;margin-bottom:6px;">🕌</div>
        <b style="font-size:14px;">مواقيت الأذان</b><br><small style="opacity:0.75;">GPS وأذان مكة</small>
      </div>
      <div onclick="document.querySelectorAll('nav button').forEach(b=>{if(b.innerText.includes('الأذكار'))b.click()})" style="background:var(--card);border:1px solid var(--border);padding:16px 10px;border-radius:16px;text-align:center;cursor:pointer;">
        <div style="font-size:28px;margin-bottom:6px;">📿</div>
        <b style="font-size:14px;">الأذكار والسبحة</b><br><small style="opacity:0.75;">حصن المسلم</small>
      </div>
      <div onclick="document.querySelectorAll('nav button').forEach(b=>{if(b.innerText.includes('المكتبة'))b.click()})" style="background:var(--card);border:1px solid var(--border);padding:16px 10px;border-radius:16px;text-align:center;cursor:pointer;">
        <div style="font-size:28px;margin-bottom:6px;">📜</div>
        <b style="font-size:14px;">قصص الأنبياء</b><br><small style="opacity:0.75;">موسوعة صوتية</small>
      </div>
    </div>

    <div onclick="document.querySelectorAll('nav button').forEach(b=>{if(b.innerText.includes('المتنافسون'))b.click()})" style="background:linear-gradient(135deg,rgba(255,213,79,0.18),rgba(0,137,123,0.18));border:1px solid #ffd54f;padding:14px;border-radius:16px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
      <div>
        <b style="color:#ffd54f;font-size:15px;">🏆 سباق الحسنات والمراكز</b><br>
        <small>اجمع النقاط من الأذكار والقصص وتصدّر المنصة!</small>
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

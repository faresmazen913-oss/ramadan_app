(function showRafeeqSplash() {
  if (sessionStorage.getItem("rafeeq_splashed")) return;
  sessionStorage.setItem("rafeeq_splashed", "1");

  const style = document.createElement("style");
  style.innerHTML = `
    @keyframes fadeZoomIn { 0% { opacity: 0; transform: scale(0.88); } 100% { opacity: 1; transform: scale(1); } }
    @keyframes floatMoon { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
  `;
  document.head.appendChild(style);

  const sp = document.createElement("div");
  sp.style.cssText = "position:fixed;inset:0;background:#ffffff;z-index:9999999;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:all 0.8s ease;text-align:center;padding:24px;";
  sp.innerHTML = `
    <div style="animation:fadeZoomIn 1.4s ease forwards;">
      <div style="font-size:64px;animation:floatMoon 2.5s infinite ease-in-out;margin-bottom:12px;">🌙</div>
      <h1 style="font-size:28px;font-weight:900;background:linear-gradient(135deg,#00695c,#d4af37,#004d40);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin:0;">
        أهلاً في رفيق المسلم
      </h1>
      <div style="width:90px;height:3px;background:linear-gradient(90deg,#00695c,#ffd54f);margin:14px auto;border-radius:4px;"></div>
    </div>
  `;
  document.body.appendChild(sp);

  setTimeout(() => {
    sp.style.background = "linear-gradient(135deg,#004d40,#00695c,#00332c)";
    sp.innerHTML = `
      <div style="animation:fadeZoomIn 1.2s ease forwards;">
        <div style="font-size:58px;margin-bottom:10px;">🕌✨</div>
        <h2 style="color:#ffd54f;font-size:26px;font-weight:900;margin:0 0 8px;">رمضان كريم</h2>
        <p style="color:#ffffff;font-size:20px;font-weight:bold;margin:0;">وكل عام وأنتم بخير 🌙</p>
      </div>
    `;
  }, 2400);

  setTimeout(() => {
    sp.style.opacity = "0";
    setTimeout(() => sp.remove(), 800);
  }, 4800);
})();

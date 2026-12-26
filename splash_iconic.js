document.documentElement.setAttribute("dir","rtl");
(function(){
  const st = document.createElement("style");
  st.textContent = `
    #iconic-splash { position:fixed; inset:0; z-index:9999999; background:radial-gradient(circle at center, #06443c 0%, #011714 100%); display:flex; flex-direction:column; align-items:center; justify-content:center; transition:opacity 0.6s ease, transform 0.6s ease; }
    #iconic-splash.hide { opacity:0; transform:scale(1.06); pointer-events:none; }
    .sp-crest { width:125px; height:125px; border-radius:50%; border:2px solid rgba(255,213,79,0.5); display:flex; align-items:center; justify-content:center; box-shadow:0 0 40px rgba(255,213,79,0.28), inset 0 0 25px rgba(255,213,79,0.18); animation:spFloat 2.4s ease-in-out infinite; position:relative; }
    .sp-crest::after { content:""; position:absolute; inset:-8px; border-radius:50%; border:1px dashed rgba(255,213,79,0.35); animation:spSpin 12s linear infinite; }
    @keyframes spFloat { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
    @keyframes spSpin { 100%{transform:rotate(360deg)} }
    @keyframes spBar { 0%{width:0%} 100%{width:100%} }
  `;
  document.head.appendChild(st);

  const sp = document.createElement("div");
  sp.id = "iconic-splash";
  sp.innerHTML = `
    <div class="sp-crest">
      <span style="font-size:62px;filter:drop-shadow(0 0 14px rgba(255,213,79,0.8));">☪️</span>
    </div>
    <h1 style="color:#ffd54f;font-size:30px;font-weight:900;margin:18px 0 6px;letter-spacing:1px;text-shadow:0 2px 15px rgba(255,213,79,0.4);">رَفِيقُ الْمُسْلِمِ</h1>
    <p style="color:#b2dfdb;font-size:14px;margin:0 0 22px;opacity:0.9;">زَادُكَ الْيَوْمِيُّ لِلْقُرْآنِ وَالذِّكْرِ وَالصَّلَاةِ</p>
    <div style="width:170px;height:4px;background:rgba(255,255,255,0.12);border-radius:4px;overflow:hidden;">
      <div style="height:100%;background:linear-gradient(90deg,#d4af37,#ffd54f);animation:spBar 2s ease-out forwards;"></div>
    </div>
  `;
  document.documentElement.appendChild(sp);

  setTimeout(() => {
    sp.classList.add("hide");
    setTimeout(() => sp.remove(), 650);
  }, 2800);
})();

(function(){
  const s = document.createElement("style");
  s.textContent = "#splash, .splash, #welcome-screen, #intro-screen { display:none !important; opacity:0 !important; pointer-events:none !important; }";
  document.head.appendChild(s);
})();

setInterval(() => {
  document.querySelectorAll("div").forEach(d => {
    if (d.id !== "iconic-splash" && (d.innerText || "").includes("وكل عام وأنتم بخير")) {
      d.remove();
    }
  });
}, 100);

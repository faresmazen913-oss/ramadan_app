window.loadQuran = function() {
  const box = document.getElementById("surah-list");
  if (!box) return;
  if (!window._QI) { box.innerHTML = "<div class=card>جاري تجهيز الفهرس...</div>"; return; }
  box.innerHTML = window._QI.map(s => `
    <div class="card" onclick="readSurah(${s.n}, '${s.name}')" style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
      <div><b>${s.n}. ${s.name}</b><small>عدد الآيات: ${s.c}</small></div>
      <span>📖</span>
    </div>`).join("");
};
window.readSurah = function(num, name) {
  const list = document.getElementById("surah-list");
  list.innerHTML = `<div class="card"><b>جاري فتح ${name}...</b></div>`;
  const oldS = document.getElementById("dyn-sura-js");
  if (oldS) oldS.remove();
  const sc = document.createElement("script");
  sc.id = "dyn-sura-js";
  sc.src = `surahs/${num}.js`;
  sc.onload = function() {
    list.innerHTML = `
      <button onclick="loadQuran()" style="background:#004d40;color:white;border:none;padding:10px 16px;border-radius:10px;margin-bottom:12px;font-weight:bold;">➡️ رجوع للسور</button>
      <div class="card" style="font-size:21px;line-height:2.1;text-align:justify;">
        <h3 style="text-align:center;color:#00897b;margin-top:0;">${name}</h3>
        ${window._SD || ""}<br><br>
        <button onclick="if(typeof changePts==='function')changePts(15)" style="width:100%;background:#004d40;color:#ffd54f;border:1.5px solid #d4af37;padding:12px;border-radius:12px;font-weight:800;font-size:16px;cursor:pointer;">✅ أتممت قراءة السورة (+15 نقطة)</button>
      </div>`;
    window.scrollTo(0, 0);
  };
  document.body.appendChild(sc);
};

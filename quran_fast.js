(function(){
  const st = document.createElement("style");
  st.textContent = "html, body, .page { max-width: 100% !important; overflow-x: hidden !important; box-sizing: border-box !important; }";
  document.head.appendChild(st);
})();

let _suraTimer = null;
window.loadQuran = function() {
  if (_suraTimer) clearInterval(_suraTimer);
  const box = document.getElementById("surah-list");
  if (!box || !window._QI) return;
  box.innerHTML = window._QI.map(s => `
    <div class="card" onclick="readSurah(${s.n}, '${s.name}', ${s.c})" style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
      <div><b>${s.n}. ${s.name}</b><small>عدد الآيات: ${s.c}</small></div>
      <span>📖</span>
    </div>`).join("");
};

window.addQuranPts = function(num, pts, btn) {
  if (btn && btn.dataset.locked === "1") return;
  const today = new Date().toISOString().slice(0, 10);
  const key = "q_done_" + today + "_" + num;
  if (localStorage.getItem(key)) { alert("⏳ تم احتساب نقاط هذه السورة اليوم بالفعل!"); return; }
  localStorage.setItem(key, "1");
  const isDev = localStorage.getItem("is_dev") === "1";
  const cur = parseInt(localStorage.getItem("rafeeq_pts") || (isDev ? "10000" : "0"), 10);
  const next = cur + pts;
  localStorage.setItem("rafeeq_pts", String(next));
  const badge = document.getElementById("top-pts-badge");
  if (badge) badge.innerText = next;
  if (typeof syncScore === "function") syncScore();
  if (typeof renderPointsPage === "function") renderPointsPage();
  if (btn) { btn.innerText = "✅ تم احتساب +" + pts + " نقطة اليوم"; btn.style.background = "#1b5e20"; }
  alert("🎉 تقبل الله! تم إضافة +" + pts + " نقطة • رصيدك الآن: " + next);
};

window.readSurah = function(num, name, ayahCount) {
  if (_suraTimer) clearInterval(_suraTimer);
  const list = document.getElementById("surah-list");
  list.innerHTML = `<div class="card"><b>جاري فتح ${name}...</b></div>`;
  const oldS = document.getElementById("dyn-sura-js");
  if (oldS) oldS.remove();
  const sc = document.createElement("script");
  sc.id = "dyn-sura-js";
  sc.src = `surahs/${num}.js`;
  sc.onload = function() {
    const today = new Date().toISOString().slice(0, 10);
    const done = localStorage.getItem("q_done_" + today + "_" + num);
    const pts = Math.max(10, ayahCount || 5);
    let waitSec = done ? 0 : Math.max(10, (ayahCount || 5) * 3);
    list.innerHTML = `
      <button onclick="loadQuran()" style="background:#004d40;color:white;border:none;padding:10px 16px;border-radius:10px;margin-bottom:12px;font-weight:bold;">➡️ رجوع للسور</button>
      <div class="card" style="font-size:21px;line-height:2.1;text-align:justify;word-wrap:break-word;">
        <h3 style="text-align:center;color:#00897b;margin-top:0;">${name}</h3>
        ${window._SD || ""}<br><br>
        <button id="q-pts-btn" data-locked="${waitSec > 0 ? '1' : '0'}" onclick="addQuranPts(${num}, ${pts}, this)" style="width:100%;background:${done ? '#1b5e20' : (waitSec > 0 ? '#455a64' : '#004d40')};color:#ffd54f;border:1.5px solid #d4af37;padding:12px;border-radius:12px;font-weight:800;font-size:15px;cursor:pointer;">
          ${done ? '✅ تم احتساب +' + pts + ' نقطة اليوم' : `⏳ اقرأ بتدبر... يتبقى ${waitSec} ثانية`}
        </button>
      </div>`;
    window.scrollTo(0, 0);
    if (waitSec > 0) {
      _suraTimer = setInterval(() => {
        waitSec--;
        const b = document.getElementById("q-pts-btn");
        if (!b) { clearInterval(_suraTimer); return; }
        if (waitSec <= 0) {
          clearInterval(_suraTimer);
          b.dataset.locked = "0";
          b.style.background = "#004d40";
          b.innerText = `✅ أتممت قراءة السورة (+${pts} نقطة)`;
        } else {
          b.innerText = `⏳ اقرأ بتدبر... يتبقى ${waitSec} ثانية`;
        }
      }, 1000);
    }
  };
  document.body.appendChild(sc);
};

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", loadQuran);
else loadQuran();
setInterval(() => {
  const b = document.getElementById("surah-list");
  if (b && (b.innerText.includes("الإنترنت") || b.innerText.includes("جاري تحميل")) && window._QI) loadQuran();
}, 400);

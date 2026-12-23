const CITIES = { "تركيا - طرابزون": "Trabzon,Turkey", "مصر - طنطا": "Tanta,Egypt", "مصر - القاهرة": "Cairo,Egypt", "السعودية - مكة": "Makkah,Saudi Arabia", "الإمارات - دبي": "Dubai,UAE" };
let timings = null, lastP = "";
function playSound() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  [329, 392, 440, 392, 440, 493, 440, 392, 329].forEach((f, i) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = f; g.gain.setValueAtTime(0.4, ctx.currentTime + i * 0.4);
    g.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + (i + 1) * 0.4);
    o.connect(g); g.connect(ctx.destination);
    o.start(ctx.currentTime + i * 0.4); o.stop(ctx.currentTime + (i + 1) * 0.4);
  });
}
function drawAdhan(loc) {
  let b = document.getElementById("smart-adhan-box") || document.createElement("div");
  b.id = "smart-adhan-box";
  if (!b.parentElement) { const h = document.querySelector("header"); if (h) h.after(b); else document.body.prepend(b); }
  const opts = Object.keys(CITIES).map(k => `<option ${k===loc?'selected':''}>${k}</option>`).join("");
  const rows = timings ? [["الفجر","Fajr"],["الظهر","Dhuhr"],["العصر","Asr"],["المغرب","Maghrib"],["العشاء","Isha"]].map(([n,k])=>`<div style="display:flex;justify-content:space-between;padding:5px 10px;background:rgba(255,255,255,0.1);border-radius:8px;margin:4px 0;"><b>${n}</b><span>${timings[k].split(" ")[0]}</span></div>`).join("") : "<small>⏳ جاري تحميل المواقيت...</small>";
  b.innerHTML = `<div style="background:#004d40;color:#fff;padding:12px;border-radius:14px;margin:10px;"><b>🕌 مواقيت الأذان الذكية (${loc})</b><div style="display:flex;gap:5px;margin:6px 0;"><button onclick="loadGPS()" style="flex:1;padding:6px;background:#ffd54f;color:#000;border:none;border-radius:8px;font-weight:bold;">📍 GPS</button><select onchange="loadCity(this.value)" style="flex:1;padding:6px;border-radius:8px;">${opts}</select></div>${rows}<button onclick="playSound()" style="width:100%;margin-top:6px;padding:8px;background:#25D366;color:#fff;border:none;border-radius:8px;font-weight:bold;">🔊 تجربة صوت الأذان الآن</button></div>`;
}
async function loadCity(lbl) {
  drawAdhan(lbl);
  const [c, co] = (CITIES[lbl] || "Trabzon,Turkey").split(",");
  const u = "https://api.aladhan." + `com/v1/timingsByCity?city=${c}&country=${co}&method=5`;
  const r = await fetch(u); const d = await r.json(); timings = d.data.timings; drawAdhan(lbl);
}
function loadGPS() {
  navigator.geolocation.getCurrentPosition(async p => {
    drawAdhan("📍 موقعك GPS");
    const u = "https://api.aladhan." + `com/v1/timings?latitude=${p.coords.latitude}&longitude=${p.coords.longitude}&method=5`;
    const r = await fetch(u); const d = await r.json(); timings = d.data.timings; drawAdhan("📍 موقعك GPS");
  }, () => alert("فعّل GPS في الهاتف"));
}
setInterval(() => {
  if (!timings) return;
  const n = new Date(), hm = n.getHours().toString().padStart(2,"0") + ":" + n.getMinutes().toString().padStart(2,"0");
  ["Fajr","Dhuhr","Asr","Maghrib","Isha"].forEach(k => { if (timings[k]?.startsWith(hm) && lastP !== k+hm) { lastP = k+hm; playSound(); } });
}, 15000);
setTimeout(() => loadCity("تركيا - طرابزون"), 500);

const CITIES = {
  "مصر - القاهرة": { city: "Cairo", country: "Egypt" },
  "مصر - الإسكندرية": { city: "Alexandria", country: "Egypt" },
  "السعودية - مكة المكرمة": { city: "Makkah", country: "Saudi Arabia" },
  "السعودية - الرياض": { city: "Riyadh", country: "Saudi Arabia" },
  "تركيا - إسطنبول": { city: "Istanbul", country: "Turkey" },
  "تركيا - طرابزون": { city: "Trabzon", country: "Turkey" },
  "الإمارات - دبي": { city: "Dubai", country: "UAE" },
  "الأردن - عمّان": { city: "Amman", country: "Jordan" },
  "المغرب - الرباط": { city: "Rabat", country: "Morocco" },
  "الجزائر - الجزائر": { city: "Algiers", country: "Algeria" }
};
let adhanAudio = new Audio("https://www.islamcan.com/audio/adhan/azan1.mp3");
let adhanEnabled = localStorage.getItem("adhan_on") !== "0";
let todayTimings = null;
let lastPlayedPrayer = "";
async function fetchPrayersByCity(label) {
  const info = CITIES[label] || CITIES["مصر - القاهرة"];
  localStorage.setItem("prayer_mode", "city");
  localStorage.setItem("prayer_city", label);
  try {
    const res = await fetch(`https://api.aladhan.com/v1/timingsByCity?city=${info.city}&country=${info.country}&method=5`);
    const json = await res.json();
    if (json && json.data) {
      todayTimings = json.data.timings;
      renderAdhanBox(label, json.data.date.hijri.date);
    }
  } catch (_) {}
}
function fetchPrayersByGPS() {
  if (!navigator.geolocation) { alert("المتصفح لا يدعم GPS، اختر الدولة من القائمة"); return; }
  const st = document.getElementById("gps-status");
  if (st) st.innerText = "⏳ جاري تحديد موقعك عبر GPS...";
  navigator.geolocation.getCurrentPosition(async (pos) => {
    const { latitude, longitude } = pos.coords;
    localStorage.setItem("prayer_mode", "gps");
    try {
      const res = await fetch(`https://api.aladhan.com/v1/timings?latitude=${latitude}&longitude=${longitude}&method=5`);
      const json = await res.json();
      if (json && json.data) {
        todayTimings = json.data.timings;
        renderAdhanBox("📍 موقعك الحالي (GPS)", json.data.date.hijri.date);
      }
    } catch (_) {}
  }, () => { alert("⚠️ يرجى تفعيل الموقع (Location) في الهاتف أو اختيار الدولة يدوياً"); });
}
function toggleAdhanSound() {
  adhanEnabled = !adhanEnabled;
  localStorage.setItem("adhan_on", adhanEnabled ? "1" : "0");
  const btn = document.getElementById("adhan-toggle-btn");
  if (btn) btn.innerText = adhanEnabled ? "🔔 الأذان التلقائي: مفعّل" : "🔕 الأذان التلقائي: متوقف";
}
function testAdhan() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance("الله أكبر، الله أكبر، حان الآن موعد الأذان");
    u.lang = "ar-SA"; u.rate = 0.85;
    window.speechSynthesis.speak(u);
  }
  try { adhanAudio.src = "https://download.tvquran." + "com/download/Adhan/Azan_Makkah.mp3"; adhanAudio.play().catch(()=>{}); } catch(_){}
}
function renderAdhanBox(locName, hijriDate) {
  let box = document.getElementById("smart-adhan-box");
  if (!box) {
    const target = document.getElementById("prayer-times") || document.getElementById("prayers-content") || document.querySelector("#prayers") || document.body;
    box = document.createElement("div"); box.id = "smart-adhan-box";
    target.prepend(box);
  }
  const names = { Fajr: "الفجر", Dhuhr: "الظهر", Asr: "العصر", Maghrib: "المغرب", Isha: "العشاء" };
  const opts = Object.keys(CITIES).map(c => `<option value="${c}" ${localStorage.getItem("prayer_city")===c?"selected":""}>${c}</option>`).join("");
  const list = todayTimings ? Object.keys(names).map(k => `
    <div style="display:flex;justify-content:space-between;padding:8px 12px;background:rgba(255,255,255,0.1);border-radius:10px;margin:5px 0;">
      <b>🕌 ${names[k]}</b><span style="color:#ffd54f;font-weight:900;">${todayTimings[k].split(" ")[0]}</span>
    </div>`).join("") : "";
  box.innerHTML = `
    <div style="background:linear-gradient(135deg,#004d40,#00695c);color:#fff;padding:16px;border-radius:18px;margin:10px;box-shadow:0 6px 16px rgba(0,0,0,0.2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <b>🕌 مواقيت الأذان الذكية</b><small>${hijriDate || ""}</small>
      </div>
      <div id="gps-status" style="font-size:12px;color:#ffd54f;margin-bottom:8px;">الموقع: ${locName}</div>
      <div style="display:flex;gap:6px;margin-bottom:8px;">
        <button onclick="fetchPrayersByGPS()" style="flex:1;padding:8px;background:#ffd54f;color:#000;border:none;border-radius:10px;font-weight:800;font-size:12px;">📍 تحديد موقعي GPS</button>
        <select onchange="fetchPrayersByCity(this.value)" style="flex:1;padding:8px;border-radius:10px;border:none;font-family:inherit;font-size:12px;">${opts}</select>
      </div>
      ${list}
      <div style="display:flex;gap:6px;margin-top:10px;">
        <button id="adhan-toggle-btn" onclick="toggleAdhanSound()" style="flex:1;padding:8px;background:rgba(255,255,255,0.15);color:#fff;border:none;border-radius:10px;font-weight:700;font-size:12px;">${adhanEnabled ? "🔔 الأذان التلقائي: مفعّل" : "🔕 الأذان التلقائي: متوقف"}</button>
        <button onclick="testAdhan()" style="padding:8px 12px;background:#25D366;color:#fff;border:none;border-radius:10px;font-weight:800;font-size:12px;">🔊 تجربة الأذان</button>
      </div>
    </div>`;
}
setInterval(() => {
  if (!adhanEnabled || !todayTimings) return;
  const now = new Date();
  const hhmm = now.getHours().toString().padStart(2,"0") + ":" + now.getMinutes().toString().padStart(2,"0");
  ["Fajr","Dhuhr","Asr","Maghrib","Isha"].forEach(p => {
    if (todayTimings[p] && todayTimings[p].startsWith(hhmm) && lastPlayedPrayer !== p + hhmm) {
      lastPlayedPrayer = p + hhmm;
      adhanAudio.play().catch(()=>{});
    }
  });
}, 15000);
window.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("prayer_mode") === "gps") fetchPrayersByGPS();
  else fetchPrayersByCity(localStorage.getItem("prayer_city") || "تركيا - طرابزون");
});

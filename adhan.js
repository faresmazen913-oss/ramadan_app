function fmt12(t) {
  const [hStr, mStr] = t.split(" ")[0].split(":");
  let h = parseInt(hStr, 10);
  const ampm = h >= 12 ? "م" : "ص";
  h = h % 12 || 12;
  return String(h).padStart(2, "0") + ":" + mStr + " " + ampm;
}

function sendTimingsToNative(t) {
  try {
    if (window.AdhanChannel) window.AdhanChannel.postMessage(JSON.stringify(t)); localStorage.setItem("native_alarm_synced", "1");
  } catch(_) {}
}

const CITIES = {
  "مصر - طنطا": "Tanta,Egypt",
  "مصر - القاهرة": "Cairo,Egypt",
  "مصر - الإسكندرية": "Alexandria,Egypt",
  "مصر - المنصورة": "Mansoura,Egypt",
  "السعودية - مكة المكرمة": "Makkah,Saudi Arabia",
  "السعودية - المدينة المنورة": "Madinah,Saudi Arabia",
  "السعودية - الرياض": "Riyadh,Saudi Arabia",
  "السعودية - جدة": "Jeddah,Saudi Arabia",
  "الإمارات - دبي": "Dubai,UAE",
  "الإمارات - أبوظبي": "Abu Dhabi,UAE",
  "الكويت - الكويت": "Kuwait City,Kuwait",
  "قطر - الدوحة": "Doha,Qatar",
  "البحرين - المنامة": "Manama,Bahrain",
  "عُمان - مسقط": "Muscat,Oman",
  "الأردن - عمّان": "Amman,Jordan",
  "فلسطين - القدس": "Jerusalem,Palestine",
  "لبنان - بيروت": "Beirut,Lebanon",
  "سوريا - دمشق": "Damascus,Syria",
  "العراق - بغداد": "Baghdad,Iraq",
  "اليمن - صنعاء": "Sanaa,Yemen",
  "ليبيا - طرابلس": "Tripoli,Libya",
  "تونس - تونس": "Tunis,Tunisia",
  "الجزائر - الجزائر": "Algiers,Algeria",
  "المغرب - الرباط": "Rabat,Morocco",
  "السودان - الخرطوم": "Khartoum,Sudan",
  "تركيا - إسطنبول": "Istanbul,Turkey",
  "تركيا - طرابزون": "Trabzon,Turkey",
  "ألمانيا - برلين": "Berlin,Germany",
  "فرنسا - باريس": "Paris,France",
  "بريطانيا - لندن": "London,United Kingdom",
  "أمريكا - نيويورك": "New York,USA"
};
let timings = null, lastP = "", audioUnlocked = false;
let azanAudio = new Audio("https://www.islamcan." + "com/audio/adhan/azan1.mp3");

document.addEventListener("touchstart", unlockAudio, { once: true });
document.addEventListener("click", unlockAudio, { once: true });
function unlockAudio() {
  if (audioUnlocked) return;
  azanAudio.muted = true;
  azanAudio.play().then(() => {
    azanAudio.pause(); azanAudio.currentTime = 0; azanAudio.muted = false; audioUnlocked = true;
  }).catch(() => {});
}

function playSound(prayerName) {
  if (!azanAudio.paused && !prayerName) { azanAudio.pause(); azanAudio.currentTime = 0; return; }
  azanAudio.muted = false;
  azanAudio.currentTime = 0;
  azanAudio.play().catch(() => alert("اضغط موافق لتشغيل أذان " + (prayerName || "مكة")));
  if (prayerName) alert("🕌 حان الآن موعد أذان " + prayerName);
}

function hideOldStaticCard() {
  document.querySelectorAll(".card, div").forEach(el => {
    if (el.children.length <= 3 && el.innerText && el.innerText.includes("الصلاة القادمة (طنطا)")) {
      el.style.display = "none";
    }
  });
}

function drawAdhan(loc) {
  hideOldStaticCard();
  let b = document.getElementById("smart-adhan-box") || document.createElement("div");
  b.id = "smart-adhan-box";
  if (!b.parentElement) {
    const h = document.querySelector("header");
    if (h) h.after(b); else document.body.prepend(b);
  }
  const opts = Object.keys(CITIES).map(k => `<option ${k===loc?"selected":""}>${k}</option>`).join("");
  const rows = timings ? [["الفجر","Fajr"],["الظهر","Dhuhr"],["العصر","Asr"],["المغرب","Maghrib"],["العشاء","Isha"]].map(([n,k]) =>
    `<div style="display:flex;justify-content:space-between;padding:6px 12px;background:rgba(255,255,255,0.1);border-radius:8px;margin:4px 0;"><b>${n}</b><span style="color:#ffd54f;font-weight:bold;">${fmt12(timings[k])}</span></div>`
  ).join("") : "<small>⏳ جاري تحميل المواقيت...</small>";

  b.innerHTML = `<div style="background:#004d40;color:#fff;padding:14px;border-radius:16px;margin:10px;box-shadow:0 4px 12px rgba(0,0,0,0.2);">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
      <b>🕌 مواقيت الأذان (${loc})</b>
      <small style="color:#a5d6a7;">${audioUnlocked ? "🔔 الأذان مفعّل" : "👆 المس الشاشة لتفعيله"}</small>
    </div>
    <div style="display:flex;gap:5px;margin:6px 0;">
      <button onclick="loadGPS()" style="padding:8px 12px;background:#ffd54f;color:#000;border:none;border-radius:8px;font-weight:bold;">📍 GPS</button>
      <select onchange="loadCity(this.value)" style="flex:1;padding:8px;border-radius:8px;">${opts}</select>
    </div>
    <div style="display:flex;gap:5px;margin:6px 0;">
      <input id="custom-city-inp" placeholder="أو اكتب أي مدينة (مثل: Mansoura أو Paris)..." style="flex:1;padding:7px 10px;border-radius:8px;border:none;font-size:12px;">
      <button onclick="searchCustomCity()" style="padding:7px 12px;background:#00897b;color:#fff;border:none;border-radius:8px;font-weight:bold;font-size:12px;">بحث</button>
    </div>
    ${rows}
    <button onclick="playSound()" style="width:100%;margin-top:8px;padding:10px;background:#25D366;color:#fff;border:none;border-radius:10px;font-weight:bold;">🔊 تجربة / إيقاف أذان مكة</button>
  </div>`;
}

async function loadCity(lbl) {
  localStorage.setItem("saved_city_lbl", lbl);
  drawAdhan(lbl);
  const [c, co] = (CITIES[lbl] || "Tanta,Egypt").split(",");
  const u = "https://api.aladhan." + `com/v1/timingsByCity?city=${encodeURIComponent(c)}&country=${encodeURIComponent(co)}&method=5`;
  try { const r = await fetch(u); const d = await r.json(); timings = d.data.timings; drawAdhan(lbl); } catch(_){}
}

async function searchCustomCity() {
  const q = document.getElementById("custom-city-inp")?.value.trim();
  if (!q) return;
  drawAdhan("🌍 " + q);
  const u = "https://api.aladhan." + `com/v1/timingsByAddress?address=${encodeURIComponent(q)}&method=5`;
  try {
    const r = await fetch(u); const d = await r.json();
    if (d && d.data && d.data.timings) { timings = d.data.timings; drawAdhan("🌍 " + q); }
    else alert("لم يتم العثور على المدينة، اكتب اسمها بالإنجليزية مثل: Paris أو Cairo");
  } catch(_){}
}

function loadGPS() {
  if (!navigator.geolocation) { alert("المتصفح لا يدعم GPS"); return; }
  drawAdhan("⏳ جاري تحديد موقعك...");
  navigator.geolocation.getCurrentPosition(async p => {
    const u = "https://api.aladhan." + `com/v1/timings?latitude=${p.coords.latitude}&longitude=${p.coords.longitude}&method=5`;
    try { const r = await fetch(u); const d = await r.json(); timings = d.data.timings; drawAdhan("📍 موقعك GPS"); } catch(_){}
  }, () => alert("⚠️ فعّل الموقع (Location) في الهاتف أو اختر مدينتك من القائمة"));
}

setInterval(() => {
  if (!timings) return;
  const n = new Date(), hm = n.getHours().toString().padStart(2,"0") + ":" + n.getMinutes().toString().padStart(2,"0");
  const arNames = { Fajr: "الفجر", Dhuhr: "الظهر", Asr: "العصر", Maghrib: "المغرب", Isha: "العشاء" };
  Object.keys(arNames).forEach(k => {
    if (timings[k]?.startsWith(hm) && lastP !== k+hm) {
      lastP = k+hm;
      playSound(arNames[k]);
    }
  });
}, 5000);

window.addEventListener("DOMContentLoaded", () => loadCity(localStorage.getItem("saved_city_lbl") || "مصر - طنطا"));
if (document.readyState !== "loading") loadCity(localStorage.getItem("saved_city_lbl") || "مصر - طنطا");




setInterval(() => {
  const b = document.getElementById("smart-adhan-box");
  if (!b) return;
  const activeBtn = document.querySelector("nav button.active");
  const isPrayersTab = activeBtn && activeBtn.innerText.includes("المواقيت");
  if (isPrayersTab) {
    const pSec = document.getElementById("prayers") || document.querySelector(".tab-page:not([style*=\"display: none\"])");
    if (pSec) {
      Array.from(pSec.children).forEach(ch => { if (ch.id !== "smart-adhan-box") ch.style.display = "none"; });
      if (b.parentElement !== pSec) pSec.prepend(b);
    }
    b.style.display = "block";
  } else {
    b.style.display = "none";
  }
}, 250);

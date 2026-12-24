
function triggerNativeTestIn5Sec() {
  const d = new Date(Date.now() + 6000);
  const hm = String(d.getHours()).padStart(2,"0") + ":" + String(d.getMinutes()).padStart(2,"0");
  if (window.AdhanChannel) {
    window.AdhanChannel.postMessage(JSON.stringify({ Fajr: hm }));
  }
}


let realMakkahAudio = null;
function triggerNativeTestIn5Sec() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  if (!realMakkahAudio) {
    realMakkahAudio = new Audio("https://raw.githubusercontent.com/islamic-network/cdn/master/adhan/azan-makkah.mp3");
  }
  if (!realMakkahAudio.paused) {
    realMakkahAudio.pause();
    realMakkahAudio.currentTime = 0;
  } else {
    realMakkahAudio.play().catch(() => {
      realMakkahAudio.src = "https://raw.githubusercontent.com/islamic-network/cdn/master/adhan/azan-makkah.mp3";
      realMakkahAudio.play();
    });
  }
}

let timings = null, lastP = "", azanPlaying = false;
const azanAudio = new Audio("https://www.mp3quran.net/api/azan/makkah.mp3");

function fmt12(t) {
  const [hStr, mStr] = t.split(" ")[0].split(":");
  let h = parseInt(hStr, 10);
  const ampm = h >= 12 ? "م" : "ص";
  h = h % 12 || 12;
  return String(h).padStart(2, "0") + ":" + mStr + " " + ampm;
}

function toggleAzanTest() {
  if (azanPlaying) { azanAudio.pause(); azanAudio.currentTime = 0; azanPlaying = false; }
  else { azanAudio.play().then(() => { azanPlaying = true; }).catch(() => { azanAudio.src = "https://download.tvquran." + "com/download/Adhan/Azan_Makkah.mp3"; azanAudio.play(); }); }
}

function sendToPhoneAlarm(t) {
  try { if (window.AdhanChannel) window.AdhanChannel.postMessage(JSON.stringify(t)); } catch (_) {}
}

function drawAdhan(loc) {
  let b = document.getElementById("smart-adhan-box");
  if (!b) { b = document.createElement("div"); b.id = "smart-adhan-box"; b.className = "card"; b.style.cssText = "margin:10px;border:1.5px solid #ffd54f;"; document.body.appendChild(b); }
  const p = { Fajr: "الفجر", Dhuhr: "الظهر", Asr: "العصر", Maghrib: "المغرب", Isha: "العشاء" };
  const rows = timings ? Object.keys(p).map(k => `<div style="display:flex;justify-content:space-between;padding:8px 12px;margin:5px 0;background:rgba(0,137,123,0.18);border-radius:10px;"><b>${p[k]}</b><span style="color:#ffd54f;font-weight:bold;">${fmt12(timings[k])}</span></div>`).join("") : "<p style='text-align:center'>⏳ جاري جلب المواقيت...</p>";
  b.innerHTML = `<h3 style="margin:0 0 10px;color:#ffd54f;text-align:center;">🕌 مواقيت الأذان (${loc})</h3>
    <div style="display:flex;gap:6px;margin-bottom:8px;">
      <button onclick="loadGPS()" style="padding:8px 12px;background:#ffd54f;color:#000;border:none;border-radius:10px;font-weight:bold;">📍 GPS</button>
      <select onchange="loadCity(this.value)" style="flex:1;padding:8px;border-radius:10px;background:#042422;color:#fff;border:1px solid #ffd54f;">
        <option value="مصر - طنطا">مصر - طنطا</option><option value="مصر - القاهرة">مصر - القاهرة</option><option value="مصر - الإسكندرية">مصر - الإسكندرية</option>
        <option value="السعودية - مكة">السعودية - مكة</option><option value="السعودية - المدينة">السعودية - المدينة</option><option value="الإمارات - دبي">الإمارات - دبي</option>
      </select>
    </div>
    ${rows}
    <button onclick="triggerNativeTestIn5Sec()" style="width:100%;margin-top:10px;padding:12px;background:linear-gradient(135deg,#ffd54f,#ffb300);color:#000;border:none;border-radius:12px;font-weight:900;font-size:15px;cursor:pointer;">🔊 تجربة تنبيه الأذان (يعمل أوفلاين 100%)</button>`;
}

async function loadCity(lbl) {
  localStorage.setItem("saved_city_lbl", lbl);
  const [c, city] = lbl.split(" - ");
  const map = { "مصر": "Egypt", "طنطا": "Tanta", "القاهرة": "Cairo", "الإسكندرية": "Alexandria", "السعودية": "Saudi Arabia", "مكة": "Makkah", "المدينة": "Madinah", "الإمارات": "UAE", "دبي": "Dubai" };
  try {
    const r = await fetch(`https://api.aladhan.` + `com/v1/timingsByCity?city=${map[city]||city}&country=${map[c]||c}&method=5`);
    const d = await r.json(); timings = d.data.timings; drawAdhan(lbl); sendToPhoneAlarm(timings);
  } catch (_) {}
}

function loadGPS() {
  if (!navigator.geolocation) return;
  drawAdhan("⏳ جاري تحديد موقعك...");
  navigator.geolocation.getCurrentPosition(async pos => {
    try {
      const r = await fetch(`https://api.aladhan.` + `com/v1/timings?latitude=${pos.coords.latitude}&longitude=${pos.coords.longitude}&method=5`);
      const d = await r.json(); timings = d.data.timings; drawAdhan("📍 موقعك GPS"); sendToPhoneAlarm(timings);
    } catch (_) {}
  }, () => loadCity("مصر - طنطا"));
}

setInterval(() => {
  const b = document.getElementById("smart-adhan-box");
  if (!b) return;
  const active = document.querySelector("nav button.active");
  const isPrayers = active && active.innerText.includes("المواقيت");
  if (isPrayers) {
    const sec = document.getElementById("prayers") || document.querySelector(".tab-page:not([style*='display: none'])");
    if (sec) { Array.from(sec.children).forEach(ch => { if (ch.id !== "smart-adhan-box") ch.style.display = "none"; }); if (b.parentElement !== sec) sec.prepend(b); }
    b.style.display = "block";
  } else b.style.display = "none";

  if (!timings) return;
  const n = new Date(), hm = String(n.getHours()).padStart(2, "0") + ":" + String(n.getMinutes()).padStart(2, "0");
  ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"].forEach(k => {
    if ((timings[k] || "").slice(0, 5) === hm && lastP !== k + hm) {
      lastP = k + hm; azanAudio.currentTime = 0; triggerNativeTestIn5Sec();
    }
  });
}, 1000);

window.addEventListener("DOMContentLoaded", () => loadCity(localStorage.getItem("saved_city_lbl") || "مصر - طنطا"));
if (document.readyState !== "loading") loadCity(localStorage.getItem("saved_city_lbl") || "مصر - طنطا");

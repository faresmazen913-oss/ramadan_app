const CITIES_OFFLINE = {
  "مصر - طنطا": { coords: [30.7865, 31.0004], method: "Egypt" },
  "مصر - القاهرة": { coords: [30.0444, 31.2357], method: "Egypt" },
  "مصر - الإسكندرية": { coords: [31.2001, 29.9187], method: "Egypt" },
  "السعودية - مكة": { coords: [21.4225, 39.8262], method: "Makkah" },
  "السعودية - المدينة": { coords: [24.5247, 39.5692], method: "Makkah" },
  "الإمارات - دبي": { coords: [25.2048, 55.2708], method: "MWL" }
};

let timings = null, lastP = "", azanPlaying = false;
const azanAudio = new Audio("azan.mp3");

function normT(t) {
  const a = t.split(":");
  return ("0" + a[0]).slice(-2) + ":" + ("0" + a[1]).slice(-2);
}

function fmt12(t) {
  const [hStr, mStr] = t.split(" ")[0].split(":");
  let h = parseInt(hStr, 10);
  const ampm = h >= 12 ? "م" : "ص";
  h = h % 12 || 12;
  return String(h).padStart(2, "0") + ":" + mStr + " " + ampm;
}

function sendToPhoneAlarm(payload) {
  try {
    if (window.AdhanChannel) {
      window.AdhanChannel.postMessage(typeof payload === "string" ? payload : JSON.stringify(payload));
    }
  } catch (_) {}
}

function triggerNativeTestIn5Sec() {
  sendToPhoneAlarm("TEST_NOW");
  if (azanPlaying) {
    azanAudio.pause();
    azanAudio.currentTime = 0;
    azanPlaying = false;
  } else {
    azanAudio.currentTime = 0;
    azanAudio.play().then(() => { azanPlaying = true; }).catch(() => {});
  }
  const btn = document.getElementById("test-adhan-btn");
  if (btn) {
    const old = btn.innerHTML;
    btn.innerHTML = "✅ تم إرسال التنبيه (سيعمل خلال 3 ثوانٍ)";
    setTimeout(() => { btn.innerHTML = old; }, 3500);
  }
}

function calcOfflineTimes(coords, method) {
  if (typeof prayTimes === "undefined") return;
  prayTimes.setMethod(method || "Egypt");
  const tz = -new Date().getTimezoneOffset() / 60;
  const t = prayTimes.getTimes(new Date(), coords, tz);
  timings = {
    Fajr: normT(t.fajr),
    Sunrise: normT(t.sunrise),
    Dhuhr: normT(t.dhuhr),
    Asr: normT(t.asr),
    Maghrib: normT(t.maghrib),
    Isha: normT(t.isha)
  };
}

function drawAdhan(loc) {
  let b = document.getElementById("smart-adhan-box");
  if (!b) {
    b = document.createElement("div");
    b.id = "smart-adhan-box";
    b.className = "card";
    b.style.cssText = "margin:10px;border:1.5px solid #ffd54f;";
    document.body.appendChild(b);
  }
  const p = { Fajr: "الفجر", Dhuhr: "الظهر", Asr: "العصر", Maghrib: "المغرب", Isha: "العشاء" };
  const rows = timings
    ? Object.keys(p).map(k => `<div style="display:flex;justify-content:space-between;padding:8px 12px;margin:5px 0;background:rgba(0,137,123,0.18);border-radius:10px;"><b>${p[k]}</b><span style="color:#ffd54f;font-weight:bold;">${fmt12(timings[k])}</span></div>`).join("")
    : "<p style='text-align:center'>⏳ جاري حساب المواقيت...</p>";

  const opts = Object.keys(CITIES_OFFLINE).map(c => `<option value="${c}" ${c === loc ? "selected" : ""}>${c}</option>`).join("");

  b.innerHTML = `<h3 style="margin:0 0 10px;color:#ffd54f;text-align:center;">🕌 مواقيت الأذان (${loc})</h3>
    <div style="display:flex;gap:6px;margin-bottom:8px;">
      <button onclick="loadGPS()" style="padding:8px 12px;background:#ffd54f;color:#000;border:none;border-radius:10px;font-weight:bold;">📍 GPS</button>
      <select onchange="loadCity(this.value)" style="flex:1;padding:8px;border-radius:10px;background:#042422;color:#fff;border:1px solid #ffd54f;">${opts}</select>
    </div>
    ${rows}
    <button id="test-adhan-btn" onclick="triggerNativeTestIn5Sec()" style="width:100%;margin-top:10px;padding:12px;background:linear-gradient(135deg,#ffd54f,#ffb300);color:#000;border:none;border-radius:12px;font-weight:900;font-size:15px;cursor:pointer;">🔊 تجربة تنبيه الأذان (أوفلاين 100%)</button>`;
}

function loadCity(lbl) {
  const city = CITIES_OFFLINE[lbl] ? lbl : "مصر - طنطا";
  localStorage.setItem("saved_city_lbl", city);
  calcOfflineTimes(CITIES_OFFLINE[city].coords, CITIES_OFFLINE[city].method);
  drawAdhan(city);
  if (timings) sendToPhoneAlarm(timings);
}

function loadGPS() {
  if (!navigator.geolocation) { loadCity("مصر - طنطا"); return; }
  drawAdhan("⏳ جاري تحديد موقعك...");
  navigator.geolocation.getCurrentPosition(pos => {
    calcOfflineTimes([pos.coords.latitude, pos.coords.longitude], "Egypt");
    drawAdhan("📍 موقعك GPS");
    if (timings) sendToPhoneAlarm(timings);
  }, () => loadCity(localStorage.getItem("saved_city_lbl") || "مصر - طنطا"));
}

setInterval(() => {
  const b = document.getElementById("smart-adhan-box");
  if (!b) return;
  const active = document.querySelector("nav button.active");
  const isPrayers = active && active.innerText.includes("المواقيت");
  if (isPrayers) {
    const sec = document.getElementById("prayers") || document.querySelector(".tab-page:not([style*='display: none'])");
    if (sec) {
      Array.from(sec.children).forEach(ch => { if (ch.id !== "smart-adhan-box" && ch.id !== "qibla-card-box") ch.style.display = "none"; });
      if (b.parentElement !== sec) sec.prepend(b);
    }
    b.style.display = "block";
  } else b.style.display = "none";

  if (!timings) return;
  const n = new Date(), hm = String(n.getHours()).padStart(2, "0") + ":" + String(n.getMinutes()).padStart(2, "0");
  ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"].forEach(k => {
    if ((timings[k] || "").slice(0, 5) === hm && lastP !== k + hm) {
      lastP = k + hm;
      azanAudio.currentTime = 0;
      azanAudio.play().catch(() => {});
    }
  });
}, 1000);

window.addEventListener("DOMContentLoaded", () => loadCity(localStorage.getItem("saved_city_lbl") || "مصر - طنطا"));
if (document.readyState !== "loading") loadCity(localStorage.getItem("saved_city_lbl") || "مصر - طنطا");

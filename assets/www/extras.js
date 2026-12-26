(function(){
  const style = document.createElement("style");
  style.textContent = `
    nav { overflow-x: auto; white-space: nowrap; scrollbar-width: none; gap: 4px; padding: 6px 4px !important; }
    nav::-webkit-scrollbar { display: none; }
    nav button { min-width: 64px; flex-shrink: 0; font-size: 11px !important; border-radius: 12px; transition: 0.2s; }
    nav button.active { background: rgba(255, 213, 79, 0.2) !important; color: #ffd54f !important; transform: translateY(-2px); }
    .tasbih-circle { width: 190px; height: 190px; border-radius: 50%; margin: 18px auto; background: radial-gradient(circle at 30% 30%, #00897b, #00332c); border: 4px solid #ffd54f; box-shadow: 0 0 25px rgba(255,213,79,0.35), inset 0 0 20px rgba(0,0,0,0.5); display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer; user-select: none; transition: transform 0.08s; }
    .tasbih-circle:active { transform: scale(0.94); }
    .qibla-dial { width: 210px; height: 210px; border-radius: 50%; margin: 16px auto; border: 3px solid #ffd54f; background: radial-gradient(circle, #063832, #021c19); position: relative; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 20px rgba(0,0,0,0.5); }
    .qibla-arrow { font-size: 54px; transition: transform 0.25s ease-out; filter: drop-shadow(0 0 8px #ffd54f); }
  `;
  document.head.appendChild(style);

  const dhikrList = ["سبحان الله", "الحمد لله", "الله أكبر", "أستغفر الله العظيم", "لا إله إلا الله", "اللهم صلِّ وسلم على نبينا محمد"];
  let dIdx = 0, count = parseInt(localStorage.getItem("tasbih_count") || "0", 10), total = parseInt(localStorage.getItem("tasbih_total") || "0", 10);

  window.tapTasbih = function() {
    count++; total++;
    localStorage.setItem("tasbih_count", count);
    localStorage.setItem("tasbih_total", total);
    if (navigator.vibrate) navigator.vibrate(35);
    const cEl = document.getElementById("t-count"), totEl = document.getElementById("t-total");
    if (cEl) cEl.textContent = count;
    if (totEl) totEl.textContent = total;
    if (count % 33 === 0 && typeof changePts === "function") changePts(5);
  };

  window.nextDhikr = function() {
    dIdx = (dIdx + 1) % dhikrList.length;
    count = 0;
    localStorage.setItem("tasbih_count", 0);
    const lbl = document.getElementById("t-dhikr"), cEl = document.getElementById("t-count");
    if (lbl) lbl.textContent = dhikrList[dIdx];
    if (cEl) cEl.textContent = 0;
  };

  window.resetTasbih = function() {
    count = 0; localStorage.setItem("tasbih_count", 0);
    const cEl = document.getElementById("t-count");
    if (cEl) cEl.textContent = 0;
  };

  function calcQiblaAngle(lat, lon) {
    const mLat = 21.4225 * Math.PI / 180, mLon = 39.8262 * Math.PI / 180;
    const pLat = lat * Math.PI / 180, pLon = lon * Math.PI / 180;
    const y = Math.sin(mLon - pLon);
    const x = Math.cos(pLat) * Math.tan(mLat) - Math.sin(pLat) * Math.cos(mLon - pLon);
    return Math.round((Math.atan2(y, x) * 180 / Math.PI + 360) % 360);
  }

  let qiblaBearing = calcQiblaAngle(30.7865, 31.0004); // طنطا افتراضياً (136 درجة)

  function injectPages() {
    const nav = document.querySelector("nav");
    if (!nav || document.getElementById("nav-tasbih")) return;

    const btnT = document.createElement("button");
    btnT.id = "nav-tasbih";
    btnT.innerHTML = "<span>📿</span>السبحة";
    btnT.onclick = function() { go("tasbih_page", this); };

    const btnQ = document.createElement("button");
    btnQ.id = "nav-qibla";
    btnQ.innerHTML = "<span>🧭</span>القبلة";
    btnQ.onclick = function() { go("qibla_page", this); };

    nav.appendChild(btnT);
    nav.appendChild(btnQ);

    const pT = document.createElement("div");
    pT.id = "tasbih_page";
    pT.className = "page";
    pT.innerHTML = `
      <div class="card" style="text-align:center;border:1.5px solid #ffd54f;">
        <h3 style="color:#ffd54f;margin-top:0;">📿 السبحة الإلكترونية الملكية</h3>
        <div id="t-dhikr" style="font-size:22px;font-weight:900;color:#fff;background:rgba(0,137,123,0.25);padding:10px;border-radius:12px;margin-bottom:8px;">${dhikrList[0]}</div>
        <div class="tasbih-circle" onclick="tapTasbih()">
          <span id="t-count" style="font-size:48px;font-weight:900;color:#ffd54f;">${count}</span>
          <small style="color:#b2dfdb;font-size:13px;">اضغط للتسبيح</small>
        </div>
        <p style="color:#ffd54f;font-size:14px;">إجمالي تسبيحاتك: <b id="t-total">${total}</b> (+5 نقاط كل 33 تسبيحة)</p>
        <div style="display:flex;gap:8px;justify-content:center;">
          <button onclick="nextDhikr()" style="flex:1;padding:10px;background:#ffd54f;color:#000;border:none;border-radius:10px;font-weight:bold;">🔄 تغيير الذكر</button>
          <button onclick="resetTasbih()" style="padding:10px 16px;background:#c62828;color:#fff;border:none;border-radius:10px;font-weight:bold;">تصفير</button>
        </div>
      </div>`;

    const pQ = document.createElement("div");
    pQ.id = "qibla_page";
    pQ.className = "page";
    pQ.innerHTML = `
      <div class="card" style="text-align:center;border:1.5px solid #ffd54f;">
        <h3 style="color:#ffd54f;margin-top:0;">🧭 اتجاه القبلة (أوفلاين 100%)</h3>
        <div class="qibla-dial">
          <span style="position:absolute;top:8px;font-size:12px;color:#ffd54f;font-weight:bold;">N شمال</span>
          <div id="qibla-needle" class="qibla-arrow" style="transform: rotate(${qiblaBearing}deg);">🕋</div>
        </div>
        <p style="font-size:16px;margin:8px 0;">زاوية القبلة من موقعك: <b id="q-deg" style="color:#ffd54f;">${qiblaBearing}°</b> (جنوب شرق)</p>
        <small style="color:#b2dfdb;display:block;margin-bottom:10px;">ضع الهاتف أفقياً واتجه بالسهم نحو الكعبة المشرفة</small>
        <button onclick="updateQiblaGPS()" style="width:100%;padding:11px;background:#00897b;color:#fff;border:1px solid #ffd54f;border-radius:10px;font-weight:bold;">📍 تحديث الزاوية بـ GPS</button>
      </div>`;

    const ref = document.querySelector(".page");
    if (ref && ref.parentNode) {
      ref.parentNode.appendChild(pT);
      ref.parentNode.appendChild(pQ);
    }

    window.addEventListener("deviceorientationabsolute", function(e) {
      if (e.alpha !== null) {
        const needle = document.getElementById("qibla-needle");
        if (needle) needle.style.transform = `rotate(${qiblaBearing - (360 - e.alpha)}deg)`;
      }
    }, true);
  }

  window.updateQiblaGPS = function() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(pos => {
      qiblaBearing = calcQiblaAngle(pos.coords.latitude, pos.coords.longitude);
      const degEl = document.getElementById("q-deg"), needle = document.getElementById("qibla-needle");
      if (degEl) degEl.textContent = qiblaBearing + "°";
      if (needle) needle.style.transform = `rotate(${qiblaBearing}deg)`;
    });
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", injectPages);
  else injectPages();
})();

(function(){
  window.speakStoryOffline = function(txt) {
    if (!("speechSynthesis" in window)) { alert("جهازك لا يدعم القراءة الصوتية الأوفلاين"); return; }
    if (window.speechSynthesis.speaking) { window.speechSynthesis.cancel(); return; }
    const u = new SpeechSynthesisUtterance(txt);
    u.lang = "ar-EG";
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  };

  setInterval(() => {
    const pDiv = document.getElementById("prophets") || document.getElementById("stories");
    if (pDiv && pDiv.style.display !== "none") {
      pDiv.querySelectorAll("button").forEach(btn => {
        if ((btn.innerText.includes("استمع") || btn.innerText.includes("صوت")) && !btn.dataset.fixed) {
          btn.dataset.fixed = "1";
          btn.onclick = function(e) {
            e.stopPropagation();
            const card = btn.closest(".card") || pDiv;
            speakStoryOffline(card.innerText.replace(btn.innerText, ""));
          };
        }
      });
    }
    const rDiv = document.getElementById("reciters");
    if (rDiv && rDiv.style.display !== "none" && !navigator.onLine && !document.getElementById("offline-reciter-note")) {
      const note = document.createElement("div");
      note.id = "offline-reciter-note";
      note.className = "card";
      note.style.cssText = "border:1px solid #ffd54f;color:#ffd54f;text-align:center;margin-bottom:10px;";
      note.innerHTML = "📡 التلاوات الصوتية تحتاج إنترنت • يمكنك قراءة المصحف كاملاً أوفلاين من قسم 📖 المصحف";
      rDiv.prepend(note);
    }
  }, 1000);
})();

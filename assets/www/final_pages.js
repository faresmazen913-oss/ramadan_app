(function(){
  const st = document.createElement("style");
  st.textContent = `.page,.card,nav button{transition:none!important;animation:none!important}.qibla-dial{width:185px;height:185px;border-radius:50%;margin:14px auto;border:3px solid #ffd54f;background:radial-gradient(circle,#063832,#021c19);position:relative;display:flex;align-items:center;justify-content:center;box-shadow:0 0 18px rgba(0,0,0,.5)}.qibla-arrow{font-size:48px;transition:transform .25s ease-out;filter:drop-shadow(0 0 8px #ffd54f)}`;
  document.head.appendChild(st);

  let qDeg = 136; // زاوية القبلة لميت غزال / السنطة / طنطا
  function calcQibla(lat, lon) {
    const mLat = 21.4225 * Math.PI / 180, mLon = 39.8262 * Math.PI / 180;
    const pLat = lat * Math.PI / 180, pLon = lon * Math.PI / 180;
    const y = Math.sin(mLon - pLon);
    const x = Math.cos(pLat) * Math.tan(mLat) - Math.sin(pLat) * Math.cos(mLon - pLon);
    return Math.round((Math.atan2(y, x) * 180 / Math.PI + 360) % 360);
  }

  function injectFinal() {
    const ptsBox = document.getElementById("points-content");
    if (ptsBox && !document.getElementById("compete-ayah")) {
      const d = document.createElement("div");
      d.id = "compete-ayah";
      d.style.cssText = "text-align:center;color:#ffd54f;font-size:18px;font-weight:900;margin:8px 0 12px;padding:10px;background:rgba(0,77,64,0.45);border:1.5px solid #ffd54f;border-radius:12px;";
      d.innerHTML = "﴿ وَفِي ذَٰلِكَ فَلْيَتَنَافَسِ الْمُتَنَافِسُونَ ﴾";
      ptsBox.prepend(d);
    }

    const adhanBox = document.getElementById("smart-adhan-box");
    if (adhanBox && adhanBox.parentElement && !document.getElementById("qibla-card-box")) {
      const qb = document.createElement("div");
      qb.id = "qibla-card-box";
      qb.className = "card";
      qb.style.cssText = "margin:10px;border:1.5px solid #ffd54f;text-align:center;";
      qb.innerHTML = `
        <h3 style="margin:0 0 8px;color:#ffd54f;">🧭 اتجاه القبلة (أوفلاين 100%)</h3>
        <div class="qibla-dial">
          <span style="position:absolute;top:8px;font-size:12px;color:#ffd54f;font-weight:bold;">N شمال</span>
          <div id="qibla-needle" class="qibla-arrow" style="transform: rotate(${qDeg}deg);">🕋</div>
        </div>
        <p style="margin:6px 0;">زاوية القبلة: <b id="q-deg" style="color:#ffd54f;">${qDeg}°</b> (جنوب شرق)</p>
        <button onclick="refreshQiblaGPS()" style="width:100%;padding:10px;background:#00897b;color:#fff;border:1px solid #ffd54f;border-radius:10px;font-weight:bold;">📍 تحديث الزاوية بـ GPS</button>`;
      adhanBox.appendChild(qb);
    }
  }

  window.refreshQiblaGPS = function() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(pos => {
      qDeg = calcQibla(pos.coords.latitude, pos.coords.longitude);
      const d = document.getElementById("q-deg"), n = document.getElementById("qibla-needle");
      if (d) d.innerText = qDeg + "°";
      if (n) n.style.transform = `rotate(${qDeg}deg)`;
    });
  };

  window.addEventListener("deviceorientationabsolute", e => {
    if (e.alpha === null) return;
    const n = document.getElementById("qibla-needle");
    if (n) n.style.transform = `rotate(${qDeg - (360 - e.alpha)}deg)`;
  }, true);

  document.addEventListener("click", function(e) {
    const b = e.target.closest("button");
    if (!b) return;
    const t = b.innerText || "";
    if (t.includes("القراء") && typeof loadReciters === "function") setTimeout(loadReciters, 30);
    if (t.includes("المواقيت")) setTimeout(injectFinal, 50);
  }, true);

  setTimeout(injectFinal, 300);
})();

(function(){
  const bg = document.createElement("div");
  bg.innerHTML = "☪";
  bg.style.cssText = "position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);font-size:260px;color:rgba(255,213,79,0.06);pointer-events:none;z-index:0;user-select:none;";
  document.body.appendChild(bg);

  document.addEventListener("click", function(e) {
    const b = e.target.closest("nav button");
    if (!b) return;
    const t = b.innerText || "";
    if (t.includes("المكتبة") && typeof openRichProphets === "function") {
      setTimeout(openRichProphets, 40);
    }
    if (t.includes("الصلاة")) {
      setTimeout(() => {
        const active = Array.from(document.querySelectorAll(".page")).find(p => p.style.display !== "none" && p.id !== "home");
        if (active) {
          const firstBtn = active.querySelector("button, .card, .grid-box");
          if (firstBtn) firstBtn.click();
        }
      }, 150);
    }
  }, true);
})();

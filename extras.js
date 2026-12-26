(function(){
  const style = document.createElement("style");
  style.textContent = `
    #prayers > *:not(#smart-adhan-box) { display: none !important; }
    html, body { max-width: 100vw !important; overflow-x: hidden !important; } nav { overflow-x: hidden; max-width: 100vw; white-space: nowrap; scrollbar-width: none; gap: 4px; padding: 6px 4px !important; }
    nav::-webkit-scrollbar { display: none; }
    nav button { min-width: 62px; flex-shrink: 0; font-size: 11px !important; border-radius: 12px; transition: 0.2s; }
    nav button.active { background: rgba(255, 213, 79, 0.22) !important; color: #ffd54f !important; transform: translateY(-2px); }
    .tasbih-circle { width: 195px; height: 195px; border-radius: 50%; margin: 16px auto; background: radial-gradient(circle at 30% 30%, #00897b, #00332c); border: 4px solid #ffd54f; box-shadow: 0 0 25px rgba(255,213,79,0.35), inset 0 0 20px rgba(0,0,0,0.5); display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer; user-select: none; transition: transform 0.08s; }
    .tasbih-circle:active { transform: scale(0.93); }
    .qibla-dial { width: 210px; height: 210px; border-radius: 50%; margin: 16px auto; border: 3px solid #ffd54f; background: radial-gradient(circle, #063832, #021c19); position: relative; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 20px rgba(0,0,0,0.5); }
    .qibla-arrow { font-size: 54px; transition: transform 0.25s ease-out; filter: drop-shadow(0 0 8px #ffd54f); }
  `;
  document.head.appendChild(style);

  let tasbihSoundOn = true, audioCtx = null;
  function playClickSound() {
    if (!tasbihSoundOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(620, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(180, audioCtx.currentTime + 0.045);
      gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.045);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(); osc.stop(audioCtx.currentTime + 0.05);
    } catch (_) {}
  }

  window.toggleTasbihSound = function() {
    tasbihSoundOn = !tasbihSoundOn;
    const b = document.getElementById("t-snd-btn");
    if (b) b.textContent = tasbihSoundOn ? "🔊 الصوت: يعمل" : "🔇 الصوت: مكتوم";
  };

  const dhikrList = ["سُبْحَانَ اللَّهِ", "الْحَمْدُ لِلَّهِ", "اللَّهُ أَكْبَرُ", "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ", "لَا إِلَهَ إِلَّا اللَّهُ", "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ"];
  let dIdx = 0, count = parseInt(localStorage.getItem("tasbih_count") || "0", 10), total = parseInt(localStorage.getItem("tasbih_total") || "0", 10);

  window.tapTasbih = function() {
    count++; total++;
    localStorage.setItem("tasbih_count", count); localStorage.setItem("tasbih_total", total);
    playClickSound();
    if (navigator.vibrate) navigator.vibrate(35);
    const cEl = document.getElementById("t-count"), totEl = document.getElementById("t-total");
    if (cEl) cEl.textContent = count; if (totEl) totEl.textContent = total;
    if (count % 33 === 0 && typeof changePts === "function") changePts(5);
  };

  window.nextDhikr = function() {
    dIdx = (dIdx + 1) % dhikrList.length; count = 0; localStorage.setItem("tasbih_count", 0);
    const lbl = document.getElementById("t-dhikr"), cEl = document.getElementById("t-count");
    if (lbl) lbl.textContent = dhikrList[dIdx]; if (cEl) cEl.textContent = 0;
  };

  window.resetTasbih = function() {
    count = 0; localStorage.setItem("tasbih_count", 0);
    const cEl = document.getElementById("t-count"); if (cEl) cEl.textContent = 0;
  };
  function calcQiblaAngle(lat, lon) {
    const mLat = 21.4225 * Math.PI / 180, mLon = 39.8262 * Math.PI / 180;
    const pLat = lat * Math.PI / 180, pLon = lon * Math.PI / 180;
    const y = Math.sin(mLon - pLon);
    const x = Math.cos(pLat) * Math.tan(mLat) - Math.sin(pLat) * Math.cos(mLon - pLon);
    return Math.round((Math.atan2(y, x) * 180 / Math.PI + 360) % 360);
  }
  let qiblaBearing = calcQiblaAngle(30.7865, 31.0004);

  const CLEAR_STORIES = [
    { title: "قِصَّةُ سَيِّدِنَا آدَمَ عَلَيْهِ السَّلَامُ", icon: "🌿", text: "خَلَقَ اللَّهُ سَيِّدَنَا آدَمَ عَلَيْهِ السَّلَامُ بِيَدِهِ مِنْ تُرَابِ الْأَرْضِ، وَنَفَخَ فِيهِ مِنْ رُوحِهِ، وَعَلَّمَهُ الْأَسْمَاءَ كُلَّهَا. وَأَمَرَ اللَّهُ الْمَلَائِكَةَ أَنْ يَسْجُدُوا لَهُ تَحِيَّةً وَتَكْرِيماً، فَسَجَدُوا جَمِيعاً إِلَّا إِبْلِيسَ أَبَى وَاسْتَكْبَرَ. ثُمَّ تَابَ آدَمُ إِلَى اللَّهِ وَاسْتَغْفَرَهُ، فَتَابَ اللَّهُ عَلَيْهِ وَأَهْبَطَهُ إِلَى الْأَرْضِ لِإِعْمَارِهَا بِطَاعَةِ اللَّهِ." },
    { title: "قِصَّةُ سَيِّدِنَا نُوحٍ وَالسَّفِينَةِ", icon: "🚢", text: "أَرْسَلَ اللَّهُ سَيِّدَنَا نُوحاً عَلَيْهِ السَّلَامُ إِلَى قَوْمِهِ لِيَدْعُوَهُمْ إِلَى عِبَادَةِ اللَّهِ وَحْدَهُ. وَظَلَّ يَدْعُوهُمْ أَلْفَ سَنَةٍ إِلَّا خَمْسِينَ عَاماً. فَأَمَرَهُ اللَّهُ أَنْ يَصْنَعَ سَفِينَةً عَظِيمَةً، ثُمَّ أَرْسَلَ اللَّهُ الطُّوفَانَ فَأَغْرَقَ الظَّالِمِينَ، وَنَجَّى نُوحاً وَالْمُؤْمِنِينَ بِرَحْمَتِهِ." },
    { title: "قِصَّةُ سَيِّدِنَا إِبْرَاهِيمَ خَلِيلِ الرَّحْمَنِ", icon: "🔥", text: "دَعَا سَيِّدُنَا إِبْرَاهِيمُ عَلَيْهِ السَّلَامُ قَوْمَهُ إِلَى تَرْكِ عِبَادَةِ الْأَصْنَامِ. فَأَوْقَدُوا لَهُ نَاراً عَظِيمَةً وَأَلْقَوْهُ فِيهَا، فَقَالَ اللَّهُ تَعَالَى: يَا نَارُ كُونِي بَرْداً وَسَلَاماً عَلَى إِبْرَاهِيمَ. فَخَرَجَ مِنْهَا سَالِماً، وَبَنَى مَعَ ابْنِهِ إِسْمَاعِيلَ الْكَعْبَةَ الْمُشَرَّفَةَ." },
    { title: "قِصَّةُ سَيِّدِنَا يُوسُفَ الصِّدِّيقِ", icon: "👑", text: "رَأَى سَيِّدُنَا يُوسُفُ عَلَيْهِ السَّلَامُ فِي مَنَامِهِ أَحَدَ عَشَرَ كَوْكَباً وَالشَّمْسَ وَالْقَمَرَ لَهُ سَاجِدِينَ. فَحَسَدَهُ إِخْوَتُهُ وَأَلْقَوْهُ فِي الْبِئْرِ، فَصَبَرَ عَلَى الْبَلَاءِ وَالسِّجْنِ، حَتَّى أَظْهَرَ اللَّهُ بَرَاءَتَهُ وَجَعَلَهُ عَزِيزاً عَلَى خَزَائِنِ مِصْرَ، وَجَمَعَ شَمْلَهُ بِأَبَوَيْهِ وَإِخْوَتِهِ." },
    { title: "قِصَّةُ سَيِّدِنَا مُوسَى وَفِرْعَوْنَ", icon: "🌊", text: "أَرْسَلَ اللَّهُ سَيِّدَنَا مُوسَى عَلَيْهِ السَّلَامُ إِلَى فِرْعَوْنَ لِيُنْقِذَ بَنِي إِسْرَائِيلَ مِنْ ظُلْمِهِ. وَلَمَّا خَرَجَ مُوسَى بِالْمُؤْمِنِينَ ضَرَبَ الْبَحْرَ بِعَصَاهُ فَانْفَلَقَ طَرِيقاً يَابِساً، فَعَبَرَ الْمُؤْمِنُونَ وَأَغْرَقَ اللَّهُ فِرْعَوْنَ وَجُنُودَهُ." },
    { title: "قِصَّةُ سَيِّدِنَا يُونُسَ فِي بَطْنِ الْحُوتِ", icon: "🐋", text: "الْتَقَمَ الْحُوتُ سَيِّدَنَا يُونُسَ عَلَيْهِ السَّلَامُ فِي ظُلُمَاتِ الْبَحْرِ، فَنَادَى رَبَّهُ: لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ. فَاسْتَجَابَ اللَّهُ دُعَاءَهُ وَأَنْجَاهُ سَالِماً." },
    { title: "قِصَّةُ صَبْرِ سَيِّدِنَا أَيُّوبَ عَلَيْهِ السَّلَامُ", icon: "🤲", text: "ابْتَلَى اللَّهُ سَيِّدَنَا أَيُّوبَ بِفَقْدِ مَالِهِ وَوَلَدِهِ وَمَرَضٍ طَوِيلٍ، فَصَبَرَ وَنَادَى رَبَّهُ: أَنِّي مَسَّنِيَ الضُّرُّ وَأَنْتَ أَرْحَمُ الرَّاحِمِينَ. فَشَفَاهُ اللَّهُ وَرَدَّ إِلَيْهِ أَهْلَهُ وَمَالَهُ أَضْعَافاً." }
  ];

  let activeStoryIdx = -1;
  window.playClearStory = function(idx) {
    if (!("speechSynthesis" in window)) { alert("الهاتف لا يدعم النطق الصوتي"); return; }
    window.speechSynthesis.cancel();
    if (activeStoryIdx === idx) { activeStoryIdx = -1; renderStoriesCards(); return; }
    activeStoryIdx = idx; renderStoriesCards();
    const st = CLEAR_STORIES[idx];
    const u = new SpeechSynthesisUtterance(st.title + " ... " + st.text);
    u.lang = "ar-SA"; u.rate = 0.85;
    u.onend = () => { activeStoryIdx = -1; renderStoriesCards(); };
    window.speechSynthesis.speak(u);
  };

  window.renderStoriesCards = function() {
    const box = document.getElementById("audio-stories-list");
    if (!box) return;
    box.innerHTML = CLEAR_STORIES.map((s, i) => `
      <div class="card" style="border:1.5px solid #ffd54f;margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <h4 style="margin:0;color:#ffd54f;font-size:17px;">${s.icon} ${s.title}</h4>
          <button onclick="playClearStory(${i})" style="padding:8px 14px;background:${activeStoryIdx===i?'#c62828':'#ffd54f'};color:${activeStoryIdx===i?'#fff':'#000'};border:none;border-radius:10px;font-weight:900;font-size:14px;">${activeStoryIdx===i ? '⏹️ إيقاف' : '🔊 استمع'}</button>
        </div>
        <p style="font-size:18px;line-height:1.9;margin:0;text-align:justify;">${s.text}</p>
      </div>`).join("");
  };

  function injectPages() {
    const nav = document.querySelector("nav");
    if (!nav || document.getElementById("nav-tasbih")) return;
    const addNav = (id, ico, lbl, page) => {
      const b = document.createElement("button");
      b.id = id; b.innerHTML = `<span>${ico}</span>${lbl}`;
      b.onclick = function() { go(page, this); if(page==="astories_page") renderStoriesCards(); };
      nav.appendChild(b);
    };
    
    addNav("nav-qibla", "🧭", "القبلة", "qibla_page");
    addNav("nav-astories", "🎙️", "قصص صوتية", "astories_page");

    const ref = document.querySelector(".page");
    if (!ref || !ref.parentNode) return;
    const mkPage = (id, html) => { const d = document.createElement("div"); d.id = id; d.className = "page"; d.innerHTML = html; ref.parentNode.appendChild(d); };

    mkPage("tasbih_page", `<div class="card" style="text-align:center;border:1.5px solid #ffd54f;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><h3 style="color:#ffd54f;margin:0;">📿 السبحة الملكية</h3><button id="t-snd-btn" onclick="toggleTasbihSound()" style="background:rgba(255,213,79,0.2);color:#ffd54f;border:1px solid #ffd54f;padding:4px 10px;border-radius:8px;font-size:12px;">🔊 الصوت: يعمل</button></div><div id="t-dhikr" style="font-size:21px;font-weight:900;color:#fff;background:rgba(0,137,123,0.25);padding:10px;border-radius:12px;">${dhikrList[0]}</div><div class="tasbih-circle" onclick="tapTasbih()"><span id="t-count" style="font-size:48px;font-weight:900;color:#ffd54f;">${count}</span><small style="color:#b2dfdb;">اضغط للتسبيح</small></div><p style="color:#ffd54f;font-size:14px;">إجمالي تسبيحاتك: <b id="t-total">${total}</b></p><div style="display:flex;gap:8px;"><button onclick="nextDhikr()" style="flex:1;padding:10px;background:#ffd54f;color:#000;border:none;border-radius:10px;font-weight:bold;">🔄 تغيير الذكر</button><button onclick="resetTasbih()" style="padding:10px 16px;background:#c62828;color:#fff;border:none;border-radius:10px;font-weight:bold;">تصفير</button></div></div>`);
    mkPage("qibla_page", `<div class="card" style="text-align:center;border:1.5px solid #ffd54f;"><h3 style="color:#ffd54f;margin-top:0;">🧭 اتجاه القبلة (أوفلاين)</h3><div class="qibla-dial"><span style="position:absolute;top:8px;font-size:12px;color:#ffd54f;font-weight:bold;">N شمال</span><div id="qibla-needle" class="qibla-arrow" style="transform: rotate(${qiblaBearing}deg);">🕋</div></div><p>زاوية القبلة: <b id="q-deg" style="color:#ffd54f;">${qiblaBearing}°</b></p><button onclick="updateQiblaGPS()" style="width:100%;padding:11px;background:#00897b;color:#fff;border:1px solid #ffd54f;border-radius:10px;font-weight:bold;">📍 تحديث الزاوية بـ GPS</button></div>`);
    mkPage("astories_page", `<h3 style="text-align:center;color:#ffd54f;margin-top:4px;">🎙️ قصص الأنبياء بالصوت الواضح</h3><div id="audio-stories-list"></div>`);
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
  function cleanHome() {
    const home = document.getElementById("home");
    if (!home) return;
    let passedShare = false;
    Array.from(home.children).forEach(el => {
      const txt = el.innerText || "";
      if (txt.includes("الصلاة القادمة")) {
        el.style.display = "none";
      }
      if (passedShare) {
        el.style.display = "none";
      }
      if (txt.includes("واتساب") || txt.includes("سباق الحسنات")) {
        passedShare = true;
      }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", cleanHome);
  else cleanHome();
  setTimeout(cleanHome, 500);
})();

(function(){
  function fixHomeLayout() {
    const home = document.getElementById("home");
    if (!home) return;
    Array.from(home.children).forEach(el => {
      const txt = el.innerText || "";
      if (txt.includes("الصلاة القادمة")) {
        el.style.display = "none";
      }
      if (txt.includes("خاتمة القرآن") && txt.includes("أخطاء الصلاة")) {
        el.style.display = "none";
      }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fixHomeLayout);
  else fixHomeLayout();
  setInterval(fixHomeLayout, 400);
})();

(function(){
  const s = document.createElement("style");
  s.textContent = ``;
  document.head.appendChild(s);
})();

(function(){
  function hideOnly4Cards() {
    const home = document.getElementById("home");
    if (!home) return;
    home.querySelectorAll(".grid-box").forEach(box => {
      const txt = box.innerText || "";
      if (txt.includes("30 سنة") || txt.includes("المصحف الشريف") || txt.includes("تلاوات القراء") || txt.includes("تعليم الصلاة")) {
        box.style.display = "none";
      }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", hideOnly4Cards);
  else hideOnly4Cards();
  setInterval(hideOnly4Cards, 300);
})();

(function(){
  const targets = ["30 سنة مهجورة", "المصحف الشريف", "تلاوات القراء", "تعليم الصلاة"];
  function nuke4() {
    const home = document.getElementById("home");
    if (!home) return;
    home.querySelectorAll("div, button, a").forEach(el => {
      if (el.id === "home" || el.children.length > 4) return;
      const t = (el.innerText || "").trim();
      if (t.length < 60 && targets.some(w => t.includes(w))) {
        el.style.setProperty("display", "none", "important");
      }
    });
  }
  nuke4();
  setInterval(nuke4, 250);
})();

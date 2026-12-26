window.PRAYER_MISTAKES = [
  {
    title: "١. النَّظَرُ إِلَى السَّمَاءِ أَوِ الِالْتِفَاتُ فِي الصَّلَاةِ",
    wrongDesc: "رَفْعُ الْبَصَرِ لِلسَّمَاءِ أَوِ الِالْتِفَاتُ يَمِيناً وَيَسَاراً أَثْنَاءَ الْقِيَامِ.",
    rightDesc: "إِبْقَاءُ النَّظَرِ خَاشِعاً إِلَى مَوْضِعِ السُّجُودِ طِيلَةَ الْقِيَامِ.",
    animType: "gaze"
  },
  {
    title: "٢. عَدَمُ الطُّمَأْنِينَةِ وَالنَّقْرُ السَّرِيعُ فِي الصَّلَاةِ",
    wrongDesc: "الْإِسْرَاعُ الشَّدِيدُ فِي الرُّكُوعِ وَالسُّجُودِ كَنَقْرِ الدِّيكِ دُونَ سُكُونٍ.",
    rightDesc: "الِاسْتِقْرَارُ وَالسُّكُونُ فِي كُلِّ رُكْنٍ حَتَّى يَرْجِعَ كُلُّ عَظْمٍ إِلَى مَوْضِعِهِ.",
    animType: "speed"
  },
  {
    title: "٣. تَقْوِيسُ الظَّهْرِ أَوْ خَفْضُ الرَّأْسِ فِي الرُّكُوعِ",
    wrongDesc: "تَحْدِيبُ الظَّهْرِ أَوْ رَفْعُ الرَّأْسِ أَعْلَى مِنَ الظَّهْرِ أَوْ خَفْضُهُ كَثِيراً.",
    rightDesc: "مَدُّ الظَّهْرِ مُسْتَوِياً تَمَاماً كَاللَّوْحِ وَالْقَبْضُ عَلَى الرُّكْبَتَيْنِ بِالْيَدَيْنِ.",
    animType: "ruku"
  },
  {
    title: "٤. رَفْعُ الْقَدَمَيْنِ أَوِ الْأَنْفِ عَنِ الْأَرْضِ فِي السُّجُودِ",
    wrongDesc: "السُّجُودُ عَلَى الْجَبْهَةِ فَقَطْ دُونَ الْأَنْفِ، أَوْ رَفْعُ أَطْرَافِ الْقَدَمَيْنِ عَنِ الْأَرْضِ.",
    rightDesc: "السُّجُودُ عَلَى الْأَعْضَاءِ السَّبْعَةِ: الْجَبْهَةِ مَعَ الْأَنْفِ، الْكَفَّيْنِ، الرُّكْبَتَيْنِ، وَأَطْرَافِ الْقَدَمَيْنِ.",
    animType: "sujood_feet"
  },
  {
    title: "٥. افْتِرَاشُ الذِّرَاعَيْنِ عَلَى الْأَرْضِ فِي السُّجُودِ",
    wrongDesc: "إِلْصَاقُ الْمِرْفَقَيْنِ وَالذِّرَاعَيْنِ بِالْأَرْضِ كَافْتِرَاشِ السَّبُعِ.",
    rightDesc: "رَفْعُ الْمِرْفَقَيْنِ عَنِ الْأَرْضِ وَمُجَافَاةُ الْعَضُدَيْنِ عَنِ الْجَنْبَيْنِ.",
    animType: "sujood_arms"
  },
  {
    title: "٦. مُسَابَقَةُ الْإِمَامِ فِي الرُّكُوعِ وَالسُّجُودِ",
    wrongDesc: "الرُّكُوعُ أَوِ السُّجُودُ قَبْلَ الْإِمَامِ أَوْ مَعَهُ فِي نَفْسِ اللَّحْظَةِ.",
    rightDesc: "مُتَابَعَةُ الْإِمَامِ بِالتَّحَرُّكِ بَعْدَ انْتِهَاءِ تَكْبِيرِهِ وَوُصُولِهِ لِلرُّكْنِ.",
    animType: "imam"
  },
  {
    title: "٧. عَدَمُ تَسْوِيَةِ الصُّفُوفِ وَتَرْكُ الْفُرَجَاتِ",
    wrongDesc: "التَّقَدُّمُ أَوِ التَّأَخُّرُ عَنِ الصَّفِّ وَتَرْكُ فَرَاغَاتٍ بَيْنَ الْمُصَلِّينَ.",
    rightDesc: "مُحَاذَاةُ الْمَنَاكِبِ وَالْأَكْعُبِ وَتَرَاصُّ الصُّفُوفِ بِاسْتِقَامَةٍ.",
    animType: "rows"
  }
];

(function(){
  const st = document.createElement("style");
  st.textContent = `
    @keyframes wrongSpeed { 0%,100%{transform:rotate(0deg)} 20%{transform:rotate(85deg)} 40%{transform:rotate(0deg)} }
    @keyframes rightCalm { 0%,30%{transform:rotate(0deg)} 50%,85%{transform:rotate(90deg)} 100%{transform:rotate(0deg)} }
    @keyframes wrongGaze { 0%,100%{transform:rotate(-25deg)} 50%{transform:rotate(25deg)} }
    @keyframes wrongFoot { 0%,100%{transform:translateY(-14px)} 50%{transform:translateY(-22px)} }
    .split-modal { position:fixed; inset:0; background:rgba(0,0,0,0.92); z-index:999999; display:flex; flex-direction:column; justify-content:center; padding:14px; }
    .split-grid { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin:10px 0; }
    .split-box { border-radius:14px; padding:10px; text-align:center; background:#032420; }
    .split-wrong { border:2px solid #ef5350; }
    .split-right { border:2px solid #66bb6a; }
  `;
  document.head.appendChild(st);

  function getSvgPair(type) {
    if (type === "ruku") {
      return {
        w: `<svg viewBox="0 0 120 120" width="115" height="115"><line x1="10" y1="105" x2="110" y2="105" stroke="#555" stroke-width="3"/><circle cx="32" cy="52" r="9" fill="#ef5350"/><path d="M78,105 L78,68 Q55,42 38,54" fill="none" stroke="#ef5350" stroke-width="6" stroke-linecap="round"/><line x1="65" y1="56" x2="76" y2="85" stroke="#ef5350" stroke-width="4"/></svg>`,
        r: `<svg viewBox="0 0 120 120" width="115" height="115"><line x1="10" y1="105" x2="110" y2="105" stroke="#555" stroke-width="3"/><circle cx="28" cy="64" r="9" fill="#66bb6a"/><path d="M78,105 L78,64 L38,64" fill="none" stroke="#66bb6a" stroke-width="6" stroke-linecap="round"/><line x1="58" y1="64" x2="76" y2="84" stroke="#66bb6a" stroke-width="4"/></svg>`
      };
    }
    if (type === "sujood_feet" || type === "sujood_arms") {
      return {
        w: `<svg viewBox="0 0 120 120" width="115" height="115"><line x1="10" y1="105" x2="110" y2="105" stroke="#555" stroke-width="3"/><circle cx="28" cy="95" r="8" fill="#ef5350"/><path d="M35,96 Q60,72 82,98 L104,82" fill="none" stroke="#ef5350" stroke-width="6" stroke-linecap="round" style="animation:wrongFoot 1.4s infinite"/></svg>`,
        r: `<svg viewBox="0 0 120 120" width="115" height="115"><line x1="10" y1="105" x2="110" y2="105" stroke="#555" stroke-width="3"/><circle cx="26" cy="97" r="8" fill="#66bb6a"/><path d="M33,98 Q58,68 82,102 L102,102 L102,90" fill="none" stroke="#66bb6a" stroke-width="6" stroke-linecap="round"/><polyline points="42,95 48,84 56,102" fill="none" stroke="#66bb6a" stroke-width="4"/></svg>`
      };
    }
    if (type === "speed" || type === "imam") {
      return {
        w: `<svg viewBox="0 0 120 120" width="115" height="115"><line x1="10" y1="105" x2="110" y2="105" stroke="#555" stroke-width="3"/><g style="transform-origin:65px 105px;animation:wrongSpeed 1.1s infinite"><circle cx="65" cy="30" r="9" fill="#ef5350"/><line x1="65" y1="40" x2="65" y2="105" stroke="#ef5350" stroke-width="6" stroke-linecap="round"/></g></svg>`,
        r: `<svg viewBox="0 0 120 120" width="115" height="115"><line x1="10" y1="105" x2="110" y2="105" stroke="#555" stroke-width="3"/><g style="transform-origin:65px 105px;animation:rightCalm 3.5s infinite"><circle cx="65" cy="30" r="9" fill="#66bb6a"/><line x1="65" y1="40" x2="65" y2="105" stroke="#66bb6a" stroke-width="6" stroke-linecap="round"/></g></svg>`
      };
    }
    return {
      w: `<svg viewBox="0 0 120 120" width="115" height="115"><line x1="10" y1="105" x2="110" y2="105" stroke="#555" stroke-width="3"/><circle cx="60" cy="30" r="10" fill="#ef5350" style="transform-origin:60px 30px;animation:wrongGaze 1.5s infinite"/><line x1="60" y1="42" x2="60" y2="105" stroke="#ef5350" stroke-width="6"/><path d="M52,25 L35,12" stroke="#ef5350" stroke-width="2" stroke-dasharray="3"/></svg>`,
      r: `<svg viewBox="0 0 120 120" width="115" height="115"><line x1="10" y1="105" x2="110" y2="105" stroke="#555" stroke-width="3"/><circle cx="60" cy="30" r="10" fill="#66bb6a"/><line x1="60" y1="42" x2="60" y2="105" stroke="#66bb6a" stroke-width="6"/><path d="M54,34 L34,102" stroke="#66bb6a" stroke-width="2" stroke-dasharray="3"/></svg>`
    };
  }

  window.openSplitVideo = function(idx) {
    const item = window.PRAYER_MISTAKES[idx];
    if (!item) return;
    const svgs = getSvgPair(item.animType);
    const old = document.getElementById("split-video-modal");
    if (old) old.remove();
    const m = document.createElement("div");
    m.id = "split-video-modal";
    m.className = "split-modal";
    m.innerHTML = `
      <div class="card" style="border:2px solid #ffd54f;max-width:460px;margin:auto;width:100%;">
        <h3 style="color:#ffd54f;text-align:center;margin:0 0 8px;font-size:17px;">🎬 ${item.title}</h3>
        <div class="split-grid">
          <div class="split-box split-wrong">
            <b style="color:#ef5350;display:block;margin-bottom:6px;">❌ الْخَطَأُ</b>
            ${svgs.w}
            <p style="font-size:13px;line-height:1.6;margin:6px 0 0;color:#ffcdd2;">${item.wrongDesc}</p>
          </div>
          <div class="split-box split-right">
            <b style="color:#66bb6a;display:block;margin-bottom:6px;">✅ التَّصْحِيحُ</b>
            ${svgs.r}
            <p style="font-size:13px;line-height:1.6;margin:6px 0 0;color:#c8e6c9;">${item.rightDesc}</p>
          </div>
        </div>
        <button onclick="document.getElementById('split-video-modal').remove()" style="width:100%;padding:11px;background:#ffd54f;color:#000;border:none;border-radius:10px;font-weight:900;font-size:15px;margin-top:6px;">إِغْلَاقُ الْفِيدْيُو ✕</button>
      </div>`;
    document.body.appendChild(m);
  };

  window.renderPrayerMistakesWithVideo = function() {
    const active = Array.from(document.querySelectorAll(".page")).find(p => p.style.display !== "none" && p.id !== "home");
    if (!active) return;
    let box = document.getElementById("mistakes-video-list");
    if (!box) {
      box = document.createElement("div");
      box.id = "mistakes-video-list";
      box.style.marginTop = "12px";
      active.appendChild(box);
    }
    Array.from(active.children).forEach((ch, idx) => {
      if (idx > 0 && ch.id !== "mistakes-video-list") ch.style.display = "none";
    });
    box.style.display = "block";
    box.innerHTML = window.PRAYER_MISTAKES.map((m, i) => `
      <div class="card" style="border:1.5px solid #ffd54f;margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
          <b style="color:#ffd54f;font-size:16px;">${m.title}</b>
          <button onclick="openSplitVideo(${i})" style="flex-shrink:0;padding:6px 12px;background:#ffd54f;color:#000;border:none;border-radius:9px;font-weight:900;font-size:13px;cursor:pointer;">🎬 فيديو</button>
        </div>
        <p style="font-size:14px;color:#ef9a9a;margin:4px 0;">❌ ${m.wrongDesc}</p>
        <p style="font-size:14px;color:#a5d6a7;margin:4px 0;">✅ ${m.rightDesc}</p>
      </div>`).join("");
  };

  document.addEventListener("click", function(e) {
    const b = e.target.closest("button");
    if (!b) return;
    const t = b.innerText || "";
    if (t.includes("أخطاء الصلاة")) {
      setTimeout(renderPrayerMistakesWithVideo, 280);
    } else if (t.includes("صفة الصلاة") || t.includes("طريقة الوضوء")) {
      const box = document.getElementById("mistakes-video-list");
      if (box) box.style.display = "none";
      const active = Array.from(document.querySelectorAll(".page")).find(p => p.style.display !== "none" && p.id !== "home");
      if (active) Array.from(active.children).forEach((ch, idx) => { if (idx > 0 && ch.id !== "mistakes-video-list") ch.style.display = "block"; });
    }
  }, true);
})();

document.addEventListener("click", function(e) {
  const b = e.target.closest("nav button");
  if (b && (b.innerText || "").includes("الصلاة")) {
    setTimeout(renderPrayerMistakesWithVideo, 250);
  }
}, true);

setInterval(function() {
  document.querySelectorAll(".card").forEach(function(card, idx) {
    if (card.dataset.vidAdded) return;
    const t = card.innerText || "";
    if (t.includes("الطمأنينة") || t.includes("مسابقة الإمام") || t.includes("الركوع") || t.includes("السجود") || t.includes("الصفوف") || t.includes("الالتفات")) {
      card.dataset.vidAdded = "1";
      let anim = "speed";
      if (t.includes("الركوع")) anim = "ruku";
      else if (t.includes("السجود")) anim = "sujood_feet";
      else if (t.includes("الالتفات") || t.includes("البصر")) anim = "gaze";
      const btn = document.createElement("button");
      btn.innerHTML = "🎬 فيديو (الخطأ والتصحيح)";
      btn.style.cssText = "margin-top:8px;width:100%;padding:8px;background:#ffd54f;color:#000;border:none;border-radius:9px;font-weight:900;font-size:14px;cursor:pointer;";
      btn.onclick = function(e) {
        e.stopPropagation();
        const found = window.PRAYER_MISTAKES.findIndex(m => m.animType === anim);
        openSplitVideo(found !== -1 ? found : 0);
      };
      card.appendChild(btn);
    }
  });
}, 500);

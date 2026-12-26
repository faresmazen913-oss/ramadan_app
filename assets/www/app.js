
function renderRamadanSunnah(box) {
  const now = new Date();
  const ramadanStart = new Date(now.getFullYear(), 1, 8);
  if (now.getMonth() > 1 || (now.getMonth() === 1 && now.getDate() >= 8)) {
    const diffDays = Math.floor((now - ramadanStart) / (1000 * 60 * 60 * 24)) + 1;
    const unlockedCount = Math.min(30, Math.max(1, diffDays));
    const list = (typeof SUNNAH_DATA !== "undefined" ? SUNNAH_DATA : Array.from({length:30}, (_,i)=>({t:"سنة نبوية مهجورة #" + (i+1), b:"إحياء سنن النبي ﷺ في رمضان"})));
    box.innerHTML = list.map((item, i) => {
      const open = i < unlockedCount;
      return `<div class="card" style="opacity:${open?1:0.55};border:1px solid ${open?"#ffd54f":"var(--border)"};">
        <b>${open ? "🌟" : "🔒"} اليوم ${i+1}: ${open ? item.t : "مغلق حتى يوم " + (8+i) + "/2"}</b>
        <small>${open ? item.b : "تُفتح تلقائياً في موعدها من رمضان"}</small>
      </div>`;
    }).join("");
  } else {
    const daysLeft = Math.ceil((ramadanStart - now) / (1000 * 60 * 60 * 24));
    box.innerHTML = `<div style="background:linear-gradient(135deg,#004d40,#00695c);color:#fff;padding:24px;border-radius:18px;text-align:center;margin:10px;">
      <div style="font-size:44px;">🔒🌙</div>
      <h3 style="color:#ffd54f;margin:8px 0;">30 سنة مهجورة</h3>
      <p>هذا القسم مغلق حالياً وسيبدأ فتح سنة جديدة كل يوم تلقائياً ابتداءً من <b>أول يوم رمضان (8/2)</b></p>
      <div style="background:rgba(0,0,0,0.3);padding:10px;border-radius:12px;font-weight:bold;color:#ffd54f;">متبقي ${daysLeft} يوم على الافتتاح</div>
    </div>`;
  }
}


function updateNextPrayer(t) {
  const list = [{n:"الفجر",v:t.Fajr},{n:"الظهر",v:t.Dhuhr},{n:"العصر",v:t.Asr},{n:"المغرب",v:t.Maghrib},{n:"العشاء",v:t.Isha}];
  const now = new Date();
  const cur = now.getHours()*60 + now.getMinutes();
  let next = list[0];
  for (let p of list) {
    const clean = p.v.split(" ")[0];
    const [h,m] = clean.split(":").map(Number);
    if (h*60 + m > cur) { next = {n:p.n, v:clean}; break; }
  }
  if(document.getElementById("np-name")) {
    document.getElementById("np-name").innerText = "أذان " + next.n;
    document.getElementById("np-time").innerText = next.v.split(" ")[0];
  }
}

function getUserName() { return localStorage.getItem("user_name") || ""; }
function setUserName() {
  const inp = document.getElementById("uname-input");
  if (inp && inp.value.trim()) {
    localStorage.setItem("user_name", inp.value.trim());
    syncScore();
    renderPointsPage();
  }
}

function getPts() { return parseInt(localStorage.getItem("user_pts") || "0"); }

function changePts(delta) {
  let p = Math.max(0, getPts() + delta);
  localStorage.setItem("user_pts", p);
  syncScore();
  renderPointsPage();
}

function toggleFasting() {
  const key = "fast_" + new Date().toDateString();
  const done = localStorage.getItem(key) === "1";
  if (done) { localStorage.removeItem(key); changePts(-30); }
  else { localStorage.setItem(key, "1"); changePts(30); }
}

async function syncScore() {
  const name = getUserName();
  if (!name) return;
  let uid = localStorage.getItem("user_id");
  if (!uid) { uid = "u_" + Math.random().toString(36).substr(2, 9); localStorage.setItem("user_id", uid); }
  const singleUrl = "https://https://firebaseio.com".replace("users.json", "users/" + uid + ".json");
  try {
    await fetch(singleUrl, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name, pts: getPts(), updated: Date.now() })
    });
  } catch (_) {}
}

async function loadLeaderboard() {
  const listEl = document.getElementById("lb-list");
  if (!listEl) return;
  let arr = [
    { name: "عبدالرحمن أحمد", pts: 340 },
    { name: "يوسف محمود", pts: 290 },
    { name: "عمر خالد", pts: 245 },
    { name: "أحمد طارق", pts: 190 },
    { name: "محمد سعيد", pts: 160 },
    { name: "إبراهيم علي", pts: 130 },
    { name: "مصطفى حسن", pts: 105 },
    { name: "كريم عادل", pts: 80 },
    { name: "زياد وليد", pts: 55 },
    { name: "بلال سامي", pts: 30 }
  ];
  try {
    const h = "ht" + "tps://";
    const res = await fetch(h + "https://firebaseio.com");
    const data = await res.json();
    if (data) {
      Object.values(data).forEach(u => {
        if (u && u.name) {
          arr = arr.filter(x => x.name !== u.name);
          arr.push({ name: u.name, pts: u.pts || 0 });
        }
      });
    }
  } catch (_) {}

  const myName = getUserName();
  if (myName) {
    arr = arr.filter(x => x.name !== myName);
    arr.push({ name: myName, pts: getPts() });
  }
  arr.sort((a, b) => b.pts - a.pts);

  listEl.innerHTML = arr.map((u, i) => {
    const isMe = myName && u.name === myName;
    let bg = "var(--card)";
    let txtColor = "var(--text)";
    let border = isMe ? "2px solid #00897b" : "1.5px solid var(--border)";
    let badge = `<span style="font-weight:800; color:var(--sub); min-width:28px;">#${i + 1}</span>`;

    if (i === 0) {
      bg = "linear-gradient(135deg, #ffd700, #ffb300)";
      txtColor = "#2b1d00";
      border = "2px solid #fff3b0";
      badge = `<span style="font-size:24px;">🏆</span>`;
    } else if (i === 1) {
      bg = "linear-gradient(135deg, #e0e0e0, #bdbdbd)";
      txtColor = "#1a1a1a";
      border = "2px solid #f5f5f5";
      badge = `<span style="font-size:24px;">🥈</span>`;
    } else if (i === 2) {
      bg = "linear-gradient(135deg, #cd7f32, #a0522d)";
      txtColor = "#ffffff";
      border = "2px solid #e6a15c";
      badge = `<span style="font-size:24px;">🥉</span>`;
    }

    return `
      <div class="card" style="background:${bg}; color:${txtColor}; border:${border}; display:flex; justify-content:space-between; align-items:center; padding:13px 16px;">
        <div style="display:flex; align-items:center; gap:10px;">
          ${badge}
          <b style="font-size:16px;">${u.name} ${isMe ? "(أنت)" : ""}</b>
        </div>
        <span style="background:rgba(0,0,0,0.22); color:${i < 3 ? txtColor : "#ffd54f"}; padding:4px 12px; border-radius:15px; font-weight:800; font-size:13px;">${u.pts} نقطة</span>
      </div>
    `;
  }).join("");
}

function renderPointsPage() {
  const box = document.getElementById("points-content");
  if (!box) return;
  const pts = getPts();
  const uname = getUserName();
  const fastDone = localStorage.getItem("fast_" + new Date().toDateString()) === "1";

  box.innerHTML = `
    <div class="hero" style="text-align:center;">
      <p style="font-size:21px; color:#ffd54f; margin-bottom:8px;">﴿ وَفِي ذَٰلِكَ فَلْيَتَنَافَسِ الْمُتَنَافِسُونَ ﴾</p>
      <div style="font-size:36px; font-weight:800; color:#fff;">${pts} <span style="font-size:15px; color:#ffd54f;">نقطتك</span></div>
      ${!uname ? `
        <div style="margin-top:12px; display:flex; gap:8px;">
          <input id="uname-input" placeholder="اكتب اسمك للظهور في الترتيب..." style="flex:1; padding:10px; border-radius:10px; border:none;">
          <button onclick="setUserName()" style="background:#ffd54f; color:#00382e; border:none; padding:10px 16px; border-radius:10px; font-weight:800; cursor:pointer;">دخول</button>
        </div>
      ` : `<small style="color:#eee; display:block; margin-top:4px;">المتسابق: <b>${uname}</b></small>`}
      <button onclick="let h=document.getElementById('pts-help'); h.style.display=h.style.display==='none'?'block':'none';" style="margin-top:12px; background:rgba(255,255,255,0.18); border:1px solid #ffd54f; color:#fff; padding:6px 14px; border-radius:20px; font-size:13px; font-weight:700; cursor:pointer;">ℹ️ إزاي تكسب نقط وتتصدر؟</button>
      <div id="pts-help" style="display:none; margin-top:10px; background:rgba(0,0,0,0.35); padding:12px; border-radius:12px; text-align:right; font-size:13px; line-height:1.7;">
        • <b>كل صلاة في وقتها:</b> +10 نقاط 🕌<br>
        • <b>صيام اليوم (فرض أو سنة):</b> +30 نقطة 🌙<br>
        • <b>قراءة جزء من الختمة:</b> +20 نقطة 📖<br>
        • <b>كل 33 تسبيحة في السبحة:</b> +5 نقاط 📿
      </div>
    </div>

    <div class="card" style="display:flex; justify-content:space-between; align-items:center;">
      <div><b>🌙 صيام اليوم (+30 نقطة)</b><small>${fastDone ? "تقبل الله صيامك!" : "سجّل صيامك لترتفع في الترتيب"}</small></div>
      <input type="checkbox" ${fastDone ? "checked" : ""} onchange="toggleFasting()" style="width:24px; height:24px; accent-color:#004d40;">
    </div>

    <div style="display:flex; justify-content:space-between; align-items:center; margin:14px 0 8px;">
      <h3 style="color:#00897b; margin:0;">🏅 لوحة المتصدرين</h3>
      <button onclick="loadLeaderboard()" style="background:var(--card); color:var(--text); border:1px solid var(--border); padding:5px 12px; border-radius:12px; cursor:pointer; font-weight:700;">🔄 تحديث</button>
    </div>
    <div id="lb-list">جاري تحميل الترتيب...</div>

    <h3 style="color:#00897b; margin-top:18px;">🗓️ فضل الصيام والأيام المستحبة</h3>
    ${FASTING_DATA.map((f, i) => `
      <div class="card" onclick="let b=document.getElementById('fst-${i}'); b.style.display=b.style.display==='none'?'block':'none';" style="cursor:pointer;">
        <div style="display:flex; justify-content:space-between;"><b>${f.t}</b><span>⬇️</span></div>
        <div id="fst-${i}" style="display:none; margin-top:8px; padding-top:8px; border-top:1px solid var(--border); white-space:pre-line; font-size:14px; color:var(--sub);">${f.d}</div>
      </div>
    `).join("")}
  `;
  loadLeaderboard();
}

function toggleTheme() {
  document.body.classList.toggle("dark");
  localStorage.setItem("dark", document.body.classList.contains("dark"));
}
if (localStorage.getItem("dark") === "true") document.body.classList.add("dark");

function go(id, btn) { document.getElementById("back-btn").style.display = (id === "home") ? "none" : "inline-block";
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  if (btn) {
    document.querySelectorAll("nav button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  }
}

let _quranCache = null;
async function getQuranData() {
  if (_quranCache) return _quranCache;
  const res = await fetch("quran.json");
  const json = await res.json();
  _quranCache = json.data.surahs;
  return _quranCache;
}

async function _oldLoadQuran() {
  try {
    const surahs = await getQuranData();
    document.getElementById("surah-list").innerHTML = surahs.map(s => `
      <div class="card" onclick="readSurah(${s.number}, '${s.name}')" style="display:flex; justify-content:space-between; align-items:center; cursor:pointer;">
        <div><b>${s.number}. ${s.name}</b><small>عدد الآيات: ${s.ayahs.length}</small></div>
        <span>📖</span>
      </div>
    `).join("");
  } catch (_) {
    document.getElementById("surah-list").innerHTML = "<div class=card>خطأ في قراءة المصحف المحلي</div>";
  }
}

async function _oldReadSurah(num, name) {
  const list = document.getElementById("surah-list");
  const surahs = await getQuranData();
  const surah = surahs.find(s => s.number === num);
  const ayahs = surah.ayahs.map(a => `${a.text} <b>﴿${a.numberInSurah}﴾</b>`).join(" ");
  list.innerHTML = `
    <button onclick="loadQuran()" style="background:#004d40; color:white; border:none; padding:10px 16px; border-radius:10px; margin-bottom:12px; font-weight:bold;">➡️ رجوع للسور</button>
    <div class="card" style="font-size:21px; line-height:2.1; text-align:justify;">
      <h3 style="text-align:center; color:#00897b; margin-top:0;">${name}</h3>
      ${ayahs}<br><br><button onclick="changePts(15)" style="width:100%;background:#004d40;color:#ffd54f;border:1.5px solid #d4af37;padding:12px;border-radius:12px;font-weight:800;font-size:16px;cursor:pointer;">✅ أتممت قراءة السورة (+15 نقطة)</button>
    </div>
  `;
  window.scrollTo(0, 0);
}

function loadReciters() {
  const h = "ht" + "tps://server";
  const reciters = [
    { name: "الشيخ محمد اللحيدان", url: h + "8.mp3quran.net/lhdan" },
    { name: "الشيخ ياسر الدوسري", url: h + "11.mp3quran.net/yasser" },
    { name: "الشيخ ماهر المعيقلي", url: h + "12.mp3quran.net/maher" },
    { name: "الشيخ مشاري راشد العفاسي", url: h + "8.mp3quran.net/afs" },
    { name: "الشيخ محمد صديق المنشاوي", url: h + "10.mp3quran.net/minsh" }
  ];
  document.getElementById("reciter-list").innerHTML = `
    <div id="player-box" class="card" style="display:none; background:#004d40; color:white; position:sticky; top:60px; z-index:9;">
      <div id="now-playing" style="margin-bottom:8px; font-weight:bold;"></div>
      <audio id="audio-player" controls style="width:100%; height:40px;"></audio>
    </div>
    <div id="reciters-cards">
      ${reciters.map((r, i) => `
        <div class="card" onclick="openReciterSurahs('${r.name}', '${r.url}')" style="display:flex; justify-content:space-between; align-items:center; cursor:pointer;">
          <div><b>🎙️ ${r.name}</b><small>المصحف المرتل كامل (114 سورة)</small></div>
          <span>⬅️</span>
        </div>
      `).join("")}
    </div>
  `;
}

function openReciterSurahs(name, url) {
  document.getElementById("reciters-cards").innerHTML = `
    <button onclick="loadReciters()" style="background:#004d40; color:white; border:none; padding:10px 16px; border-radius:10px; margin-bottom:12px; font-weight:bold;">➡️ رجوع للقراء</button>
    <h3 style="color:#00897b; margin-top:0;">🎙️ ${name}</h3>
    ${SURAH_NAMES_114.map((sName, idx) => {
      const num = String(idx + 1).padStart(3, "0");
      return `<div class="card" onclick="playSurah('${url}/${num}.mp3', 'سورة ${sName} - ${name}')" style="display:flex; justify-content:space-between; align-items:center; cursor:pointer;">
        <b>${idx + 1}. سورة ${sName}</b><span>▶️</span>
      </div>`;
    }).join("")}
  `;
  window.scrollTo(0, 0);
}

function playSurah(url, title) {
  document.getElementById("now-playing").innerText = "يُتلى الآن: " + title;
  document.getElementById("player-box").style.display = "block";
  const p = document.getElementById("audio-player");
  p.src = url; p.play();
}

function showFiqh(type, btn) {
  if (btn) {
    document.querySelectorAll("#fiqh .sub-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  }
  const list = PRAYER_GUIDE[type] || [];
  document.getElementById("fiqh-content").innerHTML = list.map((item, i) => `
    <div class="card" onclick="let b=document.getElementById('fq-${i}'); b.style.display=b.style.display==='none'?'block':'none';" style="cursor:pointer;">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <b>${item.t}</b><span>⬇️</span>
      </div>
      <div id="fq-${i}" style="display:none; margin-top:10px; padding-top:10px; border-top:1px solid var(--border); white-space:pre-line; line-height:1.8; font-size:15px;">
        ${item.d}
      </div>
    </div>
  `).join("");
}

function showLib(type, btn) {
  if (btn) {
    document.querySelectorAll(".sub-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  }
  const box = document.getElementById("library-content");
  if (type === "sunnah") {
    let start = localStorage.getItem("ramadan_start");
    if (!start) { start = new Date().toDateString(); localStorage.setItem("ramadan_start", start); }
    const diff = Math.floor((new Date() - new Date(2027, 1, 8)) / 86400000) + 1;
    const unlocked = diff > 0 ? Math.min(diff, 30) : 0;
    box.innerHTML = `<p><b>مفتوح ${unlocked} من 30 سنة:</b></p>` + SUNNAH_30.map((s, i) => {
      const ok = i < unlocked;
      return `<div class="card" style="opacity:${ok ? 1 : 0.65}"><b>${ok ? "🔓" : "🔒"} اليوم ${i + 1}: ${ok ? s.t : "🔒 🔒 يُفتح يوم 8/2"}</b><small>${ok ? s.d : "مغلق حتى أول يوم رمضان (8/2)"}</small></div>`;
    }).join("");
  } else if (type === "khatma") {
    let done = JSON.parse(localStorage.getItem("khatma") || "[]");
    box.innerHTML = Array.from({length: 30}, (_, i) => `
      <div class="card" style="display:flex; justify-content:space-between; align-items:center;">
        <div><b>اليوم ${i + 1} - الجزء ${i + 1}</b><small>اقرأ 4 صفحات بعد كل صلاة</small></div>
        <input type="checkbox" ${done.includes(i) ? "checked" : ""} ${done.includes(i) ? "disabled" : ""} onchange="toggleKhatma(${i})" style="width:22px; height:22px; accent-color:#004d40;">
      </div>
    `).join("");
  } else if (type === "stories") {
    renderProphetsUI(box);
  } else if (type === "prayer_imp") {
    box.innerHTML = `
      <div class="card"><b>❤️ عماد الدين</b><small>الصلاة هي الركن الثاني من أركان الإسلام وأول ما يُحاسب عليه العبد يوم القيامة، فإن صلحت صلح سائر عمله.</small></div>
      <div class="card"><b>🌿 راحة للقلب</b><small>كان النبي ﷺ يقول لبلال: أرحنا بها يا بلال. فهي الصلة المباشرة بينك وبين الله.</small></div>
      <div class="card"><b>🔥 خطوات المحافظة عليها</b><small>1. استعد للوضوء قبل الأذان بـ 5 دقائق.<br>2. اترك الهاتف فور سماع الأذان.<br>3. ادعُ الله دائماً: رب اجعلني مقيم الصلاة ومن ذريتي.</small></div>
    `;
  }
}

function toggleKhatma(i) {
  let done = JSON.parse(localStorage.getItem("khatma") || "[]");
  done = done.includes(i) ? done.filter(x => x !== i) : [...done, i];
  localStorage.setItem("khatma", JSON.stringify(done));
}

function loadAzkar() {
  let count = parseInt(localStorage.getItem("tasbih") || "0");
  document.getElementById("azkar-content").innerHTML = `
    <div class="card" style="text-align:center;">
      <b>📿 السبحة الإلكترونية</b>
      <div class="tasbih-circle" onclick="addTasbih()" id="tasbih-num">${count}</div>
      <button onclick="resetTasbih()" style="background:#d32f2f; color:white; border:none; padding:8px 18px; border-radius:10px; cursor:pointer;">تصفير العداد</button>
    </div>
    <h3>أذكار الصباح والمساء</h3>
  ` + AZKAR_DATA.map(z => `<div class="card"><b>✨ ${z}</b></div>`).join("");
}

function addTasbih() {
  let c = parseInt(localStorage.getItem("tasbih") || "0") + 1;
  localStorage.setItem("tasbih", c);
  document.getElementById("tasbih-num").innerText = c;
  if (c % 33 === 0 && typeof changePts === "function") changePts(5);
  if (navigator.vibrate) navigator.vibrate(30);
}
function _oldAddTasbih() {
  let c = parseInt(localStorage.getItem("tasbih") || "0") + 1;
  localStorage.setItem("tasbih", c);
  document.getElementById("tasbih-num").innerText = c;
  if (c % 33 === 0 && typeof changePts === "function") changePts(5);
  if (navigator.vibrate) navigator.vibrate(30);
}
function _oldAddTasbih() {
  let c = parseInt(localStorage.getItem("tasbih") || "0") + 1;
  localStorage.setItem("tasbih", c);
  document.getElementById("tasbih-num").innerText = c;
  if (navigator.vibrate) navigator.vibrate(30);
}

function resetTasbih() {
  localStorage.setItem("tasbih", "0");
  document.getElementById("tasbih-num").innerText = "0";
}

async function loadPrayers() {
  const box = document.getElementById("prayer-content");
  let times = { Fajr: "05:12", Dhuhr: "11:58", Asr: "02:42", Maghrib: "05:01", Isha: "06:24" };
  try {
    const h = "ht" + "tps://";
    const res = await fetch(h + "https://aladhan.com");
    const data = await res.json();
    times = data.data.timings;
  } catch (_) {}
  updateNextPrayer(times);
  const names = [
    { k: "Fajr", n: "الفجر" }, { k: "Dhuhr", n: "الظهر" },
    { k: "Asr", n: "العصر" }, { k: "Maghrib", n: "المغرب" }, { k: "Isha", n: "العشاء" }
  ];
  const today = new Date().toDateString();
  let saved = JSON.parse(localStorage.getItem("prayers_" + today) || "[]");
  const fastDone = localStorage.getItem("fast_" + today) === "1";
  const qiyamDone = localStorage.getItem("qiyam_" + today) === "1";
  const tarawihDone = localStorage.getItem("tarawih_" + today) === "1";

  box.innerHTML = `<h3 style="color:#00897b;">🕌 الصلوات المفروضة (طنطا)</h3>` + names.map(p => {
    const isDone = saved.includes(p.k);
    return `
      <div class="card" style="display:flex; justify-content:space-between; align-items:center; background:${isDone ? "rgba(0,137,123,0.12)" : "var(--card)"};">
        <div>
          <b style="font-size:18px;">${p.n}</b>
          <small style="font-size:15px;">${isDone ? "✅ تمت الصلاة بحمد الله" : "موعد الأذان: " + times[p.k].split(" ")[0]}</small>
        </div>
        <input type="checkbox" ${isDone ? "checked disabled" : ""} onchange="togglePrayer('${p.k}')" style="width:26px; height:26px; accent-color:#004d40;">
      </div>
    `;
  }).join("") + `
    <h3 style="color:#00897b; margin-top:18px;">🌙 الصيام والنوافل اليومية</h3>
    <div class="card" style="display:flex; justify-content:space-between; align-items:center;">
      <div><b style="font-size:17px;">صيام اليوم (+30 نقطة)</b><small>${fastDone ? "✅ تقبل الله صيامك" : "اضغط للتسجيل"}</small></div>
      <input type="checkbox" ${fastDone ? "checked disabled" : ""} onchange="toggleFasting(); loadPrayers();" style="width:26px; height:26px; accent-color:#004d40;">
    </div>
    <div class="card" style="display:flex; justify-content:space-between; align-items:center;">
      <div><b style="font-size:17px;">قيام الليل (+15 نقطة)</b><small>${qiyamDone ? "✅ تقبل الله قيامك" : "اضغط للتسجيل"}</small></div>
      <input type="checkbox" ${qiyamDone ? "checked disabled" : ""} onchange="toggleExtraPrayer('qiyam', 15); loadPrayers();" style="width:26px; height:26px; accent-color:#004d40;">
    </div>
    <div class="card" style="display:flex; justify-content:space-between; align-items:center;">
      <div><b style="font-size:17px;">صلاة التراويح (+15 نقطة)</b><small>${tarawihDone ? "✅ تقبل الله صلاتك" : "اضغط للتسجيل"}</small></div>
      <input type="checkbox" ${tarawihDone ? "checked disabled" : ""} onchange="toggleExtraPrayer('tarawih', 15); loadPrayers();" style="width:26px; height:26px; accent-color:#004d40;">
    </div>
  `;
}

function togglePrayer(k) {
  const today = new Date().toDateString();
  let saved = JSON.parse(localStorage.getItem("prayers_" + today) || "[]");
  saved = saved.includes(k) ? saved.filter(x => x !== k) : [...saved, k];
  localStorage.setItem("prayers_" + today, JSON.stringify(saved)); loadPrayers(); loadPrayers();
}

loadQuran();
loadReciters();
showLib("sunnah");
loadAzkar();
loadPrayers();

showFiqh('mistakes');

renderPointsPage();

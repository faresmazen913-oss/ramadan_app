
function shareAppWhatsApp() {
  const name = getUserName() || "رفيقك";
  const pts = getPts();
  const appLink = "https://github.io";
  const msg = `🌙 *تطبيق رفيق المسلم*\n\nأنا *${name}* وجمعت حتى الآن *${pts} نقطة* في التسبيح والأذكار وقراءة القرآن! 📿✨\n\nحمل التطبيق الآن ونافسني في لوحة المتصدرين واجعلها صدقة جارية لنا:\n${appLink}`;
  if (!localStorage.getItem("shared_bonus")) {
    localStorage.setItem("shared_bonus", "1");
    changePts(50);
    alert("🎉 تم إضافة +50 نقطة مكافأة نشر الخير!");
  }
  window.open("https://wa.me" + encodeURIComponent(msg), "_blank");
}

function getUserName() { return localStorage.getItem("user_name") || ""; }
function getUserAvatar() { return localStorage.getItem("user_avatar") || ""; }

function handleAvatarUpload(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const canvas = document.createElement("canvas");
      canvas.width = 120; canvas.height = 120;
      const ctx = canvas.getContext("2d");
      const size = Math.min(img.width, img.height); const sx = (img.width - size) / 2; const sy = (img.height - size) / 2; ctx.drawImage(img, sx, sy, size, size, 0, 0, 120, 120);
      const smallDataUrl = canvas.toDataURL("image/jpeg", 0.7);
      localStorage.setItem("user_avatar", smallDataUrl);
      const preview = document.getElementById("avatar-preview");
      if (preview) preview.src = smallDataUrl;
      if (getUserName()) { syncScore(); renderPointsPage(); }
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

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
  if (!getUserName()) {
    alert("⚠️ أنشئ حسابك (اكتب اسمك) في صفحة المتنافسون أولاً!");
    return;
  }
  let p = Math.max(0, getPts() + delta);
  localStorage.setItem("user_pts", p);
  syncScore();
  renderPointsPage();
}

function toggleFasting() {
  if (!getUserName()) { alert("⚠️ أنشئ حسابك أولاً!"); renderPointsPage(); return; }
  const key = "fast_" + new Date().toDateString();
  if (localStorage.getItem(key) === "1") return;
  localStorage.setItem(key, "1");
  changePts(30);
}

function toggleExtraPrayer(type, ptsVal) {
  if (!getUserName()) { alert("⚠️ أنشئ حسابك أولاً!"); renderPointsPage(); return; }
  const key = type + "_" + new Date().toDateString();
  if (localStorage.getItem(key) === "1") return;
  localStorage.setItem(key, "1");
  changePts(ptsVal);
}

async function syncScore() {
  const name = getUserName();
  if (!name) return;
  let uid = localStorage.getItem("user_id");
  if (!uid) { uid = "u_" + Math.random().toString(36).substr(2, 9); localStorage.setItem("user_id", uid); }
  const h = "ht" + "tps://";
  const url = h + "https://firebaseio.com" + uid + ".json";
  try {
    await fetch(url, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name, pts: getPts(), avatar: getUserAvatar() })
    });
  } catch (_) {}
}

async function renderPointsPage() {
  const box = document.getElementById("points-content");
  if (!box) return;
  const pts = getPts();
  const uname = getUserName();
  const uavatar = getUserAvatar();

  let realUsers = [{ name: "فارس (مطور التطبيق) 👑", pts: 10000, avatar: "" }];
  try {
    const h = "ht" + "tps://";
    const res = await fetch(h + "https://firebaseio.com");
    const data = await res.json();
    if (data) realUsers = Object.values(data).filter(u => u && u.name && u.pts > 0);
  } catch (_) {}

  if (uname === "فارس") {
    realUsers[0].avatar = uavatar;
    realUsers[0].pts = Math.max(10000, pts);
  } else if (uname && pts > 0) {
    realUsers = realUsers.filter(x => x.name !== uname);
    realUsers.push({ name: uname, pts: pts, avatar: uavatar });
  }
  realUsers.sort((a, b) => b.pts - a.pts);

  const totalSlots = Math.max(10, realUsers.length);
  let listHtml = "";
  for (let i = 0; i < totalSlots; i++) {
    const u = realUsers[i];
    const isMe = u && uname && (u.name === uname || (uname === "فارس" && u.name.includes("فارس")));
    let bg = "var(--card)", txt = "var(--text)", border = isMe ? "2px solid #00897b" : "1.5px solid var(--border)";
    let badge = `<span style="font-weight:800; color:var(--sub); min-width:26px;">#${i + 1}</span>`;
    if (i === 0) { bg = "linear-gradient(135deg,#ffd700,#ffb300)"; txt = "#2b1d00"; border = "2px solid #fff3b0"; badge = `<span style="font-size:24px;">🏆</span>`; }
    else if (i === 1) { bg = "linear-gradient(135deg,#e0e0e0,#bdbdbd)"; txt = "#1a1a1a"; border = "2px solid #f5f5f5"; badge = `<span style="font-size:24px;">🥈</span>`; }
    else if (i === 2) { bg = "linear-gradient(135deg,#cd7f32,#a0522d)"; txt = "#ffffff"; border = "2px solid #e6a15c"; badge = `<span style="font-size:24px;">🥉</span>`; }

    const avatarHtml = u
      ? (u.avatar
          ? `<img src="${u.avatar}" style="width:40px; height:40px; border-radius:50%; object-fit:cover; border:2px solid #d4af37;">`
          : `<div style="width:40px; height:40px; border-radius:50%; background:#004d40; color:#ffd54f; display:flex; align-items:center; justify-content:center; font-weight:800; border:1.5px solid #d4af37;">${u.name[0]}</div>`)
      : `<div style="width:40px; height:40px; border-radius:50%; background:rgba(128,128,128,0.2); display:flex; align-items:center; justify-content:center;">👤</div>`;

    listHtml += `<div class="card" style="background:${bg}; color:${txt}; border:${border}; display:flex; justify-content:space-between; align-items:center; padding:11px 14px; opacity:${u ? 1 : 0.7};">
      <div style="display:flex; align-items:center; gap:10px;">
        ${badge}
        ${avatarHtml}
        <b style="font-size:15px;">${u ? u.name + (isMe ? " (أنت)" : "") : "مكان شاغر"}</b>
      </div>
      <span style="background:rgba(0,0,0,0.22); color:${i < 3 ? txt : "#ffd54f"}; padding:4px 11px; border-radius:15px; font-weight:800; font-size:12px;">${u ? u.pts + " نقطة" : "0 نقطة"}</span>
    </div>`;
  }

  box.innerHTML = `
    <div class="hero" style="text-align:center;">
      <p style="font-size:20px; color:#ffd54f; margin-bottom:10px;">﴿ وَفِي ذَٰلِكَ فَلْيَتَنَافَسِ الْمُتَنَافِسُونَ ﴾</p>
      
      <div style="display:flex; flex-direction:column; align-items:center; gap:8px; margin-bottom:10px;">
        <label style="cursor:pointer; position:relative;">
          <img id="avatar-preview" src="${uavatar || "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' width='80' height='80'><rect width='80' height='80' rx='40' fill='%2300332a'/><text x='50%' y='55%' font-size='35' text-anchor='middle' fill='%23ffd54f'>📷</text></svg>"}" style="width:74px; height:74px; border-radius:50%; object-fit:cover; border:2.5px solid #ffd54f;">
          <input type="file" accept="image/*" onchange="handleAvatarUpload(this)" style="display:none;">
          <div style="font-size:11px; color:#ffd54f; margin-top:2px;">اضغط لتغيير صورتك</div>
        </label>
        <div style="font-size:32px; font-weight:800; color:#fff;">${pts} <span style="font-size:14px; color:#ffd54f;">نقطة</span></div>
      </div>

      ${!uname ? `
        <div style="margin-top:8px; display:flex; gap:8px;">
          <input id="uname-input" placeholder="اكتب اسمك لإنشاء حسابك..." style="flex:1; padding:10px; border-radius:10px; border:none;">
          <button onclick="setUserName()" style="background:#ffd54f; color:#00382e; border:none; padding:10px 16px; border-radius:10px; font-weight:800; cursor:pointer;">حفظ</button>
        </div>
      ` : `<div style="color:#eee; font-size:15px;">حساب: <b>${uname}</b></div>`}

      <button onclick="let h=document.getElementById('pts-help'); h.style.display=h.style.display==='none'?'block':'none';" style="margin-top:12px; background:rgba(255,255,255,0.18); border:1px solid #ffd54f; color:#fff; padding:6px 14px; border-radius:20px; font-size:13px; font-weight:700; cursor:pointer;">ℹ️ إزاي تكسب نقط وتتصدر؟</button>
      <div id="pts-help" style="display:none; margin-top:10px; background:rgba(0,0,0,0.35); padding:12px; border-radius:12px; text-align:right; font-size:13px; line-height:1.7;">
        • <b>الصلوات الخمس:</b> +10 نقاط لكل صلاة 🕌<br>
        • <b>صيام اليوم:</b> +30 نقطة 🌙<br>
        • <b>قيام الليل / التراويح:</b> +15 نقطة لكل منهما ✨<br>
        • <b>قراءة القرآن:</b> +15 للسورة أو +20 للجزء 📖<br>
        • <b>السبحة الإلكترونية:</b> +5 نقاط كل 33 تسبيحة (بلا حد أقصى) 📿
      </div>
    </div>

    <div style="display:flex; justify-content:space-between; align-items:center; margin:14px 0 8px;">
      <h3 style="color:#00897b; margin:0;">🏅 لوحة المتصدرين</h3>
      <button onclick="renderPointsPage()" style="background:var(--card); color:var(--text); border:1px solid var(--border); padding:5px 12px; border-radius:12px; cursor:pointer; font-weight:700;">🔄 تحديث</button>
    </div>
    ${listHtml}
  `;
}
renderPointsPage();

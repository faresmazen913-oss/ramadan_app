const DB_URL = "https://rafeeq-muslim-deb1a-default-rtdb." + "firebaseio.com";
function getPts() { return parseInt(localStorage.getItem("rafeeq_pts") || (isDev() ? "10000" : "0"), 10); }
function getUserName() { return localStorage.getItem("user_name") || (isDev() ? "فارس" : ""); }
function getUserAvatar() { return localStorage.getItem("user_avatar") || ""; }
function isDev() { return localStorage.getItem("is_dev") === "1"; }
function getMyCode() {
  let c = localStorage.getItem("my_chat_code");
  if (!c) { c = "RF-" + Math.floor(1000 + Math.random() * 9000); localStorage.setItem("my_chat_code", c); }
  return c;
}
function verifyDev() {
  if (prompt("أدخل الرمز السري للمطور:") === "2026") {
    localStorage.setItem("is_dev", "1"); localStorage.setItem("user_name", "فارس"); localStorage.setItem("rafeeq_pts", "10000");
    syncScore(); renderPointsPage(); alert("👑 تم تفعيل حساب المطور بـ 10,000 نقطة!");
  }
}
function changePts(amount) {
  let p = Math.max(0, getPts() + amount); localStorage.setItem("rafeeq_pts", p);
  const b = document.getElementById("top-pts-badge"); if (b) b.innerText = p;
  if (getUserName()) syncScore();
}
function handleAvatarUpload(e) {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = ev => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas"); c.width = 100; c.height = 100;
      c.getContext("2d").drawImage(img, 0, 0, 100, 100);
      localStorage.setItem("user_avatar", c.toDataURL("image/jpeg", 0.7));
      syncScore(); renderPointsPage();
    };
    img.src = ev.target.result;
  };
  r.readAsDataURL(f);
}
async function syncScore() {
  const name = getUserName(); if (!name) return;
  const uid = isDev() ? "DEV_FARES" : getMyCode();
  try {
    await fetch(`${DB_URL}/users/${uid}.json`, {
      method: "PUT", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ uid: uid, name: name, pts: getPts(), avatar: getUserAvatar(), dev: isDev() })
    });
  } catch (_) {}
}
function setUserName() {
  const inp = document.getElementById("uname-inp");
  if (inp && inp.value.trim()) { localStorage.setItem("user_name", inp.value.trim()); syncScore(); renderPointsPage(); }
}
async function renderPointsPage() {
  const box = document.getElementById("points-content"); if (!box) return;
  const uname = getUserName(), uavatar = getUserAvatar();
  let users = [{ uid: "DEV_FARES", name: "فارس (مطور التطبيق)", pts: 10000, avatar: isDev() ? uavatar : "", dev: true }];
  try {
    const res = await fetch(`${DB_URL}/users.json`);
    const data = await res.json();
    if (data) {
      const list = Object.values(data).filter(u => u && u.name);
      if (list.length > 0) users = list;
    }
  } catch (_) {}
  if (!users.find(u => u.uid === "DEV_FARES")) {
    users.push({ uid: "DEV_FARES", name: "فارس (مطور التطبيق)", pts: 10000, avatar: isDev() ? uavatar : "", dev: true });
  }
  while (users.length < 3) {
    users.push({ uid: "BOT_" + users.length, name: users.length === 1 ? "أحمد (متسابق)" : "سارة (متسابقة)", pts: users.length === 1 ? 450 : 210, avatar: "", dev: false });
  }
  users.sort((a, b) => (b.pts || 0) - (a.pts || 0));
  const order = [users[1], users[0], users[2]];
  const podium = order.map((u, idx) => {
    const i = idx === 1 ? 0 : (idx === 0 ? 1 : 2);
    const hPad = idx === 1 ? "18px 4px" : "8px 4px";
    const mt = idx === 1 ? "0px" : "18px";
    const m = ["🥇 الأول", "🥈 الثاني", "🥉 الثالث"][i], c = ["#ffd54f", "#e0e0e0", "#cd7f32"][i];
    const av = u.avatar ? `<img src="${u.avatar}" style="width:52px;height:52px;border-radius:50%;object-fit:cover;border:2px solid ${c};">` : `<div style="width:52px;height:52px;border-radius:50%;background:#004d40;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:18px;margin:auto;border:2px solid ${c};">${u.name[0]}</div>`;
    return `<div style="flex:1;background:rgba(0,137,123,0.15);border:1px solid ${c};border-radius:14px;padding:${hPad};margin-top:${mt};text-align:center;box-shadow:0 4px 12px rgba(0,0,0,0.2);">${av}<div style="font-size:11px;font-weight:900;color:${c};margin-top:4px;">${m}</div><div style="font-size:12px;font-weight:800;margin:2px 0;">${u.name} ${u.dev?'👑':''}</div><div style="font-size:11px;background:#00897b;color:#fff;border-radius:8px;padding:2px 6px;display:inline-block;">${u.pts} نقطة</div></div>`;
  }).join("");

  const rest = users.slice(3, 25).map((u, i) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:10px;margin:6px 0;border-radius:12px;background:var(--card);border:1px solid var(--border);"><div style="display:flex;align-items:center;gap:8px;"><b>#${i+4}</b>${u.avatar?`<img src="${u.avatar}" style="width:32px;height:32px;border-radius:50%;object-fit:cover;">`:""}<span><b>${u.name}</b> ${u.dev?'👑':''}</span></div><span style="background:#00897b;color:#fff;padding:4px 10px;border-radius:10px;font-weight:bold;">${u.pts}</span></div>`).join("");

  box.innerHTML = `<div style="background:linear-gradient(135deg,#00695c,#004d40);color:#fff;padding:16px;border-radius:18px;text-align:center;"><div style="display:flex;justify-content:space-between;"><label style="background:rgba(255,255,255,0.2);padding:5px 10px;border-radius:8px;font-size:12px;cursor:pointer;">📷 صورتك<input type="file" accept="image/*" onchange="handleAvatarUpload(event)" style="display:none;"></label><button onclick="verifyDev()" style="background:rgba(255,255,255,0.2);color:#ffd54f;border:none;padding:5px 10px;border-radius:8px;">👑</button></div>${uavatar?`<img src="${uavatar}" style="width:66px;height:66px;border-radius:50%;object-fit:cover;border:3px solid #ffd54f;margin-top:6px;">`:""}<h2 style="color:#ffd54f;margin:6px 0;">${getPts()} نقطة</h2>${uname?`<p style="margin:4px 0;">مرحباً <b>${uname}</b> ${isDev()?'👑 (مطور التطبيق)':''}</p>`:`<div style="margin-top:8px;display:flex;gap:6px;"><input id="uname-inp" placeholder="اكتب اسمك..." style="flex:1;padding:8px;border-radius:8px;border:none;"><button onclick="setUserName()" style="background:#ffd54f;border:none;padding:8px 14px;border-radius:8px;font-weight:bold;">حفظ</button></div>`}</div><h3 style="margin:14px 0 8px;">🏆 منصة التتويج والمراكز</h3><div style="display:flex;gap:6px;margin-bottom:12px;">${podium}</div>${rest}`;
}
setInterval(() => {
  const now = new Date(), start = new Date(2027, 1, 8);
  if (now < start) {
    const left = Math.ceil((start - now) / 86400000);
    document.querySelectorAll("div, section").forEach(el => {
      if (el.id !== "ramadan-lock-box" && el.innerText && el.innerText.includes("اليوم 1") && el.innerText.includes("سنة")) {
        el.innerHTML = `<div id="ramadan-lock-box" style="background:linear-gradient(135deg,#004d40,#00695c);color:#fff;padding:22px;border-radius:18px;text-align:center;margin:10px;"><div style="font-size:40px;">🔒🌙</div><h3 style="color:#ffd54f;margin:6px 0;">30 سنة مهجورة</h3><p>مغلق حالياً وسيفتح تلقائياً ابتداءً من <b>أول يوم رمضان (8/2)</b></p><div style="background:rgba(0,0,0,0.3);padding:8px;border-radius:10px;font-weight:bold;color:#ffd54f;">متبقي ${left} يوم على الافتتاح</div></div>`;
      }
    });
  }
}, 500);
window.addEventListener("DOMContentLoaded", renderPointsPage);
if (document.readyState !== "loading") renderPointsPage();


function viewProfilePhoto(src, name, pts) {
  if (!src) { alert("هذا المستخدم لم يضع صورة شخصية بعد"); return; }
  let m = document.getElementById("photo-viewer-modal");
  if (!m) {
    m = document.createElement("div"); m.id = "photo-viewer-modal";
    m.onclick = () => m.remove();
    document.body.appendChild(m);
  }
  m.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.88);z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;";
  m.innerHTML = `<img id="modal-zoom-img" src="${src}" style="max-width:88%;max-height:68vh;border-radius:20px;border:3px solid #ffd54f;box-shadow:0 10px 30px rgba(0,0,0,0.6);">
    <h3 style="color:#ffd54f;margin:12px 0 4px;">${name}</h3>
    <div style="color:#fff;font-size:14px;background:#00897b;padding:4px 14px;border-radius:12px;">${pts} نقطة</div>
    <small style="color:#ccc;margin-top:14px;">اضغط في أي مكان للإغلاق ✕</small>`;
}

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
    img.onload = async () => {
      const c = document.createElement("canvas");
      const s = Math.min(1, 280 / Math.max(img.width, img.height));
      c.width = img.width * s; c.height = img.height * s;
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      localStorage.setItem("user_avatar", c.toDataURL("image/jpeg", 0.75));
      await syncScore(); renderPointsPage();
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
    if (data) { const list = Object.values(data).filter(u => u && u.name); if (list.length > 0) users = list; }
  } catch (_) {}
  if (!users.find(u => u.uid === "DEV_FARES")) users.push({ uid: "DEV_FARES", name: "فارس (مطور التطبيق)", pts: 10000, avatar: isDev() ? uavatar : "", dev: true });
  while (users.length < 10) users.push({ uid: "EMPTY_" + users.length, name: "مركز متاح", pts: 0, avatar: "", dev: false });
  users.sort((a, b) => (b.pts || 0) - (a.pts || 0));

  const order = [users[1], users[0], users[2]];
  const podium = order.map((u, idx) => {
    const i = idx === 1 ? 0 : (idx === 0 ? 1 : 2);
    const m = ["🥇 الأول", "🥈 الثاني", "🥉 الثالث"][i], c = ["#ffd54f", "#e0e0e0", "#cd7f32"][i];
    const pad = idx === 1 ? "16px 4px" : "8px 4px", mt = idx === 1 ? "0px" : "20px";
    const av = u.avatar ? `<img alt="${u.name} (${u.pts} نقطة)" src="${u.avatar}" style="cursor:pointer;width:60px;height:76px;border-radius:14px;object-fit:cover;object-position:top;border:2px solid ${c};">` : `<div style="width:50px;height:50px;border-radius:50%;background:#004d40;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:18px;margin:auto;border:2px solid ${c};">${u.name[0]}</div>`;
    return `<div style="flex:1;background:rgba(0,137,123,0.18);border:2px solid ${c};border-radius:16px;padding:${pad};margin-top:${mt};text-align:center;">${av}<div style="font-size:11px;font-weight:900;color:${c};margin-top:4px;">${m}</div><div style="font-size:12px;font-weight:800;margin:2px 0;">${u.name} ${u.dev?'👑':''}</div><div style="font-size:11px;background:#00897b;color:#fff;border-radius:8px;padding:2px 6px;display:inline-block;">${u.pts}</div></div>`;
  }).join("");

  const rest = users.slice(3, 10).map((u, i) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;margin:6px 0;border-radius:12px;background:var(--card);border:1px solid var(--border);"><div style="display:flex;align-items:center;gap:10px;"><b style="color:#ffd54f;min-width:24px;">#${i+4}</b>${u.avatar?`<img alt="${u.name} (${u.pts} نقطة)" src="${u.avatar}" style="cursor:pointer;width:32px;height:32px;border-radius:50%;object-fit:cover;">`:`<div style="width:32px;height:32px;border-radius:50%;background:#004d40;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:13px;">${u.name[0]}</div>`}<span><b>${u.name}</b> ${u.dev?"👑":""}</span></div><span style="background:#00897b;color:#fff;padding:4px 10px;border-radius:10px;font-weight:bold;font-size:12px;">${u.pts} نقطة</span></div>`).join("");

  box.innerHTML = `<div style="background:linear-gradient(135deg,#00695c,#004d40);color:#fff;padding:16px;border-radius:18px;text-align:center;"><div style="display:flex;justify-content:space-between;"><label style="background:rgba(255,255,255,0.2);padding:5px 10px;border-radius:8px;font-size:12px;cursor:pointer;">📷 صورتك<input type="file" accept="image/*" onchange="handleAvatarUpload(event)" style="display:none;"></label><button onclick="verifyDev()" style="background:rgba(255,255,255,0.2);color:#ffd54f;border:none;padding:5px 10px;border-radius:8px;">👑</button></div>${uavatar?`<img alt="${uname} (${getPts()} نقطة)" src="${uavatar}" style="cursor:pointer;width:96px;height:110px;border-radius:18px;object-fit:cover;object-position:top;border:3px solid #ffd54f;margin-top:6px;">`:""}<h2 style="color:#ffd54f;margin:6px 0;">${getPts()} نقطة</h2>${uname?`<p style="margin:4px 0;">مرحباً <b>${uname}</b> ${isDev()?'👑 (مطور التطبيق)':''}</p>`:`<div style="margin-top:8px;display:flex;gap:6px;"><input id="uname-inp" placeholder="اكتب اسمك..." style="flex:1;padding:8px;border-radius:8px;border:none;"><button onclick="setUserName()" style="background:#ffd54f;border:none;padding:8px 14px;border-radius:8px;font-weight:bold;">حفظ</button></div>`}</div><h3 style="margin:14px 0 8px;">🏆 منصة التتويج</h3><div style="display:flex;gap:6px;align-items:flex-end;margin-bottom:25px;">${podium}</div><h4 style="margin:10px 0 6px;opacity:0.85;">📋 باقي الـ 10 مراكز الأولى</h4>${rest}<div style="height:90px;"></div>`;
}
window.addEventListener("DOMContentLoaded", renderPointsPage);
if (document.readyState !== "loading") renderPointsPage();

document.addEventListener("click", function(e) {
  const img = e.target.closest("img");
  if (!img || !img.closest("#points-content") || img.id === "big-zoom-pic") return;
  const m = document.createElement("div");
  m.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.9);z-index:999999;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;";
  m.innerHTML = `<img id="big-zoom-pic" src="${img.src}" style="max-width:90%;max-height:72vh;border-radius:18px;border:3px solid #ffd54f;"><p style="color:#ffd54f;font-weight:bold;margin-top:12px;">${img.alt || ""}</p><small style="color:#ccc;">اضغط في أي مكان للإغلاق ✕</small>`;
  m.onclick = () => m.remove();
  document.body.appendChild(m);
});


setInterval(() => {
  const now = new Date(), start = new Date(2027, 1, 8);
  if (now < start) {
    document.querySelectorAll("#sunnah-list .card, #lib-content .card").forEach(c => {
      if (!c.dataset.locked && (c.innerText.includes("سنة") || c.innerText.includes("اليوم"))) {
        c.dataset.locked = "1";
        c.style.opacity = "0.65";
        c.style.pointerEvents = "none";
        c.innerHTML = `<div style="text-align:center;padding:8px;"><b style="color:#ffd54f;font-size:15px;">🔒 يُفتح يوم 8/2 (أول يوم رمضان)</b><br><small style="opacity:0.85;">سنة نبوية مهجورة • انتظر الافتتاح في رمضان 🌙</small></div>`;
      }
    });
  }
}, 400);

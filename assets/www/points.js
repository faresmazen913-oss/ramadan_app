const DB_URL = "https://firebaseio.com";
function getPts() { return parseInt(localStorage.getItem("rafeeq_pts") || "0", 10); }
function getUserName() { return localStorage.getItem("user_name") || ""; }
function isDev() { return localStorage.getItem("is_dev") === "1"; }
function getMyCode() {
  let c = localStorage.getItem("my_chat_code");
  if (!c) { c = "RF-" + Math.floor(1000 + Math.random() * 9000); localStorage.setItem("my_chat_code", c); }
  return c;
}
function toggleFontSize() {
  const cur = document.body.style.zoom || "1";
  document.body.style.zoom = cur === "1" ? "1.18" : (cur === "1.18" ? "1.32" : "1");
}
function verifyDev() {
  if (prompt("أدخل الرمز السري للمطور:") === "2026") {
    localStorage.setItem("is_dev", "1");
    if (getPts() < 10000) localStorage.setItem("rafeeq_pts", "10000");
    syncScore(); renderPointsPage(); alert("👑 تم تفعيل حساب المطور!");
  }
}
function changePts(amount) {
  let p = Math.max(0, getPts() + amount);
  localStorage.setItem("rafeeq_pts", p);
  const badge = document.getElementById("top-pts-badge");
  if (badge) badge.innerText = p;
  if (getUserName()) syncScore();
}
function shareAppWhatsApp() {
  const msg = `🌙 *تطبيق رفيق المسلم*\nأنا *${getUserName() || "رفيقك"}* وجمعت *${getPts()} نقطة*! 📿\nكود الشات الخاص بي: *${getMyCode()}*\nحمل التطبيق ونافسني:\nhttps://faresmazen913-oss.github.io/ramadan_app/`;
  if (!localStorage.getItem("shared_bonus")) { localStorage.setItem("shared_bonus", "1"); changePts(50); }
  window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank");
}
async function syncScore() {
  const name = getUserName(); if (!name) return;
  try {
    await fetch(`${DB_URL}/users/${getMyCode()}.json`, {
      method: "PUT", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ uid: getMyCode(), name: name, pts: getPts(), dev: isDev() })
    });
  } catch (_) {}
}
function setUserName() {
  const inp = document.getElementById("uname-inp");
  if (inp && inp.value.trim()) { localStorage.setItem("user_name", inp.value.trim()); syncScore(); renderPointsPage(); }
}
async function renderPointsPage() {
  const box = document.getElementById("points-content"); if (!box) return;
  const uname = getUserName(); const myCode = getMyCode();
  let users = [];
  try {
    const res = await fetch(`${DB_URL}/users.json`);
    const data = await res.json();
    if (data) users = Object.values(data).filter(u => u && u.name);
  } catch (_) {}
  users.sort((a, b) => (b.pts || 0) - (a.pts || 0));
  const rows = users.slice(0, 20).map((u, i) => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;margin:6px 0;border-radius:12px;background:rgba(0,137,123,0.12);border:1px solid #00897b;">
      <div><b>#${i+1} ${u.name}</b> ${u.dev ? '👑 مطور' : ''}<br><small>كود الشات: ${u.uid}</small></div>
      <span style="background:#00897b;color:#fff;padding:4px 10px;border-radius:10px;font-weight:bold;">${u.pts || 0}</span>
    </div>`).join("");
  box.innerHTML = `
    <div style="background:#00695c;color:#fff;padding:16px;border-radius:18px;text-align:center;">
      <div style="display:flex;justify-content:space-between;">
        <button onclick="toggleFontSize()" style="background:rgba(255,255,255,0.2);color:#fff;border:none;padding:4px 10px;border-radius:8px;">أ+ خط كبير</button>
        <button onclick="verifyDev()" style="background:rgba(255,255,255,0.2);color:#ffd54f;border:none;padding:4px 10px;border-radius:8px;">👑</button>
      </div>
      <h2 style="color:#ffd54f;margin:8px 0;">${getPts()} نقطة</h2>
      <div>كودك الخاص للشات: <b>${myCode}</b></div>
      ${uname ? `<p>مرحباً ${uname} ${isDev()?'👑':''}</p>` : `<div style="margin-top:8px;display:flex;gap:6px;"><input id="uname-inp" placeholder="اكتب اسمك..." style="flex:1;padding:8px;border-radius:8px;border:none;"><button onclick="setUserName()" style="background:#ffd54f;border:none;padding:8px 14px;border-radius:8px;font-weight:bold;">حفظ</button></div>`}
      <button onclick="shareAppWhatsApp()" style="width:100%;margin-top:10px;padding:10px;background:#25D366;color:#fff;border:none;border-radius:10px;font-weight:bold;">📲 تحدى أصدقاءك على واتساب</button>
    </div>
    <h3 style="margin:14px 0 6px;">🏅 المتصدرون</h3>${rows || '<p>سجل اسمك لتظهر هنا!</p>'}`;
}
let activeRoom = "global";
function initChat() {
  const nav = document.querySelector("nav");
  if (nav && !document.getElementById("nav-chat")) {
    const b = document.createElement("button"); b.id = "nav-chat";
    b.innerHTML = `<span>💬</span><span>الشات</span>`;
    b.onclick = () => {
      document.querySelectorAll("section,.tab-page").forEach(s => s.style.display = "none");
      document.querySelectorAll("nav button").forEach(x => x.classList.remove("active"));
      b.classList.add("active"); document.getElementById("chat-sec").style.display = "block"; loadChat();
    };
    nav.prepend(b);
  }
  if (!document.getElementById("chat-sec")) {
    const s = document.createElement("section"); s.id = "chat-sec"; s.className = "tab-page";
    s.style.cssText = "display:none;padding:10px;padding-bottom:85px;";
    s.innerHTML = `
      <div style="background:#075E54;color:#fff;padding:12px;border-radius:14px 14px 0 0;display:flex;justify-content:space-between;align-items:center;">
        <b id="room-title">🕌 مجلس الصحبة العام</b>
        <button onclick="openPrivate()" style="background:#25D366;color:#fff;border:none;padding:6px 10px;border-radius:8px;font-weight:bold;">🔒 شات خاص</button>
      </div>
      <div style="background:#128C7E;padding:5px;display:flex;gap:5px;">
        <button onclick="setRoom('global','🕌 مجلس الصحبة العام')" style="flex:1;padding:5px;border:none;border-radius:6px;background:rgba(255,255,255,0.2);color:#fff;">العام</button>
        <button onclick="openPrivate()" style="flex:1;padding:5px;border:none;border-radius:6px;background:rgba(255,255,255,0.2);color:#fff;">كود صديق (${getMyCode()})</button>
      </div>
      <div id="chat-box" style="height:50vh;overflow-y:auto;background:#E5DDD5;padding:10px;display:flex;flex-direction:column;gap:6px;"></div>
      <div style="display:flex;gap:6px;background:#f0f0f0;padding:6px;border-radius:0 0 14px 14px;">
        <input id="chat-inp" placeholder="اكتب رسالتك..." onkeydown="if(event.key==='Enter')sendMsg()" style="flex:1;padding:8px 12px;border-radius:18px;border:none;color:#000;">
        <button onclick="sendMsg()" style="background:#075E54;color:#fff;border:none;width:40px;height:40px;border-radius:50%;">➤</button>
      </div>`;
    document.body.appendChild(s);
  }
}
function setRoom(r, t) { activeRoom = r; document.getElementById("room-title").innerText = t; loadChat(); }
function openPrivate() {
  const fc = prompt("أدخل كود صديقك (مثال: RF-4821):");
  if (fc && fc.trim()) setRoom("p_" + [getMyCode(), fc.trim().toUpperCase()].sort().join("_"), "🔒 شات خاص: " + fc.trim().toUpperCase());
}
async function loadChat() {
  const box = document.getElementById("chat-box"); if (!box) return;
  try {
    const res = await fetch(`${DB_URL}/chats/${activeRoom}.json`);
    const data = await res.json();
    if (!data) { box.innerHTML = "<p style='text-align:center;color:#555;'>ابدأ المحادثة الآن! 🌿</p>"; return; }
    box.innerHTML = Object.values(data).slice(-35).map(m => `
      <div style="align-self:${m.uid===getMyCode()?'flex-start':'flex-end'};max-width:80%;background:${m.uid===getMyCode()?'#DCF8C6':'#FFF'};color:#111;padding:7px 10px;border-radius:12px;">
        <small style="font-weight:bold;color:#075E54;">${m.name} ${m.dev?'👑':''} (${m.uid})</small><br>${m.text}
      </div>`).join("");
    box.scrollTop = box.scrollHeight;
  } catch (_) {}
}
async function sendMsg() {
  const inp = document.getElementById("chat-inp"); if (!inp || !inp.value.trim()) return;
  let uname = getUserName();
  if (!uname) { uname = prompt("اكتب اسمك أولاً:"); if (!uname) return; localStorage.setItem("user_name", uname.trim()); }
  const txt = inp.value.trim(); inp.value = "";
  await fetch(`${DB_URL}/chats/${activeRoom}.json`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ uid: getMyCode(), name: uname, dev: isDev(), text: txt })
  });
  changePts(2); loadChat();
}
window.addEventListener("DOMContentLoaded", () => { initChat(); renderPointsPage(); setInterval(() => { if(document.getElementById("chat-sec")?.style.display==="block") loadChat(); }, 4000); });
if (document.readyState !== "loading") { initChat(); renderPointsPage(); }

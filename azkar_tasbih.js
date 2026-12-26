(function(){
  const st = document.createElement("style");
  st.textContent = `.tasbih-ring{width:185px;height:185px;border-radius:50%;margin:14px auto;background:radial-gradient(circle at 30% 30%,#00897b,#00332c);border:4px solid #ffd54f;box-shadow:0 0 22px rgba(255,213,79,.35);display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;user-select:none}.tasbih-ring:active{transform:scale(.93)}`;
  document.head.appendChild(st);
  let sndOn = true, ctx = null;
  function beep(){if(!sndOn)return;try{if(!ctx)ctx=new(window.AudioContext||window.webkitAudioContext)();const o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";o.frequency.setValueAtTime(640,ctx.currentTime);o.frequency.exponentialRampToValueAtTime(190,ctx.currentTime+.045);g.gain.setValueAtTime(.25,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.045);o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.05)}catch(_){}}
  const list=["سُبْحَانَ اللَّهِ","الْحَمْدُ لِلَّهِ","اللَّهُ أَكْبَرُ","أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ","لَا إِلَهَ إِلَّا اللَّهُ","اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ"];
  let idx=0,cnt=parseInt(localStorage.getItem("t_cnt")||"0",10),tot=parseInt(localStorage.getItem("t_tot")||"0",10);
  window.doTasbih=function(){cnt++;tot++;localStorage.setItem("t_cnt",cnt);localStorage.setItem("t_tot",tot);beep();if(navigator.vibrate)navigator.vibrate(35);const c=document.getElementById("ts-cnt"),t=document.getElementById("ts-tot");if(c)c.innerText=cnt;if(t)t.innerText=tot;if(cnt%33===0){let p=parseInt(localStorage.getItem("rafeeq_pts")||"0",10)+5;localStorage.setItem("rafeeq_pts",String(p));let b=document.getElementById("top-pts-badge");if(b)b.innerText=p;if(typeof syncScore==="function")syncScore();if(typeof renderPointsPage==="function")renderPointsPage()}};
  window.switchDhikr=function(){idx=(idx+1)%list.length;cnt=0;localStorage.setItem("t_cnt",0);const d=document.getElementById("ts-dhikr"),c=document.getElementById("ts-cnt");if(d)d.innerText=list[idx];if(c)c.innerText=0};
  window.zeroTasbih=function(){cnt=0;localStorage.setItem("t_cnt",0);const c=document.getElementById("ts-cnt");if(c)c.innerText=0};
  window.toggleTsSnd=function(){sndOn=!sndOn;const b=document.getElementById("ts-snd");if(b)b.innerText=sndOn?"🔊 الصوت: يعمل":"🔇 مكتوم"};
  function inject(){
    const navBtn=Array.from(document.querySelectorAll("nav button")).find(b=>(b.innerText||"").includes("الأذكار"));
    if(!navBtn)return;
    const m=(navBtn.getAttribute("onclick")||"").match(/go\(['"]([^'"]+)['"]/);
    const page=m?document.getElementById(m[1]):null;
    if(!page||document.getElementById("royal-tasbih-box"))return;
    const box=document.createElement("div");box.id="royal-tasbih-box";box.className="card";box.style.cssText="text-align:center;border:1.5px solid #ffd54f;margin-bottom:14px;";
    box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><h3 style="color:#ffd54f;margin:0;">📿 السبحة الملكية</h3><button id="ts-snd" onclick="toggleTsSnd()" style="background:rgba(255,213,79,.2);color:#ffd54f;border:1px solid #ffd54f;padding:4px 10px;border-radius:8px;font-size:12px;">🔊 الصوت: يعمل</button></div><div id="ts-dhikr" style="font-size:21px;font-weight:900;color:#fff;background:rgba(0,137,123,.25);padding:10px;border-radius:12px;">${list[0]}</div><div class="tasbih-ring" onclick="doTasbih()"><span id="ts-cnt" style="font-size:46px;font-weight:900;color:#ffd54f;">${cnt}</span><small style="color:#b2dfdb;">اضغط للتسبيح</small></div><p style="color:#ffd54f;font-size:13px;margin:6px 0;">إجمالي تسبيحاتك: <b id="ts-tot">${tot}</b> (+5 نقاط كل 33 تسبيحة)</p><div style="display:flex;gap:8px;"><button onclick="switchDhikr()" style="flex:1;padding:10px;background:#ffd54f;color:#000;border:none;border-radius:10px;font-weight:bold;">🔄 تغيير الذكر</button><button onclick="zeroTasbih()" style="padding:10px 16px;background:#c62828;color:#fff;border:none;border-radius:10px;font-weight:bold;">تصفير</button></div>`;
    page.prepend(box);
  }
  inject();setTimeout(inject,300);
})();

var COORDS=[
[30.7865,31.0004],[30.0444,31.2357],[31.2001,29.9187],
[21.4225,39.8262],[24.5247,39.5692],[25.2048,55.2708]];
function normT(t){var a=t.split(":");return ("0"+a[0]).slice(-2)+":"+("0"+a[1]).slice(-2);}
function calcOffline(c,i){
var m=(i===3||i===4)?"Makkah":(i===5?"MWL":"Egypt");
prayTimes.setMethod(m);
var tz=-new Date().getTimezoneOffset()/60;
var t=prayTimes.getTimes(new Date(),c,tz);
timings={};
timings.Fajr=normT(t.fajr);
timings.Sunrise=normT(t.sunrise);
timings.Dhuhr=normT(t.dhuhr);
timings.Asr=normT(t.asr);
timings.Maghrib=normT(t.maghrib);
timings.Isha=normT(t.isha);
}
function getIdx(lbl){
var s=document.querySelector("select");
if(s){
for(var i=0;i<s.options.length;i++){
if(s.options[i].value===lbl)return i;
}
}
var n=parseInt(lbl,10);
return isNaN(n)?0:n;
}
function loadCity(lbl){
localStorage.setItem("saved_city_lbl",lbl);
var i=getIdx(lbl);
calcOffline(COORDS[i],i);
drawAdhan(lbl);
sendToPhoneAlarm(timings);
}
function loadGPS(){
if(!navigator.geolocation){loadCity(0);return;}
drawAdhan("GPS...");
navigator.geolocation.getCurrentPosition(function(p){
calcOffline([p.coords.latitude,p.coords.longitude],0);
drawAdhan("GPS");
sendToPhoneAlarm(timings);
},function(){
loadCity(localStorage.getItem("saved_city_lbl")||0);
});
}

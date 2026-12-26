(function(){
  const hideWords = ["الصلاة القادمة", "30 سنة مهجورة", "المصحف الشريف", "تلاوات القراء", "تعليم الصلاة", "آية اليوم", "وَإِذَا سَأَلَكَ"];
  function cleanHomeOnly() {
    const home = document.getElementById("home");
    if (!home) return;
    home.querySelectorAll("div").forEach(el => {
      if (el.id === "home" || el.querySelector("[onclick*='points']") || el.innerText.includes("واتساب") || el.innerText.includes("سباق الحسنات")) return;
      const txt = (el.innerText || "").trim();
      if (hideWords.some(w => txt.includes(w))) {
        el.remove();
      }
    });
    home.style.cssText = "padding-bottom: 75px !important; min-height: auto !important;";
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", cleanHomeOnly);
  else cleanHomeOnly();
  setTimeout(cleanHomeOnly, 300);
})();


(function(){
  function cleanLibButtons() {
    document.querySelectorAll("button, .card, .grid-box").forEach(el => {
      const t = (el.innerText || "").trim();
      if (t.length < 40 && (t.includes("خاتمة القرآن") || t.includes("أهمية الصلاة"))) {
        el.style.display = "none";
      }
    });
  }
  cleanLibButtons();
  })();
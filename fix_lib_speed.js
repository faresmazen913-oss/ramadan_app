(function(){
  function getLibArea() {
    const lib = document.getElementById("lib") || document.getElementById("library");
    if (!lib) return null;
    let area = document.getElementById("lib-dynamic-area");
    if (!area) {
      area = document.createElement("div");
      area.id = "lib-dynamic-area";
      area.style.marginTop = "12px";
      lib.appendChild(area);
    }
    return area;
  }

  window.openRichProphets = function() {
    const lib = document.getElementById("lib") || document.getElementById("library");
    if (!lib) return;
    Array.from(lib.children).forEach((ch, idx) => {
      if (idx > 0 && ch.id !== "lib-dynamic-area") ch.style.display = "none";
    });
    const area = getLibArea();
    if (!area || typeof renderRichProphetsList !== "function") return;
    area.style.display = "block";
    const origGet = document.getElementById.bind(document);
    document.getElementById = function(id) {
      if (id === "lib-content" || id === "prophets-list") return area;
      return origGet(id);
    };
    renderRichProphetsList();
    document.getElementById = origGet;
  };

  window.loadProphets = window.openRichProphets;

  document.addEventListener("click", function(e) {
    const el = e.target.closest("button, .card, .grid-box");
    if (!el) return;
    const t = el.innerText || "";
    if (t.includes("30 سنة")) {
      const area = document.getElementById("lib-dynamic-area");
      if (area) area.style.display = "none";
      const lib = document.getElementById("lib") || document.getElementById("library");
      if (lib) Array.from(lib.children).forEach((ch, idx) => { if (idx > 0 && ch.id !== "lib-dynamic-area") ch.style.display = "block"; });
    } else if (t.includes("قصص الأنبياء")) {
      e.preventDefault(); e.stopPropagation();
      openRichProphets();
    }
  }, true);
})();

(function(){
  const origDetail = window.renderRichProphetDetail;
  window.renderRichProphetDetail = function(idx) {
    const area = document.getElementById("lib-dynamic-area");
    if (!area || !origDetail) return;
    const origGet = document.getElementById.bind(document);
    document.getElementById = function(id) {
      if (id === "lib-content" || id === "prophets-list") return area;
      return origGet(id);
    };
    origDetail(idx);
    document.getElementById = origGet;
  };
})();

document.addEventListener("click", function(e) {
  const b = e.target.closest("nav button");
  if (b && (b.innerText || "").includes("المكتبة")) {
    setTimeout(openRichProphets, 60);
  }
}, true);

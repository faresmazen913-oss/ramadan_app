
document.addEventListener("click", function(e) {
  const b = e.target.closest("button");
  if (b && (b.innerText || "").includes("القراء") && typeof loadReciters === "function") {
    setTimeout(loadReciters, 50);
  }
}, true);
if (typeof loadReciters === "function") setTimeout(loadReciters, 400);

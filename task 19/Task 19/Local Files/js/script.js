// Small helper: shows which Tailwind breakpoint is active right now.
(function () {
  if (location.hash === "#no-badge") return;
  var badge = document.createElement("div");
  badge.id = "bp-badge";
  badge.className =
    "fixed bottom-4 left-4 bg-[#0f172a] text-yellow-400 px-3 py-1 text-sm font-bold";
  badge.textContent = "bp: xs";
  document.body.appendChild(badge);

  function current() {
    var w = window.innerWidth;
    if (w >= 1536) return "2xl";
    if (w >= 1280) return "xl";
    if (w >= 1024) return "lg";
    if (w >= 768) return "md";
    if (w >= 640) return "sm";
    return "xs";
  }

  function render() {
    badge.textContent = "bp: " + current();
  }

  window.addEventListener("resize", render);
  render();
})();

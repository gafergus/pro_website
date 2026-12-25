/* Shared Theme (Dark Default + Light Mode) & Global Text-Scale Controller */
(function () {
  var savedTheme = "dark";
  try {
    var t = localStorage.getItem("gf_theme");
    if (t === "light" || t === "dark") savedTheme = t;
  } catch (e) {}
  document.documentElement.setAttribute("data-theme", savedTheme);

  function updateToggleLabel(btn, theme) {
    if (!btn) return;
    btn.textContent = theme === "dark" ? "☀ Light" : "☾ Dark";
    btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var toggleBtn = document.getElementById("theme-toggle");
    var current = document.documentElement.getAttribute("data-theme") || "dark";
    updateToggleLabel(toggleBtn, current);
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        current = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", current);
        updateToggleLabel(toggleBtn, current);
        try { localStorage.setItem("gf_theme", current); } catch (e) {}
      });
    }
  });
})();

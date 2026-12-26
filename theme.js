/* Shared Theme (Dark Default + Light Mode) & First-Visit Animated Line-Art Intro Controller */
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

  function showIntro(cfg, force) {
    if (!cfg || !cfg.img) return;
    var key = "gf_seen_intro_" + (cfg.key || "home");
    var alreadySeen = false;
    try { alreadySeen = localStorage.getItem(key) === "1"; } catch (e) {}
    if (alreadySeen && !force) return;

    var overlay = document.createElement("div");
    overlay.className = "gf-intro-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-label", cfg.title || "Page intro");
    overlay.innerHTML =
      '<div class="gf-intro-frame">' +
        '<img class="gf-intro-img" src="' + cfg.img + '" alt="' + (cfg.alt || cfg.title || "Line art intro") + '" />' +
        '<div class="gf-intro-sweep"></div>' +
      '</div>' +
      '<div class="gf-intro-caption">' +
        '<h2>' + (cfg.title || "") + '</h2>' +
        '<p>' + (cfg.subtitle || "") + '</p>' +
        '<div class="gf-intro-line"></div>' +
        '<button type="button" class="gf-intro-skip">Skip</button>' +
      '</div>';

    document.body.appendChild(overlay);
    try { localStorage.setItem(key, "1"); } catch (e) {}

    var closed = false;
    function dismiss() {
      if (closed) return;
      closed = true;
      overlay.classList.add("leaving");
      setTimeout(function () {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      }, 680);
    }

    var timer = setTimeout(dismiss, 2700);
    overlay.addEventListener("click", function () { clearTimeout(timer); dismiss(); });
    document.addEventListener("keydown", function onEsc(ev) {
      if (ev.key === "Escape") {
        clearTimeout(timer);
        dismiss();
        document.removeEventListener("keydown", onEsc);
      }
    });
  }

  window.GF_PLAY_INTRO = function () {
    if (window.GF_INTRO_CONFIG) showIntro(window.GF_INTRO_CONFIG, true);
  };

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

    if (window.GF_INTRO_CONFIG) {
      if (window.GF_INTRO_CONFIG.img && !document.querySelector(".gf-page-bg")) {
        var bg = document.createElement("div");
        bg.className = "gf-page-bg";
        bg.setAttribute("aria-hidden", "true");
        bg.style.backgroundImage = 'url("' + window.GF_INTRO_CONFIG.img + '")';
        if (window.GF_INTRO_CONFIG.bgPosition) bg.style.backgroundPosition = window.GF_INTRO_CONFIG.bgPosition;
        if (window.GF_INTRO_CONFIG.bgSize) bg.style.backgroundSize = window.GF_INTRO_CONFIG.bgSize;
        if (window.GF_INTRO_CONFIG.bgOpacity) bg.style.opacity = window.GF_INTRO_CONFIG.bgOpacity;
        document.body.insertBefore(bg, document.body.firstChild);
      }
      showIntro(window.GF_INTRO_CONFIG, false);
    }
  });
})();

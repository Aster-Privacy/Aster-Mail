(function () {
  try {
    var LIGHT_BG = "#f5f5f5";
    var pref = null;

    try {
      pref = localStorage.getItem("astermail_theme");
    } catch (e) {}

    var system_is_dark =
      !window.matchMedia ||
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    var is_dark =
      pref === "light" ? false : pref !== "system" || system_is_dark;

    var DARK_DEFAULT = { bg: "#0a0a0a", border: "#2a2a2a", text: "#a1a1aa" };
    var THEME_COLORS = {
      purple: { bg: "#120e1a", border: "#2c2238", text: "#b39ecf" },
      green: { bg: "#0a1712", border: "#1e3a2d", text: "#9ecfb5" },
      rose: { bg: "#1a0d10", border: "#3a1f28", text: "#cf9eae" },
      orange: { bg: "#1a120a", border: "#3a2a17", text: "#d1ab7f" },
      teal: { bg: "#0a1717", border: "#1e3939", text: "#9ccec8" },
      indigo: { bg: "#131325", border: "#26283f", text: "#a5a8d9" },
      amber: { bg: "#171207", border: "#362a10", text: "#d4bd82" },
      cyan: { bg: "#07161a", border: "#163038", text: "#8fd0dd" },
      slate: { bg: "#101114", border: "#24272c", text: "#a8b0bb" },
      "aster-blue": { bg: "#0a1420", border: "#1f3350", text: "#9fc0e8" },
      lime: { bg: "#121607", border: "#2a3610", text: "#bdd482" },
      fuchsia: { bg: "#1a0c1a", border: "#3a1c34", text: "#cf94c1" },
      emerald: { bg: "#071510", border: "#1e4d31", text: "#8dd4a8" },
      pink: { bg: "#1a0a14", border: "#4d2140", text: "#d491ba" },
      black: { bg: "#000000", border: "#262626", text: "#a3a3a3" },
    };

    var color_theme = null;
    var cached_prefs = null;

    try {
      cached_prefs = JSON.parse(
        localStorage.getItem("aster_preferences_cache") || "null",
      );
    } catch (e) {}

    if (cached_prefs && typeof cached_prefs === "object") {
      color_theme = cached_prefs.color_theme;
    }

    var text_size = cached_prefs;
    if (!text_size) {
      try {
        text_size = JSON.parse(
          localStorage.getItem("aster_text_size") || "null",
        );
      } catch (e) {}
    }

    if (text_size && typeof text_size === "object") {
      var legacy_sizes = { small: 14, default: 15, large: 17, extra_large: 19 };
      var raw_size = text_size.font_size_scale;
      var font_px = 15;
      if (typeof raw_size === "number" && isFinite(raw_size)) {
        font_px = Math.min(22, Math.max(12, Math.round(raw_size)));
      } else if (typeof raw_size === "string" && legacy_sizes[raw_size]) {
        font_px = legacy_sizes[raw_size];
      }
      document.documentElement.style.setProperty(
        "--font-scale",
        String(font_px / 15),
      );
      if (text_size.compact_mode === true) {
        document.documentElement.classList.add("compact-mode");
      }
    }

    if (color_theme && THEME_COLORS[color_theme]) {
      document.documentElement.classList.add("theme-" + color_theme);
    }

    if (is_dark) {
      document.documentElement.classList.add("dark");
      document.documentElement.style.setProperty("color-scheme", "dark");

      var colors = (color_theme && THEME_COLORS[color_theme]) || DARK_DEFAULT;

      var root_style = document.documentElement.style;
      root_style.setProperty("--bg-secondary", colors.bg);
      root_style.setProperty("--border-secondary", colors.border);
      root_style.setProperty("--text-tertiary", colors.text);
      root_style.backgroundColor = colors.bg;

      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", colors.bg);
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.style.setProperty("color-scheme", "light");
      document.documentElement.style.setProperty("--bg-secondary", LIGHT_BG);
      document.documentElement.style.backgroundColor = LIGHT_BG;

      var light_meta = document.querySelector('meta[name="theme-color"]');
      if (light_meta) light_meta.setAttribute("content", LIGHT_BG);
    }
  } catch (e) {}
})();

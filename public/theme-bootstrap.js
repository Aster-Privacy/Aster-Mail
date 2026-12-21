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
      purple: { bg: "#120e1a", border: "#2c2238", text: "#b39ecf", muted: "#9b89b2", accent: "#a855f7" },
      green: { bg: "#0a1712", border: "#1e3a2d", text: "#9ecfb5", muted: "#85ad98", accent: "#22c55e" },
      rose: { bg: "#1a0d10", border: "#3a1f28", text: "#cf9eae", muted: "#b28996", accent: "#f43f5e" },
      orange: { bg: "#1a120a", border: "#3a2a17", text: "#d1ab7f", muted: "#b99972", accent: "#f97316" },
      teal: { bg: "#0a1717", border: "#1e3939", text: "#9ccec8", muted: "#85ada7", accent: "#14b88a" },
      indigo: { bg: "#131325", border: "#26283f", text: "#a5a8d9", muted: "#9396c4", accent: "#6366f1" },
      amber: { bg: "#171207", border: "#362a10", text: "#d4bd82", muted: "#ac9864", accent: "#f5be0b" },
      cyan: { bg: "#07161a", border: "#163038", text: "#8fd0dd", muted: "#76abb6", accent: "#068fd4" },
      slate: { bg: "#101114", border: "#24272c", text: "#a8b0bb", muted: "#9098a4", accent: "#64748b" },
      "aster-blue": { bg: "#0a1420", border: "#1f3350", text: "#9fc0e8", muted: "#89a8d0", accent: "#3b82f6" },
      lime: { bg: "#121607", border: "#2a3610", text: "#bdd482", muted: "#98aa62", accent: "#84cc16" },
      fuchsia: { bg: "#1a0c1a", border: "#3a1c34", text: "#cf94c1", muted: "#b985a8", accent: "#cd1fd6" },
      emerald: { bg: "#071510", border: "#1e4d31", text: "#8dd4a8", muted: "#6caf86", accent: "#31d926" },
      pink: { bg: "#1a0a14", border: "#4d2140", text: "#d491ba", muted: "#bf80a8", accent: "#e0399d" },
      black: { bg: "#000000", border: "#262626", text: "#a3a3a3", muted: "#909090", accent: "#f4f4f5" },
    };

    var color_theme = null;
    var cached_prefs = null;

    var account_id = null;

    try {
      var binding = JSON.parse(
        sessionStorage.getItem("aster_tab_account") || "null",
      );
      if (binding && /^[A-Za-z0-9_-]{1,128}$/.test(binding.id)) {
        account_id = binding.id;
      }
    } catch (e) {}

    try {
      cached_prefs = JSON.parse(
        (account_id &&
          localStorage.getItem("aster_preferences_cache:" + account_id)) ||
          localStorage.getItem("aster_preferences_cache") ||
          "null",
      );
    } catch (e) {}

    if (cached_prefs && typeof cached_prefs === "object") {
      color_theme =
        cached_prefs.theme_sync_enabled_web === false
          ? cached_prefs.color_theme_web || cached_prefs.color_theme
          : cached_prefs.color_theme;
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

    var boot = null;

    try {
      boot = JSON.parse(localStorage.getItem("astermail_boot_colors") || "null");
    } catch (e) {}

    if (!boot || boot.dark !== is_dark) {
      var known = is_dark && color_theme && THEME_COLORS[color_theme];
      boot = known
        ? { muted: known.muted, accent: known.accent }
        : null;
    }

    if (boot) {
      ["text", "muted", "accent", "surface"].forEach(function (name) {
        if (boot[name]) {
          document.documentElement.style.setProperty(
            "--boot-cache-" + name,
            boot[name],
          );
        }
      });
    }

    if (is_dark) {
      document.documentElement.classList.add("dark");
      document.documentElement.style.setProperty("color-scheme", "dark");

      var colors = (color_theme && THEME_COLORS[color_theme]) || DARK_DEFAULT;
      if (boot && boot.bg) colors = { bg: boot.bg, border: colors.border, text: colors.text };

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

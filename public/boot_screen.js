(function () {
  var STRINGS = {
    en: {
      loading: "Loading",
      stuck: "This is taking longer than usual",
      failed_title: "Aster Mail couldn't load",
      failed_text: "Check your connection, then try again.",
      try_again: "Try again",
      clear_cache: "Clear cache and reload",
      privacy: "Privacy",
      terms: "Terms",
      legal: "Legal",
    },
    ar: {
      loading: "جارٍ التحميل",
      stuck: "هذا يستغرق وقتاً أطول من المعتاد",
      failed_title: "تعذّر تحميل Aster Mail",
      failed_text: "تحقق من اتصالك، ثم حاول مرة أخرى.",
      try_again: "إعادة المحاولة",
      clear_cache: "مسح ذاكرة التخزين المؤقت وإعادة التحميل",
      privacy: "الخصوصية",
      terms: "الشروط",
      legal: "قانوني",
    },
    de: {
      loading: "Laden",
      stuck: "Das dauert länger als gewöhnlich",
      failed_title: "Aster Mail konnte nicht geladen werden",
      failed_text: "Prüfe deine Verbindung und versuche es dann erneut.",
      try_again: "Erneut versuchen",
      clear_cache: "Cache leeren und neu laden",
      privacy: "Datenschutz",
      terms: "Bedingungen",
      legal: "Rechtliches",
    },
    es: {
      loading: "Cargando",
      stuck: "Esto está tardando más de lo habitual",
      failed_title: "No se pudo cargar Aster Mail",
      failed_text: "Comprueba tu conexión y vuelve a intentarlo.",
      try_again: "Inténtalo de nuevo",
      clear_cache: "Borrar caché y recargar",
      privacy: "Privacidad",
      terms: "Términos",
      legal: "Legal",
    },
    fr: {
      loading: "Chargement",
      stuck: "Cela prend plus de temps que d'habitude",
      failed_title: "Impossible de charger Aster Mail",
      failed_text: "Vérifiez votre connexion, puis réessayez.",
      try_again: "Réessayer",
      clear_cache: "Vider le cache et recharger",
      privacy: "Confidentialité",
      terms: "Conditions",
      legal: "Mentions légales",
    },
    hi: {
      loading: "लोड हो रहा है",
      stuck: "इसमें सामान्य से ज़्यादा समय लग रहा है",
      failed_title: "Aster Mail लोड नहीं हो सका",
      failed_text: "अपना कनेक्शन जांचें, फिर से कोशिश करें।",
      try_again: "फिर से कोशिश करें",
      clear_cache: "कैश साफ़ करें और फिर से लोड करें",
      privacy: "गोपनीयता",
      terms: "शर्तें",
      legal: "कानूनी",
    },
    id: {
      loading: "Memuat",
      stuck: "Proses ini memakan waktu lebih lama dari biasanya",
      failed_title: "Aster Mail tidak dapat dimuat",
      failed_text: "Periksa koneksi Anda, lalu coba lagi.",
      try_again: "Coba lagi",
      clear_cache: "Hapus cache dan muat ulang",
      privacy: "Privasi",
      terms: "Ketentuan",
      legal: "Hukum",
    },
    it: {
      loading: "Caricamento",
      stuck: "Questo sta richiedendo più tempo del solito",
      failed_title: "Impossibile caricare Aster Mail",
      failed_text: "Controlla la connessione e riprova.",
      try_again: "Riprova",
      clear_cache: "Svuota la cache e ricarica",
      privacy: "Privacy",
      terms: "Termini",
      legal: "Note legali",
    },
    ja: {
      loading: "読み込み中",
      stuck: "通常より時間がかかっています",
      failed_title: "Aster Mail を読み込めませんでした",
      failed_text: "接続を確認して、もう一度お試しください。",
      try_again: "もう一度試す",
      clear_cache: "キャッシュを消去して再読み込み",
      privacy: "プライバシー",
      terms: "利用規約",
      legal: "法的情報",
    },
    ko: {
      loading: "로딩 중",
      stuck: "평소보다 오래 걸리고 있습니다",
      failed_title: "Aster Mail을 불러오지 못했습니다",
      failed_text: "연결을 확인한 후 다시 시도하세요.",
      try_again: "다시 시도",
      clear_cache: "캐시 지우고 다시 불러오기",
      privacy: "개인정보",
      terms: "약관",
      legal: "법적 고지",
    },
    nl: {
      loading: "Laden",
      stuck: "Dit duurt langer dan gebruikelijk",
      failed_title: "Aster Mail kan niet worden geladen",
      failed_text: "Controleer je verbinding en probeer het opnieuw.",
      try_again: "Opnieuw proberen",
      clear_cache: "Cache wissen en opnieuw laden",
      privacy: "Privacy",
      terms: "Voorwaarden",
      legal: "Juridisch",
    },
    pl: {
      loading: "Ładowanie",
      stuck: "To trwa dłużej niż zwykle",
      failed_title: "Nie udało się wczytać Aster Mail",
      failed_text: "Sprawdź połączenie i spróbuj ponownie.",
      try_again: "Spróbuj ponownie",
      clear_cache: "Wyczyść pamięć podręczną i wczytaj ponownie",
      privacy: "Prywatność",
      terms: "Warunki",
      legal: "Informacje prawne",
    },
    pt: {
      loading: "A carregar",
      stuck: "Isto está a demorar mais do que o normal",
      failed_title: "Não foi possível carregar o Aster Mail",
      failed_text: "Verifique a ligação e tente novamente.",
      try_again: "Tentar novamente",
      clear_cache: "Limpar a cache e recarregar",
      privacy: "Privacidade",
      terms: "Termos",
      legal: "Jurídico",
    },
    "pt-BR": {
      loading: "Carregando",
      stuck: "Isso está demorando mais que o normal",
      failed_title: "Não foi possível carregar o Aster Mail",
      failed_text: "Verifique sua conexão e tente novamente.",
      try_again: "Tentar novamente",
      clear_cache: "Limpar cache e recarregar",
      privacy: "Privacidade",
      terms: "Termos",
      legal: "Jurídico",
    },
    ru: {
      loading: "Загрузка",
      stuck: "Это занимает больше времени, чем обычно",
      failed_title: "Не удалось загрузить Aster Mail",
      failed_text: "Проверьте подключение и повторите попытку.",
      try_again: "Повторить попытку",
      clear_cache: "Очистить кэш и перезагрузить",
      privacy: "Конфиденциальность",
      terms: "Условия",
      legal: "Правовая информация",
    },
    tr: {
      loading: "Yükleniyor",
      stuck: "Bu her zamankinden uzun sürüyor",
      failed_title: "Aster Mail yüklenemedi",
      failed_text: "Bağlantınızı kontrol edin ve tekrar deneyin.",
      try_again: "Tekrar dene",
      clear_cache: "Önbelleği temizle ve yeniden yükle",
      privacy: "Gizlilik",
      terms: "Koşullar",
      legal: "Yasal",
    },
    "zh-CN": {
      loading: "加载中",
      stuck: "加载时间比平时长",
      failed_title: "无法加载 Aster Mail",
      failed_text: "请检查网络连接，然后重试。",
      try_again: "重试",
      clear_cache: "清除缓存并重新加载",
      privacy: "隐私",
      terms: "条款",
      legal: "法律信息",
    },
    "zh-TW": {
      loading: "載入中",
      stuck: "載入時間比平時長",
      failed_title: "無法載入 Aster Mail",
      failed_text: "請檢查網路連線，然後重試。",
      try_again: "重試",
      clear_cache: "清除快取並重新載入",
      privacy: "隱私",
      terms: "條款",
      legal: "法律資訊",
    },
  };
  var SLOW_AFTER_MS = 8000;
  var STALLED_AFTER_MS = 20000;
  var LANGUAGE_KEY = "astermail_language";
  var RELOAD_COUNT_KEY = "aster_reload_click_count";
  var CLEAR_CACHE_AFTER_CLICKS = 3;

  var loader = document.getElementById("initial-loader");

  if (!loader) return;

  function read_local(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function pick_language() {
    var stored = read_local(LANGUAGE_KEY);

    if (stored && STRINGS[stored]) return stored;

    var browser = String(navigator.language || "en")
      .toLowerCase()
      .replace("_", "-");
    var primary = browser.split("-")[0];

    if (STRINGS[browser]) return browser;
    if (browser.indexOf("zh") === 0) {
      if (
        browser === "zh-tw" ||
        browser === "zh-hk" ||
        browser === "zh-mo" ||
        browser.indexOf("hant") >= 0
      ) {
        return "zh-TW";
      }
      return "zh-CN";
    }
    if (browser.indexOf("pt") === 0) {
      return browser.indexOf("br") >= 0 ? "pt-BR" : "pt";
    }

    return STRINGS[primary] ? primary : "en";
  }

  function apply_strings(language) {
    var strings = STRINGS[language] || STRINGS.en;
    var texts = loader.querySelectorAll("[data-boot-text]");
    var labels = loader.querySelectorAll("[data-boot-label]");
    var i;

    for (i = 0; i < texts.length; i++) {
      var text = strings[texts[i].getAttribute("data-boot-text")];

      if (text) texts[i].textContent = text;
    }

    for (i = 0; i < labels.length; i++) {
      var label = strings[labels[i].getAttribute("data-boot-label")];

      if (label) labels[i].setAttribute("aria-label", label);
    }

    loader.setAttribute("lang", language);
    loader.setAttribute("dir", language === "ar" ? "rtl" : "ltr");
  }

  function set_state(state) {
    if (loader.getAttribute("data-boot-state") === "failed") return;

    loader.setAttribute("data-boot-state", state);
    if (state === "failed") loader.setAttribute("aria-busy", "false");
  }

  function root_is_empty() {
    var root = document.getElementById("root");

    return !root || root.childElementCount === 0;
  }

  var boot_retry_timer = null;
  var BOOT_RETRY_KEY = "aster_boot_resource_retry";

  function retry_boot_resource() {
    if (boot_retry_timer !== null) return;
    try {
      if (sessionStorage.getItem(BOOT_RETRY_KEY) === "1") {
        set_state("failed");
        return;
      }
      sessionStorage.setItem(BOOT_RETRY_KEY, "1");
    } catch (_) {
      set_state("failed");
      return;
    }
    boot_retry_timer = window.setTimeout(function () {
      if (document.getElementById("initial-loader") && root_is_empty()) {
        location.reload();
      }
    }, 500);
  }

  function is_startup_crash(event) {
    if (!event.error) return false;

    return (
      !event.filename ||
      event.filename.indexOf(window.location.origin + "/") === 0
    );
  }

  function on_boot_error(event) {
    if (!document.getElementById("initial-loader")) return;
    if (loader.hasAttribute("data-boot-app")) return;

    var target = event.target;

    if (target && target !== window && target.tagName) {
      var is_script = target.tagName === "SCRIPT";
      var is_style =
        target.tagName === "LINK" &&
        /stylesheet|modulepreload/.test(target.rel || "");

      if ((is_script || is_style) && root_is_empty()) retry_boot_resource();

      return;
    }

    if (is_startup_crash(event) && root_is_empty()) set_state("failed");
  }

  function clear_caches() {
    return Promise.resolve()
      .then(function () {
        if (!window.caches || !caches.keys) return;

        return caches.keys().then(function (keys) {
          return Promise.all(
            keys.map(function (key) {
              return caches.delete(key);
            }),
          );
        });
      })
      .then(function () {
        var workers = navigator.serviceWorker;

        if (!workers || !workers.getRegistrations) return;

        return workers.getRegistrations().then(function (registrations) {
          return Promise.all(
            registrations.map(function (registration) {
              return registration.unregister();
            }),
          );
        });
      })
      .catch(function () {});
  }

  function try_again() {
    var count = 1;

    try {
      count =
        Number(window.sessionStorage.getItem(RELOAD_COUNT_KEY) || "0") + 1;
      window.sessionStorage.setItem(RELOAD_COUNT_KEY, String(count));
    } catch (e) {}

    if (count < CLEAR_CACHE_AFTER_CLICKS) {
      window.location.reload();

      return;
    }

    try {
      window.sessionStorage.removeItem(RELOAD_COUNT_KEY);
    } catch (e) {}
    clear_caches().then(function () {
      window.location.reload();
    });
  }

  function open_in_desktop_browser(event) {
    var target = event.target;
    var link = target && target.closest ? target.closest("a[href]") : null;
    var desktop = window.__TAURI_INTERNALS__;

    if (!link || !desktop || typeof desktop.invoke !== "function") return;

    event.preventDefault();
    Promise.resolve(
      desktop.invoke("open_external_url", { url: link.href }),
    ).catch(function () {});
  }

  function on_click(event) {
    var target = event.target;

    if (target && target.closest && target.closest(".boot_retry")) {
      try_again();

      return;
    }

    if (target && target.closest && target.closest(".boot_clear")) {
      clear_caches().then(function () {
        window.location.reload();
      });

      return;
    }

    open_in_desktop_browser(event);
  }

  function show_product_lockup() {
    if (!/^(\/u\/\d+)?\/domains(\/|$)/.test(window.location.pathname)) return;

    var lockup = loader.querySelector(".boot_lockup");

    if (!lockup || !lockup.parentNode) return;

    var domains = document.createElement("span");

    domains.className = "boot_lockup boot_lockup_domains";
    domains.setAttribute("role", "img");
    domains.setAttribute("aria-label", "Aster Domains");
    lockup.parentNode.replaceChild(domains, lockup);
  }

  function apply_site_links() {
    if (!/(^|\.)aster\.me$/i.test(location.hostname)) return;

    var links = loader.querySelectorAll('a[href^="https://astermail.org/"]');
    var i;

    for (i = 0; i < links.length; i++) {
      links[i].setAttribute(
        "href",
        links[i]
          .getAttribute("href")
          .replace("https://astermail.org/", "https://aster.me/"),
      );
    }
  }

  apply_strings(pick_language());
  apply_site_links();
  show_product_lockup();

  if (
    window.Capacitor &&
    typeof window.Capacitor.isNativePlatform === "function" &&
    window.Capacitor.isNativePlatform()
  ) {
    loader.setAttribute("data-boot-shell", "native");
  }

  var slow_timer = window.setTimeout(function () {
    set_state("slow");
  }, SLOW_AFTER_MS);
  var stalled_timer = window.setTimeout(function () {
    set_state("stalled");
  }, STALLED_AFTER_MS);

  function sync_visibility() {
    if (document.hidden) loader.setAttribute("data-boot-hidden", "");
    else loader.removeAttribute("data-boot-hidden");
  }

  window.addEventListener("error", on_boot_error, true);
  document.addEventListener("visibilitychange", sync_visibility);
  loader.addEventListener("click", on_click);

  var loader_gone = new MutationObserver(function () {
    if (document.getElementById("initial-loader")) return;

    window.clearTimeout(slow_timer);
    window.clearTimeout(stalled_timer);
    window.clearTimeout(boot_retry_timer);
    try { sessionStorage.removeItem(BOOT_RETRY_KEY); } catch (_) {}
    window.removeEventListener("error", on_boot_error, true);
    document.removeEventListener("visibilitychange", sync_visibility);
    loader_gone.disconnect();
  });

  loader_gone.observe(document.body, { childList: true });
})();

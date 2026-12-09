(function () {
  function reveal() {
    var el = document.getElementById("initial-loader-fallback");

    if (el) el.classList.add("visible");
  }

  function root_is_empty() {
    var root = document.getElementById("root");

    return !root || root.childElementCount === 0;
  }

  function on_boot_error(event) {
    if (!document.getElementById("initial-loader")) return;

    var target = event.target;

    if (target && target !== window && target.tagName) {
      var is_script = target.tagName === "SCRIPT";
      var is_style =
        target.tagName === "LINK" &&
        /stylesheet|modulepreload/.test(target.rel || "");

      if (is_script || is_style) reveal();

      return;
    }

    if (root_is_empty()) reveal();
  }

  var timeout_id = window.setTimeout(reveal, 10000);

  window.addEventListener("error", on_boot_error, true);

  var loader_gone = new MutationObserver(function () {
    if (!document.getElementById("initial-loader")) {
      window.clearTimeout(timeout_id);
      window.removeEventListener("error", on_boot_error, true);
      loader_gone.disconnect();
    }
  });

  loader_gone.observe(document.body, { childList: true });

  document.addEventListener("click", function (event) {
    var target = event.target;

    if (target && target.id === "initial-loader-reload") {
      window.location.reload();
    }

    if (target && target.id === "initial-loader-hard-reset") {
      Promise.resolve()
        .then(function () {
          if (window.caches && caches.keys) {
            return caches.keys().then(function (keys) {
              return Promise.all(
                keys.map(function (key) {
                  return caches.delete(key);
                }),
              );
            });
          }
        })
        .then(function () {
          if (
            navigator.serviceWorker &&
            navigator.serviceWorker.getRegistrations
          ) {
            return navigator.serviceWorker
              .getRegistrations()
              .then(function (regs) {
                return Promise.all(
                  regs.map(function (reg) {
                    return reg.unregister();
                  }),
                );
              });
          }
        })
        .catch(function () {})
        .then(function () {
          window.location.reload();
        });
    }
  });
})();

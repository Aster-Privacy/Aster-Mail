//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the AGPLv3 as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// AGPLv3 for more details.
//
// You should have received a copy of the AGPLv3
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { IconButtonTooltips } from "@/components/common/icon_button_tooltips";
import { Suspense, useSyncExternalStore } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, HashRouter } from "react-router-dom";

import { evict_stale_favicons } from "@/lib/favicon_cache_db";
import UnsupportedBrowserPage from "@/pages/unsupported_browser";
import { Provider } from "@/provider";
import { AccountChooser } from "@/components/auth/account_chooser";
import {
  is_account_choice_required,
  subscribe_tab_account,
} from "@/lib/tab_account";
import { FullPageLoader } from "@/components/common/full_page_loader";
import { LoadingToastHost } from "@/components/common/loading_toast_host";
import { ErrorBoundary } from "@/components/ui/error_boundary";
import {
  initialize_capacitor,
  hide_splash,
  is_native_platform,
} from "@/native/capacitor_bridge";
import { recover_fallback_sends } from "@/services/send_queue";
import { initialize_offline_queue } from "@/native/offline_queue";
import {
  start_version_check,
  version_check_blocking,
} from "@/lib/version_check";
import {
  error_message_of,
  is_chunk_load_error,
  trigger_chunk_recovery,
} from "@/lib/chunk_recovery";
import { show_self_xss_warning } from "@/lib/security/console_warning";
import { start_input_modality_tracking } from "@/lib/input_modality";
import { start_press_feedback } from "@/lib/press_feedback";
import { install_handoff_renewal_responder } from "@/contexts/auth/sibling_session_handoff";
import {
  install_global_error_reporting,
  report_client_error,
} from "@/services/error_reporter";
import { install_dom_mutation_tolerance } from "@/lib/dom_mutation_tolerance";
import { install_scroll_activity } from "@/lib/scroll_activity";
import { connection_store } from "@/services/routing/connection_store";
import { apply_desktop_content_protection } from "@/native/desktop_content_protection";
import { start_desktop_interface_zoom } from "@/native/desktop_interface_zoom";
import { start_desktop_link_bridge } from "@/native/desktop_link_bridge";
import { start_desktop_oauth_bridge } from "@/native/desktop_oauth_bridge";
import { start_desktop_mailto_bridge } from "@/native/desktop_mailto_bridge";
import { start_desktop_notification_bridge } from "@/native/desktop_notification_bridge";
import { is_any_lockdown_active } from "@/services/lockdown_store";
import {
  compute_is_mobile_experience,
  use_mobile_experience,
} from "@/hooks/use_mobile_experience";
import { preload_initial_language } from "@/lib/i18n/context";
import { start_multi_click_selection_guard } from "@/lib/multi_click_selection";
import { preload_openpgp } from "@/services/crypto/openpgp_loader";
import {
  app_pathname,
  resolve_account_basename,
} from "@/lib/account_index_url";
import { bind_mouse_history_buttons } from "@/lib/mouse_history_buttons";
import "@/styles/fonts.css";
import "@/styles/globals.css";
import "@/styles/mobile.css";

import { kept_across_updates } from "@/lib/app_update_caches";
import { ignore_error } from "@/lib/ignore_error";
import { safe_local_get } from "@/lib/safe_storage";
import { predict_startup_route } from "@/lib/startup_route";
import { watch_device_erase } from "@/lib/device_erase_latch";
import { capture_support_return } from "@/lib/support_return";
import { capture_link_commitment } from "@/lib/device_link_commitment";
import { capture_handoff_grant } from "@/lib/session_handoff/session_handoff_capture";
import { lazy_with_retry } from "@/utils/lazy_with_retry";
import {
  dismiss_boot_loader,
  reveal_boot_fallback,
  when_boot_root_has_content,
} from "@/lib/boot_loader";
import { has_tauri_runtime } from "@/lib/tauri_runtime";

const DesktopApp = lazy_with_retry(() => import("@/App"));
const MobileApp = lazy_with_retry(() => import("@/mobile_app"));

function warm_shell_chunk(): void {
  const load = compute_is_mobile_experience()
    ? () => import("@/mobile_app")
    : () => import("@/App");

  load().catch((caught) => ignore_error("main:warm_shell_chunk", caught));
}

function warm_signed_in_chunks(): void {
  if (!safe_local_get("aster_preferences_cache")) return;

  const load = compute_is_mobile_experience()
    ? () => import("@/pages/mobile/mobile_inbox")
    : () => import("@/pages/index");

  load().catch((caught) => ignore_error("main:warm_signed_in_chunks", caught));
  preload_openpgp();
}

function warm_startup_route_chunk(): void {
  const warm = (load: () => Promise<unknown>) => {
    load().catch((caught) => ignore_error("main:warm_startup_route", caught));
  };

  if (compute_is_mobile_experience()) return;

  const route = predict_startup_route(
    app_pathname(),
    !!safe_local_get("aster_preferences_cache"),
  );

  if (route === "sign_in") {
    warm(() => import("@/pages/sign_in"));
  } else if (route === "register") {
    warm(() => import("@/pages/register"));
  }
}

const browser_supported = typeof window.crypto?.subtle === "object";

if (browser_supported) {
  warm_shell_chunk();
  warm_signed_in_chunks();
}

preload_initial_language();
warm_startup_route_chunk();

start_input_modality_tracking();
start_press_feedback();
start_multi_click_selection_guard();
install_handoff_renewal_responder();
install_scroll_activity();
install_global_error_reporting();
install_dom_mutation_tolerance((kind) =>
  report_client_error({
    feature: "dom_tolerance",
    error_code: kind,
    severity: "warn",
  }),
);
capture_handoff_grant();
capture_support_return();
capture_link_commitment(true);
void import("@/services/crypto/vault_key_recovery")
  .then((module) => {
    module.start_identity_text_recovery();
    module.start_storage_key_recovery();
  })
  .catch((caught) => ignore_error("main", caught));

initialize_capacitor().catch((e) => {
  if (import.meta.env.DEV) console.error(e);
});

if (!is_native_platform()) {
  recover_fallback_sends()
    .catch((caught) => ignore_error("main", caught))
    .finally(() => {
      initialize_offline_queue().catch((caught) =>
        ignore_error("main", caught),
      );
    });
}

const cached_prefs_raw = safe_local_get("aster_preferences_cache");
let low_network_on_startup = false;

try {
  if (cached_prefs_raw) {
    const cached_prefs = JSON.parse(cached_prefs_raw);

    low_network_on_startup = cached_prefs.low_network_mode === true;
  }
} catch (caught) {
  ignore_error("main", caught);
}
if (!low_network_on_startup) {
  start_version_check();
}
if (low_network_on_startup) {
  const style = document.createElement("style");

  style.id = "aster-low-network-fonts";
  style.textContent =
    "*, *::before, *::after { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif !important; }";
  document.head.appendChild(style);
}
show_self_xss_warning();
watch_device_erase((signal) => {
  void import("@/contexts/auth/purge_local_data")
    .then((module) => module.follow_device_erase(signal))
    .catch(() => window.location.replace("/"));
});

connection_store.initialize().catch((caught) => ignore_error("main", caught));

const is_tauri_runtime = has_tauri_runtime();

if (is_tauri_runtime) {
  void import("@tauri-apps/api/core")
    .then(({ invoke }) => {
      void invoke("frontend_ready");
      const cached = Number(safe_local_get("aster_last_unread_badge") || "0");

      if (Number.isFinite(cached) && cached > 0) {
        void invoke("set_unread_badge", { count: Math.floor(cached) }).catch(
          (caught) => ignore_error("main", caught),
        );
      }
    })
    .catch((caught) => ignore_error("main", caught));
  void apply_desktop_content_protection(is_any_lockdown_active());
  void start_desktop_link_bridge();
  void start_desktop_oauth_bridge();
  void start_desktop_mailto_bridge();
  void start_desktop_notification_bridge();
  void start_desktop_interface_zoom();
  void import("@/native/tauri_tray")
    .then(({ sync_close_to_tray, sync_hide_dock_on_close }) =>
      Promise.all([sync_close_to_tray(), sync_hide_dock_on_close()]),
    )
    .catch((caught) => ignore_error("main", caught));
}

if (is_tauri_runtime && "serviceWorker" in navigator) {
  (async () => {
    try {
      const regs = await navigator.serviceWorker.getRegistrations();
      const had_worker = regs.length > 0;

      if (had_worker) {
        await Promise.all(regs.map((r) => r.unregister()));
      }
      if (typeof caches !== "undefined") {
        const keys = await caches.keys();

        await Promise.all(
          keys
            .filter((k) => !kept_across_updates(k))
            .map((k) => caches.delete(k)),
        );
      }
      if (had_worker && !sessionStorage.getItem("aster:sw-flushed")) {
        sessionStorage.setItem("aster:sw-flushed", "1");
        window.location.reload();
      }
    } catch {
      // ignore
    }
  })();
}

window.addEventListener("unhandledrejection", (event) => {
  const message = error_message_of(event.reason);

  if (is_chunk_load_error(message)) {
    event.preventDefault();
    if (!trigger_chunk_recovery()) reveal_boot_fallback();

    return;
  }

  event.preventDefault();
});

window.addEventListener(
  "error",
  (event) => {
    const target = event.target as
      (HTMLElement & { src?: string; href?: string }) | null;

    if (
      target &&
      (target.tagName === "SCRIPT" ||
        target.tagName === "LINK" ||
        target.tagName === "IMG")
    ) {
      const url = target.src || target.href || "";

      if (
        (target.tagName === "SCRIPT" || target.tagName === "LINK") &&
        url.includes("/assets/")
      ) {
        if (!trigger_chunk_recovery()) reveal_boot_fallback();
      }

      return;
    }

    const message = event.message || "";

    if (is_chunk_load_error(message)) {
      if (!trigger_chunk_recovery()) reveal_boot_fallback();
    }
  },
  true,
);

if ("serviceWorker" in navigator && import.meta.env.DEV && !is_tauri_runtime) {
  void (async () => {
    try {
      const regs = await navigator.serviceWorker.getRegistrations();

      if (regs.length === 0) return;

      await Promise.all(regs.map((r) => r.unregister().catch(() => false)));

      if (typeof caches !== "undefined") {
        const keys = await caches.keys();

        await Promise.all(keys.map((k) => caches.delete(k).catch(() => false)));
      }

      window.location.reload();
    } catch (caught) {
      ignore_error("main:dev_sw_reset", caught);
    }
  })();
}

if ("serviceWorker" in navigator && import.meta.env.PROD && !is_tauri_runtime) {
  const legacy_sw_reset = (async (): Promise<boolean> => {
    try {
      let already_reset = false;

      try {
        already_reset = localStorage.getItem("aster_sw_reset_v1") === "1";
      } catch (caught) {
        ignore_error("main:legacy_sw_reset", caught);
      }

      if (already_reset) return true;

      const [regs, cache_keys] = await Promise.all([
        navigator.serviceWorker.getRegistrations(),
        typeof caches !== "undefined" ? caches.keys() : Promise.resolve([]),
      ]);
      const has_legacy_state = regs.length > 0 || cache_keys.length > 0;

      try {
        localStorage.setItem("aster_sw_reset_v1", "1");
      } catch (caught) {
        ignore_error("main:legacy_sw_reset", caught);
      }

      if (!has_legacy_state) return true;

      await Promise.all(regs.map((r) => r.unregister().catch(() => false)));
      await Promise.all(
        cache_keys.map((k) => caches.delete(k).catch(() => false)),
      );

      let already_reloaded = false;

      try {
        already_reloaded =
          sessionStorage.getItem("aster_sw_reset_reloaded") === "1";
      } catch (caught) {
        ignore_error("main:legacy_sw_reset", caught);
      }

      if (already_reloaded) return true;

      try {
        sessionStorage.setItem("aster_sw_reset_reloaded", "1");
      } catch (caught) {
        ignore_error("main:legacy_sw_reset", caught);
      }

      window.location.reload();

      return false;
    } catch {
      return true;
    }
  })();

  window.addEventListener("load", async () => {
    const should_register = await legacy_sw_reset;

    if (!should_register) return;

    try {
      const registration = await navigator.serviceWorker.register("/sw.js", {
        updateViaCache: "none",
      });

      const activate_waiting = (sw: ServiceWorker) => {
        sw.postMessage({ type: "SKIP_WAITING" });
      };

      if (registration.waiting) {
        activate_waiting(registration.waiting);
      }

      registration.addEventListener("updatefound", () => {
        const new_worker = registration.installing;

        if (!new_worker) return;

        new_worker.addEventListener("statechange", () => {
          if (
            new_worker.state === "installed" &&
            navigator.serviceWorker.controller
          ) {
            activate_waiting(new_worker);
          }
        });
      });

      setInterval(
        () => {
          registration
            .update()
            .catch((caught) => ignore_error("main:activate_waiting", caught));
        },
        60 * 60 * 1000,
      );
    } catch (caught) {
      ignore_error("main:legacy_sw_reset", caught);
    }
  });
}

const Router = is_tauri_runtime ? HashRouter : BrowserRouter;
const router_basename = resolve_account_basename();
bind_mouse_history_buttons(window);

function RootShell(): JSX.Element {
  const use_mobile = use_mobile_experience();
  const choice_required = useSyncExternalStore(
    subscribe_tab_account,
    is_account_choice_required,
  );

  if (!browser_supported) return <UnsupportedBrowserPage />;

  if (choice_required) return <AccountChooser />;

  if (use_mobile) {
    return (
      <Suspense fallback={<FullPageLoader />}>
        <MobileApp />
      </Suspense>
    );
  }

  return (
    <Suspense fallback={<FullPageLoader />}>
      <DesktopApp />
    </Suspense>
  );
}

const BOOT_VERSION_CHECK_MARKER = "aster:boot_version_checked_at";
const BOOT_VERSION_CHECK_TTL_MS = 60_000;

async function run_boot_version_check(): Promise<void> {
  if (!import.meta.env.PROD) return;
  if (is_tauri_runtime) return;
  try {
    const last = Number(
      sessionStorage.getItem(BOOT_VERSION_CHECK_MARKER) || "0",
    );

    if (last && Date.now() - last < BOOT_VERSION_CHECK_TTL_MS) return;
  } catch (caught) {
    ignore_error("main:run_boot_version_check", caught);
  }
  try {
    sessionStorage.setItem(BOOT_VERSION_CHECK_MARKER, String(Date.now()));
  } catch (caught) {
    ignore_error("main:run_boot_version_check", caught);
  }

  try {
    await version_check_blocking(1500);
  } catch (caught) {
    ignore_error("main:run_boot_version_check", caught);
  }
}

function mount_app(): void {
  try {
    ReactDOM.createRoot(document.getElementById("root")!).render(
      <Router basename={router_basename}>
        <Provider>
          <ErrorBoundary>
            <RootShell />
            <IconButtonTooltips />
          </ErrorBoundary>
          <LoadingToastHost />
        </Provider>
      </Router>,
    );
  } catch (caught) {
    ignore_error("main:mount_app", caught);
    reveal_boot_fallback();
  }
}

mount_app();
void run_boot_version_check();

setTimeout(() => {
  evict_stale_favicons().catch((caught) =>
    ignore_error("main:mount_app", caught),
  );
}, 3000);

function dismiss_initial_loader() {
  if (typeof document === "undefined") return;
  hide_splash().catch((caught) =>
    ignore_error("main:dismiss_initial_loader", caught),
  );
  dismiss_boot_loader();
}

let loader_dismissed = false;
const dismiss_once = () => {
  if (loader_dismissed) return;
  loader_dismissed = true;
  dismiss_initial_loader();
};

window.addEventListener("astermail:app-ready", dismiss_once, { once: true });

window.addEventListener("astermail:auth-loaded", () => {
  const path = app_pathname();

  if (path.startsWith("/sign-in") || path.startsWith("/register")) {
    dismiss_once();
  }
});

setTimeout(() => when_boot_root_has_content(dismiss_once), 5000);

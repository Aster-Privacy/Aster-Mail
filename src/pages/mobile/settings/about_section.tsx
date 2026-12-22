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
import { useState, useCallback, useEffect, useRef } from "react";
import { InformationCircleIcon } from "@heroicons/react/24/solid";

import { SettingsGroup, SettingsHeader, SettingsRow } from "./shared";

import { use_auth } from "@/contexts/auth_context";
import { use_i18n } from "@/lib/i18n/context";
import {
  read_dev_mode_cache,
  write_dev_mode_cache,
} from "@/lib/dev_mode_cache";
import { show_toast } from "@/components/toast/simple_toast";
import { clear_local_storage_keeping_login_v3_pins } from "@/services/crypto/login_v3";
import { open_external } from "@/utils/open_link";
import { marketing_url } from "@/lib/site_hosts";

function DevInfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between px-4 py-2.5">
      <span className="text-[13px] text-[var(--mobile-text-muted)]">
        {label}
      </span>
      <span className="text-[13px] font-mono text-[var(--mobile-text-primary)] max-w-[60%] truncate text-end">
        {value}
      </span>
    </div>
  );
}

export function AboutSection({
  on_back,
  on_close,
}: {
  on_back: () => void;
  on_close: () => void;
}) {
  const { t } = use_i18n();
  const { user, current_account_id } = use_auth();
  const tap_count_ref = useRef(0);
  const tap_timer_ref = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [dev_mode, set_dev_mode] = useState(
    () => read_dev_mode_cache(current_account_id) ?? false,
  );
  const [dev_loading, set_dev_loading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      const { get_dev_mode } = await import("@/services/api/preferences");
      const { get_vault_from_memory } =
        await import("@/services/crypto/memory_key_store");

      if (cancelled) return;

      const vault = get_vault_from_memory();
      const result = await get_dev_mode(vault);

      if (cancelled) return;

      if (result.data !== null) {
        set_dev_mode(result.data);
        write_dev_mode_cache(current_account_id, result.data);
      }

      set_dev_loading(false);
    };

    load();

    return () => {
      cancelled = true;
    };
  }, [current_account_id]);

  const handle_build_tap = useCallback(async () => {
    if (dev_mode) return;
    tap_count_ref.current += 1;
    if (tap_timer_ref.current) clearTimeout(tap_timer_ref.current);
    if (tap_count_ref.current >= 5) {
      tap_count_ref.current = 0;
      const { save_dev_mode } = await import("@/services/api/preferences");
      const { get_vault_from_memory } =
        await import("@/services/crypto/memory_key_store");
      const vault = get_vault_from_memory();

      if (!vault) return;
      const saved = await save_dev_mode(true, vault);

      if (!saved.data.success) {
        show_toast(t("common.something_went_wrong_try_again"), "error");

        return;
      }
      set_dev_mode(true);
      write_dev_mode_cache(current_account_id, true);
      window.dispatchEvent(
        new CustomEvent("dev-mode-changed", { detail: true }),
      );
      show_toast(t("common.developer_mode_enabled"), "success");
    } else {
      const remaining = 5 - tap_count_ref.current;

      if (tap_count_ref.current >= 3) {
        show_toast(
          t("common.taps_to_developer_mode", { count: remaining }),
          "info",
        );
      }
      tap_timer_ref.current = setTimeout(() => {
        tap_count_ref.current = 0;
      }, 2000);
    }
  }, [dev_mode, current_account_id, t]);

  useEffect(
    () => () => {
      if (tap_timer_ref.current) clearTimeout(tap_timer_ref.current);
    },
    [],
  );

  const handle_disable_dev_mode = useCallback(async () => {
    const { save_dev_mode } = await import("@/services/api/preferences");
    const { get_vault_from_memory } =
      await import("@/services/crypto/memory_key_store");
    const vault = get_vault_from_memory();

    if (!vault) return;
    const saved = await save_dev_mode(false, vault);

    if (!saved.data.success) {
      show_toast(t("common.something_went_wrong_try_again"), "error");

      return;
    }
    set_dev_mode(false);
    write_dev_mode_cache(current_account_id, false);
    window.dispatchEvent(
      new CustomEvent("dev-mode-changed", { detail: false }),
    );
    show_toast(t("common.developer_mode_disabled"), "info");
  }, [current_account_id, t]);

  return (
    <div className="flex h-full flex-col">
      <SettingsHeader
        on_back={on_back}
        on_close={on_close}
        title={t("settings.about")}
      />
      <div className="flex-1 overflow-y-auto pb-8">
        <SettingsGroup>
          <SettingsRow
            icon={<InformationCircleIcon className="h-4 w-4" />}
            label={t("settings.build")}
            on_press={handle_build_tap}
            value={
              dev_mode
                ? `${__APP_VERSION__} (${import.meta.env.MODE})`
                : __APP_VERSION__
            }
          />
        </SettingsGroup>

        <SettingsGroup>
          <SettingsRow
            label={t("auth.privacy_policy")}
            on_press={() => open_external(marketing_url("/privacy"))}
          />
          <SettingsRow
            label={t("auth.terms_of_service")}
            on_press={() => open_external(marketing_url("/terms"))}
          />
        </SettingsGroup>

        {!dev_loading && dev_mode && (
          <>
            <div className="px-4 pt-4 pb-1">
              <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--mobile-text-muted)]">
                {t("common.developer_label")}
              </p>
            </div>
            <SettingsGroup>
              <DevInfoRow
                label={t("common.user_id_label")}
                value={user?.id?.slice(0, 8) ?? "N/A"}
              />
              <DevInfoRow
                label={t("common.platform_label")}
                value={navigator.platform.split(" ")[0]}
              />
              <DevInfoRow
                label={t("common.viewport_label")}
                value={`${window.innerWidth}x${window.innerHeight}`}
              />
              <DevInfoRow
                label={t("common.screen_label")}
                value={`${window.screen.width}x${window.screen.height} @${window.devicePixelRatio}x`}
              />
              <DevInfoRow
                label={t("common.user_agent_label")}
                value={navigator.userAgent.slice(0, 50)}
              />
              <DevInfoRow
                label={t("common.storage_keys")}
                value={`${localStorage.length} local, ${sessionStorage.length} session`}
              />
            </SettingsGroup>
            <div className="px-4 pt-3">
              <button
                className="w-full rounded-xl bg-[var(--mobile-bg-card)] py-3 text-[14px] font-medium text-[var(--mobile-danger)]"
                type="button"
                onClick={handle_disable_dev_mode}
              >
                {t("common.disable_developer_mode")}
              </button>
            </div>
            <div className="px-4 pt-2">
              <button
                className="w-full rounded-xl bg-[var(--mobile-bg-card)] py-3 text-[14px] font-medium text-[var(--mobile-accent)]"
                type="button"
                onClick={() => window.location.reload()}
              >
                {t("settings.force_reload")}
              </button>
            </div>
            <div className="px-4 pt-2">
              <button
                className="w-full rounded-xl bg-[var(--mobile-bg-card)] py-3 text-[14px] font-medium text-[var(--mobile-accent)]"
                type="button"
                onClick={async () => {
                  if ("serviceWorker" in navigator) {
                    const regs =
                      await navigator.serviceWorker.getRegistrations();

                    await Promise.all(regs.map((r) => r.unregister()));
                    show_toast(
                      t("common.service_workers_unregistered"),
                      "success",
                    );
                  }
                }}
              >
                {t("settings.unregister_service_workers")}
              </button>
            </div>
            <div className="px-4 pt-2 pb-4">
              <button
                className="w-full rounded-xl bg-[var(--mobile-bg-card)] py-3 text-[14px] font-medium text-[var(--mobile-danger)]"
                type="button"
                onClick={async () => {
                  clear_local_storage_keeping_login_v3_pins();
                  sessionStorage.clear();
                  if ("caches" in window) {
                    const names = await caches.keys();

                    await Promise.all(names.map((n) => caches.delete(n)));
                  }
                  window.location.reload();
                }}
              >
                {t("settings.clear_cache_reload")}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

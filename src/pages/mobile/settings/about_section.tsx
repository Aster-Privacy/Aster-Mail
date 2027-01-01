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
import { Button, Island, IslandRow } from "@aster/ui";

import { PhoneSettingsPage } from "./phone_page";

import { use_auth } from "@/contexts/auth_context";
import { use_i18n } from "@/lib/i18n/context";
import {
  read_dev_mode_cache,
  write_dev_mode_cache,
} from "@/lib/dev_mode_cache";
import { show_toast } from "@/components/toast/simple_toast";
import { open_external } from "@/utils/open_link";
import { marketing_url } from "@/lib/site_hosts";

export function AboutSection({
  on_back,
  on_close,
}: {
  on_back: () => void;
  on_close: () => void;
}) {
  const { t } = use_i18n();
  const { current_account_id } = use_auth();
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
    <PhoneSettingsPage
      on_back={on_back}
      on_close={on_close}
      section="about"
      title="settings.about"
    >
      <Island>
        <IslandRow
          label={t("settings.build")}
          value={
            dev_mode
              ? `${__APP_VERSION__} (${import.meta.env.MODE})`
              : __APP_VERSION__
          }
          on_press={handle_build_tap}
        />
        <IslandRow
          chevron
          label={t("auth.privacy_policy")}
          on_press={() => open_external(marketing_url("/privacy"))}
        />
        <IslandRow
          chevron
          label={t("auth.terms_of_service")}
          on_press={() => open_external(marketing_url("/terms"))}
        />
      </Island>

      {!dev_loading && dev_mode && (
        <Button
          className="w-full"
          variant="secondary"
          onClick={handle_disable_dev_mode}
        >
          {t("common.disable_developer_mode")}
        </Button>
      )}
    </PhoneSettingsPage>
  );
}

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
import { readable_error } from "@/lib/readable_error";
import { show_upgrade_plans } from "@/stores/upgrade_store";
import type {
  ConnectionMethod,
  ConnectionState,
} from "@/services/routing/types";

import { useState, useEffect, useCallback } from "react";
import { SignalIcon } from "@heroicons/react/24/solid";
import { Island, IslandSection, SelectionMark } from "@aster/ui";

import { cn } from "@/lib/utils";
import { use_i18n } from "@/lib/i18n/context";
import { show_toast } from "@/components/toast/simple_toast";
import { connection_store } from "@/services/routing/connection_store";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import { is_cdn_relay_supported } from "@/services/routing/tor_transport";
import { InfoPopover } from "@/components/ui/info_popover";

interface ConnectionOptionDef {
  value: ConnectionMethod;
  label_key: string;
  info_key: string;
  image: string;
}

const CONNECTION_OPTIONS: ConnectionOptionDef[] = [
  {
    value: "direct",
    label_key: "settings.connection.direct",
    info_key: "settings.connection.direct_description",
    image: "/settings/direct.webp",
  },
  {
    value: "cdn_relay",
    label_key: "settings.connection.cdn_relay",
    info_key: "settings.connection.cdn_relay_description",
    image: "/settings/cdn.webp",
  },
];

export function ConnectionSection() {
  const { t } = use_i18n();
  const [state, set_state] = useState<ConnectionState>(
    connection_store.get_state(),
  );
  const { limits } = use_plan_limits();
  const relay_locked =
    !limits ||
    ![
      "star",
      "nova",
      "supernova",
      "duo",
      "family",
      "family_duo",
      "family_full",
      "pro",
      "business",
    ].includes(limits.plan_code);
  const [is_switching, set_is_switching] = useState(false);

  useEffect(() => {
    const unsubscribe = connection_store.subscribe(set_state);

    return unsubscribe;
  }, []);

  const handle_method_change = useCallback(
    async (method: ConnectionMethod) => {
      if (is_switching) return;
      if (method === "cdn_relay" && relay_locked) {
        if (limits) show_upgrade_plans({ plan_code: "star" });
        return;
      }
      if (method === state.method) return;

      set_is_switching(true);

      try {
        await connection_store.set_method(method);

        if (method === "cdn_relay") {
          await connection_store.fetch_connection_info();

          if (!connection_store.get_cdn_relay_url()) {
            await connection_store.set_method("direct");
            connection_store.set_status(
              "error",
              t("settings.connection.status_error"),
            );
            show_toast(t("settings.connection.status_error"), "error");

            return;
          }

          connection_store.set_status("connected");
          show_toast(t("settings.connection.status_connected"), "success");
        } else {
          connection_store.set_status("disconnected");
          show_toast(t("settings.connection.status_disconnected"), "info");
        }
      } catch (error) {
        const message = readable_error(
          error,
          t("settings.connection.status_error"),
        );

        connection_store.set_status("error", message);
        show_toast(message, "error");
      } finally {
        set_is_switching(false);
      }
    },
    [state.method, is_switching, relay_locked, limits, t],
  );

  return (
    <IslandSection
      bare
      description={t("settings.connection.description")}
      icon={<SignalIcon />}
      title={
        <span className="inline-flex items-center gap-1.5">
          {t("settings.connection.title")}
          <InfoPopover
            description={t("settings.connection.title_info")}
            title={t("settings.connection.title")}
          />
        </span>
      }
    >
      <div className="grid grid-cols-2 gap-3">
        {CONNECTION_OPTIONS.filter(
          (option) => option.value !== "cdn_relay" || is_cdn_relay_supported(),
        ).map((option) => {
          const is_selected = state.method === option.value;
          const is_disabled =
            is_switching || (option.value === "cdn_relay" && !limits);

          const label = t(option.label_key as Parameters<typeof t>[0]);
          const info = t(option.info_key as Parameters<typeof t>[0]);

          return (
            <Island
              key={option.value}
              interactive
              aria-disabled={is_disabled}
              aria-pressed={is_selected}
              className={cn(
                "text-start cursor-pointer",
                is_disabled && "opacity-50 pointer-events-none",
              )}
              role="button"
              tabIndex={is_disabled ? -1 : 0}
              onClick={() => handle_method_change(option.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handle_method_change(option.value);
                }
              }}
            >
              <SelectionMark selected={is_selected} />
              <div className="h-40">
                <img
                  alt=""
                  className="w-full h-full object-cover"
                  draggable={false}
                  loading="lazy"
                  src={option.image}
                />
              </div>

              <div className="flex items-center justify-center gap-1.5 px-3 py-2.5">
                <span className="text-sm font-medium text-txt-primary">
                  {label}
                  {option.value === "cdn_relay" && relay_locked && limits && (
                    <span className="ms-2 text-xs font-medium text-txt-secondary">
                      {t("settings.requires_plan", { plan: "Star" })}
                    </span>
                  )}
                </span>
                <span
                  className="inline-flex items-center leading-none"
                  onClick={(e) => e.stopPropagation()}
                  onKeyDown={(e) => e.stopPropagation()}
                >
                  <InfoPopover description={info} title={label} />
                </span>
              </div>
            </Island>
          );
        })}
      </div>
    </IslandSection>
  );
}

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
import type { KeyserverAddressRow } from "@/components/settings/hooks/use_encryption";
import type { KeyserverPublicationState } from "@/services/api/keys";

import { motion } from "framer-motion";
import { Switch } from "@aster/ui";

import { SettingsGroup, SettingsRow } from "./shared";

import { use_i18n } from "@/lib/i18n/context";
import { ButtonSpinner } from "@/components/ui/spinner";

export function KeyserverPublishGroup({
  address_rows,
  can_publish,
  error,
  is_publishing,
  on_publish,
  on_toggle_address,
  published,
  state,
}: {
  address_rows: KeyserverAddressRow[];
  can_publish: boolean;
  error: string | null;
  is_publishing: boolean;
  on_publish: () => Promise<void>;
  on_toggle_address: (email: string) => void;
  published: boolean | null;
  state: KeyserverPublicationState | null;
}) {
  const { t } = use_i18n();

  const state_label = (value: KeyserverPublicationState | null) => {
    if (value === "published") return t("settings.keyserver_status_published");
    if (value === "failed") return t("settings.keyserver_status_failed");
    if (value === "awaiting_verification") {
      return t("settings.keyserver_status_awaiting");
    }

    return t("settings.keyserver_status_not_published");
  };

  const hint = () => {
    if (state === "awaiting_verification") {
      return t("settings.keyserver_awaiting_hint");
    }
    if (state === "failed") {
      return error
        ? `${t("settings.keyserver_failed_hint")} (${error})`
        : t("settings.keyserver_failed_hint");
    }

    return t("settings.keyserver_permanent_warning");
  };

  return (
    <SettingsGroup title={t("settings.publish_to_keyservers_title")}>
      <SettingsRow
        description={hint()}
        label={t("settings.keyserver_publication_status")}
        value={
          published === null
            ? undefined
            : state_label(published && !state ? "published" : state)
        }
      />
      {address_rows.length > 0 && (
        <SettingsRow
          description={t("settings.keyserver_addresses_hint")}
          label={t("settings.keyserver_addresses_title")}
        />
      )}
      {address_rows.map((row) => (
        <SettingsRow
          key={row.email}
          description={row.state ? state_label(row.state) : undefined}
          label={row.email}
          trailing={
            <Switch
              checked={row.selected}
              disabled={row.disabled || is_publishing}
              onCheckedChange={() => on_toggle_address(row.email)}
            />
          }
        />
      ))}
      <div className="px-4 py-3">
        <motion.button
          className="aster_btn_depth flex w-full items-center justify-center gap-2 rounded-xl py-3 text-[14px] font-semibold text-[var(--accent-fg,#ffffff)] disabled:opacity-50"
          disabled={is_publishing || !can_publish}
          type="button"
          onClick={on_publish}
        >
          {published
            ? t("settings.keyserver_republish_btn")
            : t("settings.keyserver_publish_btn")}
          {is_publishing && <ButtonSpinner />}
        </motion.button>
      </div>
    </SettingsGroup>
  );
}

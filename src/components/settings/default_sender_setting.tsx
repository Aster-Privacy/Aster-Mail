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
import { SectionSpinner } from "@/components/ui/section_spinner";
import mail_logo from "@/assets/app_icons/mail.png?inline";
import { SettingControlRow } from "@aster/ui";
import { useEffect, useMemo, useState } from "react";

import { SelectSetting } from "@/components/settings/behavior_section/shared";
import { use_sender_aliases } from "@/hooks/use_sender_aliases";
import {
  get_preferred_sender_id,
  sender_id_matches,
  set_preferred_sender_id,
  subscribe_preferred_sender,
} from "@/lib/preferred_sender";
import { use_i18n } from "@/lib/i18n/context";

const PRIMARY_ID = "primary";

export function DefaultSenderSetting() {
  const { t } = use_i18n();
  const { sender_options, loading } = use_sender_aliases();
  const [preferred_id, set_preferred_id] = useState<string | null>(() =>
    get_preferred_sender_id(),
  );

  useEffect(() => subscribe_preferred_sender(set_preferred_id), []);

  const options = useMemo(
    () =>
      sender_options.filter(
        (option) =>
          option.is_enabled &&
          option.type !== "ghost" &&
          option.email.trim() !== "",
      ),
    [sender_options],
  );

  const selected = useMemo(() => {
    const preferred = preferred_id
      ? options.find((option) => sender_id_matches(option.id, preferred_id))
      : undefined;

    return (
      preferred ??
      options.find((option) => option.id === PRIMARY_ID) ??
      options[0]
    );
  }, [options, preferred_id]);

  if (loading || options.length < 2 || !selected) {
    return (
      <SettingControlRow
        control={
          <span
            className="default_sender_readonly flex min-w-0 items-center gap-2 rounded-[var(--aster-radius-field)] bg-[var(--aster-field-bg)] px-3 py-2 text-sm font-medium text-txt-primary [overflow-wrap:anywhere]"
            aria-live="polite"
          >
            <span
              aria-hidden="true"
              className="size-4 shrink-0 bg-current text-txt-muted"
              style={{ mask: `url("${mail_logo}") center / contain no-repeat` }}
            />
            {loading ? (
              <SectionSpinner className="w-auto py-0" />
            ) : (
              (selected?.email ?? t("settings.primary_address_label"))
            )}
          </span>
        }
        control_width="auto"
        description={
          loading ? (
            t("settings.default_sender_summary")
          ) : (
            <>
              {t("settings.default_sender_summary")}{" "}
              <span className="block mt-1 text-txt-muted">
                {t("settings.default_sender_no_addresses")}
              </span>
            </>
          )
        }
        label={t("settings.default_sender_title")}
      />
    );
  }

  return (
    <SelectSetting
      description={t("settings.default_sender_summary")}
      info={{
        title: t("settings.default_sender_info_title"),
        description: t("settings.default_sender_info_description"),
      }}
      on_change={(value) => {
        set_preferred_id(value);
        set_preferred_sender_id(value);
      }}
      options={options.map((option) => ({
        value: option.id,
        label: option.email,
      }))}
      title={t("settings.default_sender_title")}
      value={selected.id}
    />
  );
}

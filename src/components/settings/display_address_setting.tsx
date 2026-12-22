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
import { useEffect, useMemo, useState } from "react";
import { IslandRow } from "@aster/ui";

import { Button } from "@/components/ui/button";
import { InfoPopover } from "@/components/ui/info_popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { use_sender_aliases } from "@/hooks/use_sender_aliases";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import { ignore_error } from "@/lib/ignore_error";
import {
  load_display_address_from_server,
  set_display_sender_id,
  use_display_address_state,
} from "@/lib/display_address_preference";
import { sender_id_matches } from "@/lib/preferred_sender";
import { use_i18n } from "@/lib/i18n/context";
import { show_plan_limit_upgrade } from "@/stores/upgrade_store";
import { marketing_url } from "@/lib/site_hosts";

const PRIMARY_ID = "primary";
const DISPLAY_ADDRESS_HELP_URL = marketing_url(
  "/support/articles/settings/display-address",
);
const DISPLAY_ADDRESS_FEATURE_KEY = "has_display_address";
const PLANS_WITH_DISPLAY_ADDRESS: ReadonlySet<string> = new Set([
  "supernova",
  "family",
]);

export function DisplayAddressSetting({
  account_email,
}: {
  account_email: string;
}) {
  const { t } = use_i18n();
  const { sender_options, loading } = use_sender_aliases();
  const { display_sender_id, entitled, loaded } = use_display_address_state();
  const { plan_code, is_loading: plan_loading } = use_plan_limits();
  const [load_failed, set_load_failed] = useState(false);
  const [load_attempt, set_load_attempt] = useState(0);

  useEffect(() => {
    if (loaded) return;
    let cancelled = false;

    set_load_failed(false);
    load_display_address_from_server()
      .then((ok) => {
        if (!cancelled && !ok) set_load_failed(true);
      })
      .catch((caught) => {
        ignore_error(
          "components/settings/display_address_setting:load",
          caught,
        );
        if (!cancelled) set_load_failed(true);
      });

    return () => {
      cancelled = true;
    };
  }, [loaded, load_attempt]);

  const options = useMemo(() => {
    const eligible = sender_options.filter(
      (option) =>
        option.is_enabled &&
        !option.is_catch_all &&
        (option.type === "alias" || option.type === "domain"),
    );

    return [{ id: PRIMARY_ID, email: account_email }, ...eligible];
  }, [sender_options, account_email]);

  const selected = useMemo(() => {
    if (!display_sender_id) return PRIMARY_ID;
    const match = options.find((option) =>
      sender_id_matches(option.id, display_sender_id),
    );

    return match?.id ?? PRIMARY_ID;
  }, [options, display_sender_id]);

  const info = t("settings.display_address_info");
  const title_text = t("settings.display_address_title");
  const title = (
    <span className="inline-flex items-center gap-1.5">
      {title_text}
      <InfoPopover
        description={info}
        learn_more_label={t("common.learn_more")}
        learn_more_url={DISPLAY_ADDRESS_HELP_URL}
        title={title_text}
      />
    </span>
  );

  if (!loaded && load_failed) {
    return (
      <IslandRow
        description={t("errors.load_failed")}
        label={title}
        layout="stacked"
        trailing={
          <Button
            size="sm"
            variant="outline"
            onClick={() => set_load_attempt((attempt) => attempt + 1)}
          >
            {t("common.retry")}
          </Button>
        }
      />
    );
  }

  if (!entitled && (!loaded || (plan_loading && !plan_code))) {
    return (
      <IslandRow
        description={t("settings.display_address_description")}
        label={title}
        layout="stacked"
        trailing={
          <Select disabled value={PRIMARY_ID}>
            <SelectTrigger
              aria-busy="true"
              aria-label={title_text}
              className="w-auto min-w-[220px] max-w-[min(24rem,55vw)]"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={PRIMARY_ID}>{account_email}</SelectItem>
            </SelectContent>
          </Select>
        }
      />
    );
  }

  if (!entitled && plan_code && PLANS_WITH_DISPLAY_ADDRESS.has(plan_code)) {
    return (
      <IslandRow
        description={t("settings.display_address_owner_only")}
        label={title}
        layout="stacked"
      />
    );
  }

  if (!entitled) {
    return (
      <IslandRow
        description={t("settings.display_address_locked_description")}
        label={title}
        layout="stacked"
        trailing={
          <Button
            size="sm"
            variant="depth"
            onClick={() =>
              show_plan_limit_upgrade({
                feature: DISPLAY_ADDRESS_FEATURE_KEY,
                plan_code: "supernova",
              })
            }
          >
            {t("common.upgrade")}
          </Button>
        }
      />
    );
  }

  return (
    <IslandRow
      description={
        options.length > 1
          ? t("settings.display_address_description")
          : t("settings.display_address_no_addresses")
      }
      label={title}
      layout="stacked"
      trailing={
        <Select
          disabled={loading || options.length < 2}
          value={selected}
          onValueChange={(value) =>
            void set_display_sender_id(value === PRIMARY_ID ? null : value)
          }
        >
          <SelectTrigger
            aria-label={title_text}
            className="w-auto min-w-[220px] max-w-[min(24rem,55vw)]"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option.id} value={option.id}>
                {option.email}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      }
    />
  );
}

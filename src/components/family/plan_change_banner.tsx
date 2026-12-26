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
import type { MemberConsentRequest } from "@/services/api/family_org";

import { useEffect, useState } from "react";
import { UserGroupIcon } from "@heroicons/react/24/solid";
import { StatusBanner } from "@aster/ui";

import { pending_plan_changes } from "@/components/settings/billing/family_section/consent_change_text";
import { use_auth } from "@/contexts/auth_context";
import { use_accent_contrast_text } from "@/hooks/use_accent_contrast_text";
import { use_i18n } from "@/lib/i18n/context";
import { ignore_error } from "@/lib/ignore_error";
import { safe_local_get, safe_local_set } from "@/lib/safe_storage";
import { open_settings_target } from "@/lib/settings_links";
import { use_should_reduce_motion } from "@/provider";
import { get_family_group } from "@/services/api/family";
import { list_member_consent_requests } from "@/services/api/family_org";

export const PLAN_CHANGE_DISMISSED_KEY = "aster_plan_change_banner_dismissed";

const RETRY_DELAYS_MS = [30_000, 120_000, 600_000];
const REFRESH_AFTER_MS = 300_000;

async function load_member_requests(): Promise<MemberConsentRequest[]> {
  const group = await get_family_group();

  if (!group.data) {
    if (!group.error || group.code === "NOT_FOUND") return [];
    throw new Error(group.error);
  }
  if (group.data.viewer_role !== "member") return [];

  const response = await list_member_consent_requests();

  if (!Array.isArray(response.data)) {
    throw new Error(response.error ?? "unreadable consent request list");
  }

  return response.data.filter(
    (request) => typeof request === "object" && request !== null,
  );
}

function read_dismissed(): string[] {
  try {
    const stored: unknown = JSON.parse(
      safe_local_get(PLAN_CHANGE_DISMISSED_KEY) ?? "[]",
    );

    return Array.isArray(stored) ? (stored as string[]) : [];
  } catch {
    return [];
  }
}

export function PlanChangeBanner({
  is_suppressed = false,
}: {
  is_suppressed?: boolean;
}) {
  const { t } = use_i18n();
  const { user } = use_auth();
  const reduce_motion = use_should_reduce_motion();
  const contrast_text = use_accent_contrast_text();
  const account_id = user?.id ?? null;
  const [loaded, set_loaded] = useState<{
    account_id: string;
    requests: MemberConsentRequest[];
  } | null>(null);
  const [dismissed, set_dismissed] = useState<string[]>(read_dismissed);

  useEffect(() => {
    if (!account_id || is_suppressed) return;

    let is_active = true;
    let is_loading = false;
    let failures = 0;
    let loaded_at = 0;
    let retry: ReturnType<typeof setTimeout> | undefined;

    const load = async () => {
      if (is_loading) return;
      is_loading = true;
      clearTimeout(retry);
      try {
        const requests = await load_member_requests();

        if (!is_active) return;
        failures = 0;
        loaded_at = Date.now();
        set_dismissed(read_dismissed());
        set_loaded({ account_id, requests });
      } catch (caught) {
        ignore_error("components/family/plan_change_banner:load", caught);
        if (!is_active) return;
        retry = setTimeout(
          () => void load(),
          RETRY_DELAYS_MS[Math.min(failures, RETRY_DELAYS_MS.length - 1)],
        );
        failures += 1;
      } finally {
        is_loading = false;
      }
    };

    const refresh = () => {
      if (Date.now() - loaded_at >= REFRESH_AFTER_MS) void load();
    };

    set_loaded(null);
    void load();
    window.addEventListener("focus", refresh);

    return () => {
      is_active = false;
      clearTimeout(retry);
      window.removeEventListener("focus", refresh);
    };
  }, [account_id, is_suppressed]);

  const pending =
    loaded && loaded.account_id === account_id
      ? pending_plan_changes(t, loaded.requests)
      : [];
  const is_visible =
    !is_suppressed && pending.some((hash) => !dismissed.includes(hash));

  const dismiss = () => {
    safe_local_set(PLAN_CHANGE_DISMISSED_KEY, JSON.stringify(pending));
    set_dismissed(pending);
  };

  return (
    <StatusBanner
      actions={[
        {
          label: t("common.review"),
          on_click: () => open_settings_target({ section: "family" }),
        },
        {
          label: t("common.dismiss"),
          on_click: dismiss,
          emphasis: "secondary",
        },
      ]}
      icon={UserGroupIcon}
      is_visible={is_visible}
      message={t("settings.fam_consent_banner", { count: pending.length })}
      reduce_motion={reduce_motion}
      role="status"
      text_color={contrast_text}
      tone="accent"
      variant="prompt"
    />
  );
}

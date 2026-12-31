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
import { useCallback, useEffect, useState } from "react";
import { UserGroupIcon } from "@heroicons/react/24/solid";
import { IslandDivider, IslandSection, PillButton } from "@aster/ui";

import { MemberRow } from "@/components/settings/billing/family_section/member_row";
import {
  get_family_group,
  type FamilyGroupResponse,
} from "@/services/api/family";
import { use_i18n } from "@/lib/i18n/context";
import { format_bytes } from "@/lib/utils";
import { ignore_error } from "@/lib/ignore_error";

export function FamilyStorageAllocation({
  user_id,
  on_changed,
}: {
  user_id: string;
  on_changed: () => Promise<void>;
}) {
  const { t } = use_i18n();
  const [group, set_group] = useState<FamilyGroupResponse | null>(null);

  const load_group = useCallback(async () => {
    try {
      const response = await get_family_group(true);

      if (!response.error) set_group(response.data ?? null);
    } catch (error) {
      ignore_error(
        "components/settings/storage/family_storage_allocation:load_group",
        error,
      );
    }
  }, []);

  useEffect(() => {
    load_group();
  }, [load_group]);

  const reload = useCallback(async () => {
    await Promise.all([load_group(), on_changed()]);
  }, [load_group, on_changed]);

  const members =
    group?.members.filter((member) => member.status === "active") ?? [];
  const is_owner = members.some(
    (member) => member.user_id === user_id && member.role === "owner",
  );

  if (!group || !is_owner) return null;

  const assigned_bytes =
    members.reduce((sum, m) => sum + m.allocated_storage_bytes, 0) +
    group.pending_invites.reduce(
      (sum, invite) => sum + (invite.allocated_storage_bytes || 0),
      0,
    );
  const unassigned_bytes = Math.max(
    0,
    group.storage_pool_bytes - assigned_bytes,
  );

  return (
    <IslandSection
      icon={<UserGroupIcon />}
      title={t("settings.storage_member_allocation_title")}
    >
      {members.map((member, index) => (
        <div key={member.user_id}>
          {index > 0 && <IslandDivider />}
          <MemberRow
            is_owner_view={true}
            member={member}
            on_reload={reload}
            pool_remaining_bytes={unassigned_bytes}
          />
        </div>
      ))}
      <IslandDivider />
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
        <p className="text-[13px] tabular-nums text-txt-secondary">
          {t("settings.storage_unassigned", {
            size: format_bytes(unassigned_bytes),
          })}
        </p>
        <PillButton
          size="sm"
          type="button"
          variant="tonal"
          onClick={() =>
            window.dispatchEvent(
              new CustomEvent("navigate-settings", { detail: "family" }),
            )
          }
        >
          {t("settings.storage_manage_family")}
        </PillButton>
      </div>
    </IslandSection>
  );
}

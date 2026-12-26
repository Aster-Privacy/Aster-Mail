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
import type { FamilyInvitation } from "@/services/api/family";

import { useCallback, useState } from "react";

import {
  has_known_ending,
  invitation_consequences,
  invitation_message,
} from "./invitation_text";

import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { show_toast } from "@/components/toast/simple_toast";
import {
  use_family_invitations,
  type FamilyInvitationOutcome,
} from "@/hooks/use_family_invitations";
import { use_i18n } from "@/lib/i18n/context";

export function use_invitation_actions(account_id: string | null) {
  const { t } = use_i18n();
  const { invitations, busy_id, accept, decline } =
    use_family_invitations(account_id);
  const [asking_id, set_asking_id] = useState<string | null>(null);
  const asking = invitations.find(
    (item) =>
      item.id === asking_id && item.state === "ready" && has_known_ending(item),
  );

  const report = useCallback(
    (outcome: FamilyInvitationOutcome, invitation: FamilyInvitation) => {
      switch (outcome) {
        case "joined":
          show_toast(
            t("settings.family_invitation_joined", {
              plan: invitation.plan_name ?? "",
            }),
            "success",
          );
          break;
        case "declined":
          show_toast(t("settings.family_invitation_declined"), "success");
          break;
        case "needs_confirmation":
          set_asking_id(invitation.id);
          break;
        case "rule_changed":
          show_toast(t("settings.family_rule_changed"), "info");
          set_asking_id(invitation.id);
          break;
        case "changed":
          show_toast(t("settings.family_invitation_changed"), "info");
          break;
        case "failed":
          show_toast(t("settings.family_invitation_retry"), "error");
          break;
        case "ignored":
          break;
      }
    },
    [t],
  );

  const handle_accept = useCallback(
    async (invitation: FamilyInvitation, was_asked = false) => {
      if (!invitation.id) return;

      if (!has_known_ending(invitation)) {
        report("failed", invitation);

        return;
      }

      const must_ask =
        invitation.needs_confirmation ||
        invitation.require_two_factor ||
        !!invitation.retention_rule;

      if (must_ask && !was_asked) {
        set_asking_id(invitation.id);

        return;
      }

      const confirmed = was_asked && invitation.needs_confirmation;

      report(
        await accept(
          invitation.id,
          confirmed,
          invitation.retention_rule?.version,
          confirmed && !invitation.replaces_plan,
          invitation.ending_plans_key,
        ),
        invitation,
      );
    },
    [accept, report],
  );

  const handle_decline = useCallback(
    async (invitation: FamilyInvitation) => {
      if (!invitation.id) return;
      report(await decline(invitation.id), invitation);
    },
    [decline, report],
  );

  const consequences = asking ? invitation_consequences(t, asking) : [];

  const confirmation = (
    <ConfirmationModal
      confirm_text={t("settings.family_invitation_join")}
      extra_content={
        consequences.length > 1 ? (
          <div className="mt-3 space-y-3 text-[14px] leading-normal text-txt-muted">
            {consequences.slice(1).map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </div>
        ) : undefined
      }
      is_open={asking !== undefined}
      message={
        consequences[0] ?? (asking ? invitation_message(t, asking) : "")
      }
      on_cancel={() => set_asking_id(null)}
      on_confirm={() => {
        set_asking_id(null);
        if (asking) void handle_accept(asking, true);
      }}
      title={t("settings.family_invitation_confirm_title", {
        plan: asking?.plan_name ?? "",
      })}
    />
  );

  return { invitations, busy_id, handle_accept, handle_decline, confirmation };
}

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
import { StatusBanner } from "@aster/ui";

import { invitation_message } from "./invitation_text";
import { use_invitation_actions } from "./use_invitation_actions";

import { use_auth } from "@/contexts/auth/use_auth_hook";
import { use_accent_contrast_text } from "@/hooks/use_accent_contrast_text";
import { use_i18n } from "@/lib/i18n/context";
import { use_should_reduce_motion } from "@/provider";

export function FamilyInvitationBanner({
  is_suppressed = false,
}: {
  is_suppressed?: boolean;
}) {
  const { t } = use_i18n();
  const { is_authenticated, user } = use_auth();
  const reduce_motion = use_should_reduce_motion();
  const contrast_text = use_accent_contrast_text();
  const { invitations, handle_accept, handle_decline, confirmation } =
    use_invitation_actions(is_authenticated ? (user?.id ?? null) : null);
  const invitation = invitations.find((item) => item.state === "ready");

  return (
    <>
      <StatusBanner
        actions={
          invitation
            ? [
                {
                  label: t("settings.family_invitation_accept"),
                  on_click: () => void handle_accept(invitation),
                },
                {
                  label: t("settings.family_invitation_decline"),
                  on_click: () => void handle_decline(invitation),
                  emphasis: "secondary",
                },
              ]
            : []
        }
        is_visible={invitation !== undefined && !is_suppressed}
        message={invitation ? invitation_message(t, invitation) : ""}
        reduce_motion={reduce_motion}
        text_color={contrast_text}
        tone="accent"
        variant="prompt"
      />
      {confirmation}
    </>
  );
}

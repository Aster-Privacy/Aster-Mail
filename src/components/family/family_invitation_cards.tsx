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
import { Island } from "@aster/ui";

import { FamilyInvitationInfo } from "./family_invitation_info";
import {
  invitation_message,
  invitation_obstacle,
  invitation_storage,
} from "./invitation_text";
import { use_invitation_actions } from "./use_invitation_actions";

import { Button } from "@/components/ui/button";
import { use_auth } from "@/contexts/auth/use_auth_hook";
import { use_date_format } from "@/hooks/use_date_format";
import { use_i18n } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

export function FamilyInvitationCards({
  row_class_name = "bg-[var(--aster-island-fill)] px-5 py-4",
  class_name,
}: {
  row_class_name?: string;
  class_name?: string;
}) {
  const { t } = use_i18n();
  const { is_authenticated, user } = use_auth();
  const { format_date } = use_date_format();
  const { invitations, busy_id, handle_accept, handle_decline, confirmation } =
    use_invitation_actions(is_authenticated ? (user?.id ?? null) : null);

  if (invitations.length === 0) return confirmation;

  return (
    <section
      aria-label={t("settings.family_invitations_heading")}
      className={class_name}
    >
      <Island className="grid gap-0.5 overflow-hidden !bg-transparent">
        {invitations.map((invitation) => {
          const obstacle = invitation_obstacle(t, invitation);
          const is_busy = busy_id === invitation.id;
          const details = [
            invitation_storage(t, invitation.allocated_storage_bytes),
            invitation.expires_at
              ? t("settings.family_invite_expires", {
                  date: format_date(new Date(invitation.expires_at)),
                })
              : null,
          ].filter((line) => line !== null);

          return (
            <div key={invitation.id} className={cn("rounded", row_class_name)}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="min-w-0 flex-1 basis-60 space-y-1">
                  <div className="flex items-start gap-1.5">
                    <p className="min-w-0 text-sm font-semibold text-txt-primary [overflow-wrap:anywhere]">
                      {invitation_message(t, invitation)}
                    </p>
                    <span className="flex h-5 flex-shrink-0 items-center">
                      <FamilyInvitationInfo />
                    </span>
                  </div>
                  {details.map((line) => (
                    <p key={line} className="text-sm text-txt-muted">
                      {line}
                    </p>
                  ))}
                  {obstacle && (
                    <p className="text-sm text-txt-secondary [overflow-wrap:anywhere]">
                      {obstacle}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    disabled={busy_id !== null}
                    type="button"
                    variant="outline"
                    onClick={() => void handle_decline(invitation)}
                  >
                    {t("settings.family_invitation_decline")}
                  </Button>
                  {!obstacle && (
                    <Button
                      disabled={busy_id !== null}
                      is_loading={is_busy}
                      type="button"
                      variant="depth"
                      onClick={() => void handle_accept(invitation)}
                    >
                      {t("settings.family_invitation_accept")}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </Island>
      {confirmation}
    </section>
  );
}

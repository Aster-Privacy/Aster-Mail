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
import { useEffect, useRef, useState } from "react";

import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { use_i18n } from "@/lib/i18n/context";
import { set_scheduled_discard_handler } from "@/services/scheduled_discard_prompt";

export function ScheduledDiscardPrompt() {
  const { t } = use_i18n();
  const [is_open, set_is_open] = useState(false);
  const [request, set_request] = useState({ id: 0, subject: "" });
  const answer_ref = useRef<((confirmed: boolean) => void) | null>(null);

  useEffect(() => {
    const remove = set_scheduled_discard_handler(
      (subject) =>
        new Promise<boolean>((resolve) => {
          answer_ref.current = resolve;
          set_request((previous) => ({
            id: previous.id + 1,
            subject: subject ?? "",
          }));
          set_is_open(true);
        }),
    );

    return () => {
      remove();
      answer_ref.current?.(false);
      answer_ref.current = null;
    };
  }, []);

  const answer = (confirmed: boolean) => {
    set_is_open(false);
    answer_ref.current?.(confirmed);
    answer_ref.current = null;
  };

  return (
    <ConfirmationModal
      key={request.id}
      cancel_text={t("mail.keep_scheduled")}
      confirm_text={t("common.scheduled_cancel_without_saving")}
      extra_content={
        request.subject ? (
          <p className="text-sm font-medium break-words">{request.subject}</p>
        ) : null
      }
      is_open={is_open}
      message={t("common.scheduled_discard_warning")}
      on_cancel={() => answer(false)}
      on_confirm={() => answer(true)}
      title={t("mail.cancel_scheduled_email")}
      variant="danger"
    />
  );
}

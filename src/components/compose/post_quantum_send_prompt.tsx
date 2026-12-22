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

import { ConfirmModal } from "@/components/email/inbox/inbox_confirmation_dialog";
import { use_i18n } from "@/lib/i18n/context";
import { set_post_quantum_prompt_handler } from "@/services/post_quantum_consent";

interface PromptState {
  recipients: string[];
  downgraded: string[];
  unverified: string[];
}

export function PostQuantumSendPrompt(): React.ReactElement {
  const { t } = use_i18n();
  const [state, set_state] = useState<PromptState | null>(null);
  const pending_resolve = useRef<((allow: boolean) => void) | null>(null);

  useEffect(() => {
    set_post_quantum_prompt_handler((recipients, downgraded, unverified) => {
      pending_resolve.current?.(false);

      return new Promise<boolean>((resolve) => {
        pending_resolve.current = resolve;
        set_state({ recipients, downgraded, unverified });
      });
    });

    return () => {
      set_post_quantum_prompt_handler(null);
    };
  }, []);

  const settle = (allow: boolean) => {
    const resolve = pending_resolve.current;

    pending_resolve.current = null;
    set_state(null);
    resolve?.(allow);
  };

  const downgraded = state?.downgraded ?? [];
  const unverified = state?.unverified ?? [];
  const unpublished = (state?.recipients ?? []).filter(
    (recipient) =>
      !downgraded.includes(recipient) && !unverified.includes(recipient),
  );
  const reasons = [
    {
      key: "common.post_quantum_downgrade_message" as const,
      recipients: downgraded,
    },
    {
      key: "common.post_quantum_unverified_message" as const,
      recipients: unverified,
    },
    {
      key: "common.post_quantum_unavailable_message" as const,
      recipients: unpublished,
    },
  ].filter(({ recipients }) => recipients.length > 0);

  return (
    <ConfirmModal
      hide_dont_ask
      confirm_text={t("common.post_quantum_send_anyway")}
      confirm_variant="destructive"
      description={
        <span className="block max-h-[calc(100dvh-13rem)] overflow-y-auto">
          {reasons.map(({ key, recipients }) => (
            <span key={key} className="mt-2 block break-words first:mt-0">
              {t(key, { recipients: recipients.join(", ") })}
            </span>
          ))}
        </span>
      }
      dont_ask={false}
      on_cancel={() => settle(false)}
      on_confirm={() => settle(true)}
      on_dont_ask_change={() => {}}
      show={state !== null}
      title={t(
        downgraded.length > 0
          ? "common.post_quantum_downgrade_title"
          : "common.post_quantum_unavailable_title",
      )}
    />
  );
}

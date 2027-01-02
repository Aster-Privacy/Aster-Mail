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
import type { StepUpCredentials } from "@/services/api/step_up";

import { useEffect, useRef, useState } from "react";

import { StepUpModal } from "@/components/settings/step_up_modal";
import { use_i18n } from "@/lib/i18n/context";
import {
  register_key_publish_prompt,
  type KeyPublishPurpose,
  type KeyPublishSubmit,
} from "@/services/crypto/key_publish_step_up";

interface PendingRequest {
  purpose: KeyPublishPurpose;
  submit: KeyPublishSubmit;
  resolve: (closed?: "replaced") => void;
}

export function KeyPublishPrompt(): React.ReactElement {
  const { t } = use_i18n();
  const [purpose, set_purpose] = useState<KeyPublishPurpose | null>(null);
  const [request_count, set_request_count] = useState(0);
  const pending = useRef<PendingRequest | null>(null);

  useEffect(() => {
    const unregister = register_key_publish_prompt(
      (next_purpose, submit) =>
        new Promise<void | "replaced">((resolve) => {
          pending.current?.resolve("replaced");
          pending.current = { purpose: next_purpose, submit, resolve };
          set_purpose(next_purpose);
          set_request_count((count) => count + 1);
        }),
    );

    return () => {
      unregister();
      pending.current?.resolve("replaced");
      pending.current = null;
    };
  }, []);

  const finish = (request: PendingRequest | null) => {
    if (!request || pending.current !== request) return;
    pending.current = null;
    set_purpose(null);
    request.resolve();
  };

  const confirm = async (credentials: StepUpCredentials) => {
    const request = pending.current;

    if (!request) return;
    if (!(await request.submit(credentials))) {
      throw new Error(t("common.step_up_error"));
    }
    finish(request);
  };

  return (
    <StepUpModal
      key={request_count}
      allow_security_key
      confirm_label={
        purpose === "protection_change"
          ? t("common.confirm")
          : t("settings.key_publish_step_up_confirm")
      }
      description={
        purpose === "protection_change"
          ? t("settings.protection_change_step_up_description")
          : purpose === "external_publish"
          ? t("settings.key_publish_step_up_external_description")
          : purpose === "identity_repair"
            ? t("settings.key_publish_step_up_repair_description")
            : t("settings.key_publish_step_up_renewal_description")
      }
      is_open={purpose !== null}
      on_close={() => finish(pending.current)}
      on_confirm={confirm}
      title={t("settings.key_publish_step_up_title")}
    />
  );
}

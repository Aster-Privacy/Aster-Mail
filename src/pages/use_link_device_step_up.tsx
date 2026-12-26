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
import type { ReactNode } from "react";
import type { StepUpCredentials } from "@/services/api/step_up";
import type {
  GuardErrorSource,
  StepUpField,
} from "@/components/guard/guard_error_text";

import { useCallback, useEffect, useRef, useState } from "react";

import {
  render_guard_message,
  step_up_rejection,
} from "@/components/guard/guard_error_text";
import { StepUpModal } from "@/components/settings/step_up_modal";
import { use_auth } from "@/contexts/auth_context";
import { use_i18n } from "@/lib/i18n/context";
import { is_desktop } from "@/native/invoke_bridge";

type Attempt = (proof: StepUpCredentials) => Promise<GuardErrorSource | null>;

interface Pending {
  account_key: string;
  attempt: Attempt;
  sending: boolean;
  resolve: (value: GuardErrorSource | null) => void;
  reject: (reason: unknown) => void;
}

export interface LinkDeviceStepUp {
  run: <R extends GuardErrorSource>(
    attempt: (proof: StepUpCredentials) => Promise<R | null>,
  ) => Promise<R | null>;
  step_up_modal: ReactNode;
}

function rejected(message: string, field: StepUpField): Error {
  return Object.assign(new Error(message), { field });
}

export function use_link_device_step_up(): LinkDeviceStepUp {
  const { t } = use_i18n();
  const { is_authenticated, current_account_id, user } = use_auth();
  const account_key = `${is_authenticated}:${current_account_id}:${user?.id}`;
  const account_key_ref = useRef(account_key);
  const pending_ref = useRef<Pending | null>(null);
  const [pending, set_pending] = useState<Pending | null>(null);

  account_key_ref.current = account_key;

  const close = useCallback((target: Pending | null) => {
    if (!target || pending_ref.current !== target) return false;
    pending_ref.current = null;
    set_pending(null);

    return true;
  }, []);

  const cancel = useCallback(
    (target: Pending | null) => {
      if (close(target)) target?.resolve(null);
    },
    [close],
  );

  useEffect(() => {
    const open = pending_ref.current;

    if (open && !open.sending && open.account_key !== account_key) cancel(open);
  }, [account_key, cancel]);

  useEffect(
    () => () => {
      const open = pending_ref.current;

      pending_ref.current = null;
      open?.resolve(null);
    },
    [],
  );

  const run = useCallback(
    <R extends GuardErrorSource>(
      attempt: (proof: StepUpCredentials) => Promise<R | null>,
    ) => {
      cancel(pending_ref.current);
      if (account_key_ref.current !== account_key) return Promise.resolve(null);

      return new Promise<GuardErrorSource | null>((resolve, reject) => {
        const next: Pending = {
          account_key,
          attempt,
          sending: false,
          resolve,
          reject,
        };

        pending_ref.current = next;
        set_pending(next);
      }) as Promise<R | null>;
    },
    [account_key, cancel],
  );

  const handle_confirm = async (proof: StepUpCredentials) => {
    if (!pending || pending_ref.current !== pending) return;
    if (account_key_ref.current !== pending.account_key) {
      cancel(pending);

      return;
    }

    let result: GuardErrorSource | null;

    pending.sending = true;
    try {
      result = await pending.attempt(proof);
    } catch (caught) {
      if (close(pending)) pending.reject(caught);

      return;
    } finally {
      pending.sending = false;
    }

    if (!result) {
      cancel(pending);

      return;
    }

    const rejection = step_up_rejection(result);
    const key_required = result.server_code === "SECURITY_KEY_REQUIRED";

    if (!rejection && !key_required) {
      if (close(pending)) pending.resolve(result);

      return;
    }
    if (account_key_ref.current !== pending.account_key) {
      cancel(pending);

      return;
    }
    if (rejection) {
      throw rejected(
        render_guard_message(t, rejection.message),
        rejection.field,
      );
    }
    throw rejected(
      t(
        is_desktop()
          ? "common.step_up_key_needs_browser"
          : "guard.step_up_key_failed",
      ),
      "key",
    );
  };

  const step_up_modal = (
    <StepUpModal
      allow_password_without_key
      confirm_label={t("auth.link_device_confirm_button")}
      description={t("common.step_up_description")}
      is_open={pending !== null}
      title={t("guard.step_up_title")}
      on_close={() => cancel(pending)}
      on_confirm={handle_confirm}
    />
  );

  return { run, step_up_modal };
}

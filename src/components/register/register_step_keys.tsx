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
import type { UseRegistrationReturn } from "@/components/register/hooks/use_registration";

import { useEffect, useState } from "react";
import { CheckIcon } from "@heroicons/react/20/solid";
import { Island, Spinner } from "@aster/ui";

import { cn } from "@/lib/utils";
import { StepShell } from "@/components/register/register_shared";

interface RegisterStepKeysProps {
  reg: UseRegistrationReturn;
}

const STALL_NOTICE_MS = 25000;

const STAGE_ENDS = [3, 5, 7] as const;

type StageState = "done" | "active" | "pending";

export const RegisterStepKeys = ({ reg }: RegisterStepKeysProps) => {
  const [stalled, set_stalled] = useState(false);

  const statuses = [
    reg.t("auth.generating_encryption_keys"),
    reg.t("auth.creating_identity_keypair"),
    reg.t("auth.creating_signed_prekey"),
    reg.t("auth.generating_recovery_codes"),
    reg.t("auth.encrypting_key_vault"),
    reg.t("auth.creating_recovery_backup"),
    reg.t("auth.preparing_pgp_key"),
    reg.t("auth.creating_your_account"),
  ];
  const status_index = Math.max(
    0,
    statuses.findIndex((s) => s === reg.generation_status),
  );
  const stages = [
    reg.t("auth.setup_stage_keys"),
    reg.t("auth.setup_stage_lock"),
    reg.t("auth.setup_stage_inbox"),
  ];
  const active_stage = STAGE_ENDS.findIndex((end) => status_index <= end);

  const stage_state = (index: number): StageState => {
    if (index < active_stage) return "done";
    if (index === active_stage) return "active";

    return "pending";
  };

  useEffect(() => {
    set_stalled(false);

    const timer = window.setTimeout(() => set_stalled(true), STALL_NOTICE_MS);

    return () => window.clearTimeout(timer);
  }, [reg.generation_status]);

  return (
    <StepShell
      step_key="generating"
      subtitle={reg.t("auth.setup_stage_subtitle")}
      title={reg.t("auth.setting_up_account")}
    >
      <Island divided as="ol" aria-live="polite">
        {stages.map((label, index) => {
          const state = stage_state(index);

          return (
            <li
              key={label}
              aria-current={state === "active" ? "step" : undefined}
              className="flex min-h-[56px] items-center gap-3.5 px-4"
            >
              <span
                aria-hidden="true"
                className="flex h-6 w-6 flex-shrink-0 items-center justify-center"
              >
                {state === "done" && (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent-color)] text-white">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                )}
                {state === "active" && <Spinner size="sm" />}
                {state === "pending" && (
                  <span className="h-[18px] w-[18px] rounded-full border-[1.5px] border-[var(--aster-island-divider,rgba(127,127,127,0.3))]" />
                )}
              </span>
              <span
                className={cn(
                  "text-[15px] leading-5",
                  state === "pending"
                    ? "text-txt-muted"
                    : "font-medium text-txt-primary",
                )}
              >
                {label}
              </span>
            </li>
          );
        })}
      </Island>

      <p className="mt-4 px-1 text-[13px] leading-5 text-txt-muted">
        {stalled
          ? reg.t("auth.setup_taking_longer")
          : reg.t("auth.keys_encrypted_before_storage")}
      </p>
    </StepShell>
  );
};

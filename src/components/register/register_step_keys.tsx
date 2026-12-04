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
import { LockClosedIcon } from "@heroicons/react/24/outline";
import { Island, Spinner } from "@aster/ui";

import { use_should_reduce_motion } from "@/provider";
import {
  OnboardingNote,
  StepShell,
} from "@/components/register/register_shared";

interface RegisterStepKeysProps {
  reg: UseRegistrationReturn;
}

const STALL_NOTICE_MS = 25000;

export const RegisterStepKeys = ({ reg }: RegisterStepKeysProps) => {
  const reduce_motion = use_should_reduce_motion();
  const [stalled, set_stalled] = useState(false);

  const steps = [
    reg.t("auth.generating_encryption_keys"),
    reg.t("auth.creating_identity_keypair"),
    reg.t("auth.creating_signed_prekey"),
    reg.t("auth.generating_recovery_codes"),
    reg.t("auth.encrypting_key_vault"),
    reg.t("auth.creating_recovery_backup"),
    reg.t("auth.preparing_pgp_key"),
    reg.t("auth.creating_your_account"),
  ];
  const current_step_index = steps.findIndex(
    (s) => s === reg.generation_status,
  );
  const progress =
    current_step_index >= 0
      ? Math.round(((current_step_index + 1) / (steps.length + 1)) * 100)
      : 8;

  useEffect(() => {
    set_stalled(false);

    const timer = window.setTimeout(() => set_stalled(true), STALL_NOTICE_MS);

    return () => window.clearTimeout(timer);
  }, [reg.generation_status]);

  return (
    <StepShell
      step_key="generating"
      subtitle={reg.t("auth.keys_step_desc")}
      title={reg.t("auth.setting_up_account")}
    >
      <Island padding="lg">
        <div className="flex items-center gap-3">
          <Spinner size="sm" />
          <p
            aria-live="polite"
            className="min-w-0 flex-1 truncate text-[14px] font-medium leading-5 text-txt-primary"
          >
            {reg.generation_status}
          </p>
          <span className="flex-shrink-0 text-[13px] tabular-nums text-txt-muted">
            {progress}%
          </span>
        </div>
        <div
          aria-valuemax={100}
          aria-valuemin={0}
          aria-valuenow={progress}
          className="mt-4 h-1 w-full overflow-hidden rounded-full"
          role="progressbar"
          style={{
            backgroundColor:
              "var(--aster-island-divider, rgba(127, 127, 127, 0.18))",
          }}
        >
          <div
            className="h-full origin-left rounded-full"
            style={{
              backgroundColor: "var(--accent-color)",
              width: `${progress}%`,
              transition: reduce_motion
                ? "none"
                : "width 900ms cubic-bezier(0.22, 0.61, 0.36, 1)",
            }}
          />
        </div>
      </Island>

      {stalled && (
        <p className="mt-3 px-1 text-[13px] leading-5 text-txt-secondary">
          {reg.t("auth.setup_taking_longer")}
        </p>
      )}

      <OnboardingNote className="mt-3" icon={<LockClosedIcon />}>
        {reg.t("auth.keys_encrypted_before_storage")}
      </OnboardingNote>
    </StepShell>
  );
};

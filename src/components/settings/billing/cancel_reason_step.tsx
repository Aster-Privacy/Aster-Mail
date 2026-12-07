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
import { useEffect, useRef, type ReactNode } from "react";

import { button_variants } from "@aster/ui";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio_group";
import { use_i18n } from "@/lib/i18n/context";
import { CancelStepActions } from "@/components/settings/billing/cancel_step_actions";

export const CANCEL_REASONS = [
  "too_expensive",
  "not_using",
  "missing_feature",
  "switched_provider",
  "bugs",
  "delivery_problems",
  "privacy_trust",
  "payment_issue",
  "no_auto_renew",
  "duplicate_account",
  "just_testing",
  "other",
] as const;

export type CancelReason = (typeof CANCEL_REASONS)[number];

export const MAX_CANCEL_REASON_TEXT = 2000;

export function clamp_cancel_reason_text(input: string): string {
  return input.slice(0, MAX_CANCEL_REASON_TEXT);
}

interface CancelReasonStepProps {
  reason: CancelReason | null;
  set_reason: (reason: CancelReason | null) => void;
  reason_text: string;
  set_reason_text: (text: string) => void;
  on_cancel: () => void;
  on_see_options?: () => void;
  keep_plan_slot?: ReactNode;
}

export function CancelReasonStep({
  reason,
  set_reason,
  reason_text,
  set_reason_text,
  on_cancel,
  on_see_options,
  keep_plan_slot,
}: CancelReasonStepProps) {
  const { t } = use_i18n();
  const text_ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (reason === "other") text_ref.current?.focus();
  }, [reason]);

  return (
    <div className="py-1">
      <RadioGroup
        className="grid grid-cols-1 gap-x-5 gap-y-0.5 sm:grid-cols-2"
        value={reason ?? ""}
        onValueChange={(value) => set_reason(value as CancelReason)}
      >
        {CANCEL_REASONS.map((option) => (
          <label
            key={option}
            className="flex items-center gap-3 py-1.5 cursor-pointer text-sm text-txt-secondary"
            htmlFor={`cancel_reason_${option}`}
          >
            <RadioGroupItem id={`cancel_reason_${option}`} value={option} />
            <span>{t(`settings.cancel_reason_${option}`)}</span>
          </label>
        ))}
      </RadioGroup>

      <textarea
        ref={text_ref}
        className="aster_input mt-3 w-full px-3.5 py-2.5 text-sm resize-none"
        maxLength={MAX_CANCEL_REASON_TEXT}
        placeholder={
          reason
            ? t(`settings.cancel_reason_placeholder_${reason}`)
            : t("settings.cancel_reason_text_placeholder")
        }
        rows={3}
        value={reason_text}
        onChange={(e) =>
          set_reason_text(clamp_cancel_reason_text(e.target.value))
        }
      />

      <CancelStepActions
        keep_plan_slot={keep_plan_slot}
        primary_slot={
          on_see_options && (
            <button
              className={button_variants({ variant: "primary" })}
              type="button"
              onClick={on_see_options}
            >
              {t("settings.cancel_see_options")}
            </button>
          )
        }
        on_cancel={on_cancel}
      />
    </div>
  );
}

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
import type { PasswordHintState } from "@/components/register/password_hint_state";

import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  InformationCircleIcon,
  XCircleIcon,
} from "@heroicons/react/20/solid";

import { use_i18n } from "@/lib/i18n/context";
import { get_password_hint } from "@/components/register/password_hint_state";

const NEEDS_WORK = {
  icon: ExclamationCircleIcon,
  color: "text-amber-600 dark:text-amber-400",
};

const HINT_STYLES: Record<
  PasswordHintState,
  { icon: typeof CheckCircleIcon; color: string }
> = {
  intro: { icon: InformationCircleIcon, color: "text-txt-muted" },
  characters: NEEDS_WORK,
  length: NEEDS_WORK,
  case: NEEDS_WORK,
  number: NEEDS_WORK,
  confirm: { icon: InformationCircleIcon, color: "text-txt-secondary" },
  mismatch: { icon: XCircleIcon, color: "text-red-600 dark:text-red-400" },
  good: {
    icon: CheckCircleIcon,
    color: "text-emerald-600 dark:text-emerald-400",
  },
};

interface PasswordHintProps {
  password: string;
  confirm_password: string;
  show_intro?: boolean;
  is_refused?: boolean;
}

export const PasswordHint = ({
  password,
  confirm_password,
  show_intro = false,
  is_refused = false,
}: PasswordHintProps) => {
  const { t } = use_i18n();
  const hint = get_password_hint(password, confirm_password);

  if (hint === "intro" && !show_intro) return null;

  const { icon: Icon, color } =
    HINT_STYLES[is_refused && hint !== "good" ? "mismatch" : hint];

  return (
    <p
      aria-live="polite"
      id="register_password_hint"
      className={`mt-2 flex items-start gap-1.5 px-1 text-start text-[13px] font-medium leading-5 ${color}`}
    >
      <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 flex-shrink-0" />
      <span>
        {hint === "intro" && t("auth.recommend_strong_password")}
        {hint === "characters" && t("auth.password_invalid_chars")}
        {hint === "length" && t("auth.password_hint_length")}
        {hint === "case" && t("auth.password_hint_case")}
        {hint === "number" && t("auth.password_hint_number")}
        {hint === "confirm" && t("auth.password_hint_confirm")}
        {hint === "mismatch" && t("settings.passwords_do_not_match")}
        {hint === "good" && t("auth.password_hint_good")}
      </span>
    </p>
  );
};

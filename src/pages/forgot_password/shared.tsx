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
import { motion } from "framer-motion";
import { ReactNode } from "react";

import { ProfileAvatarView } from "@aster/ui";

import { use_should_reduce_motion } from "@/provider";
import { use_i18n } from "@/lib/i18n/context";
import { AccountPill } from "@/components/common/account_pill";
import { get_initials, get_active_locale } from "@/lib/initials";
import { PASSWORD_MIN_LENGTH } from "@/services/sanitize";
import {
  get_avatar_color,
  get_avatar_key,
  get_contrast_text,
} from "@/lib/avatar_color";

export type RecoveryStep =
  | "email"
  | "code"
  | "other_ways"
  | "reset_email_confirm"
  | "support"
  | "password"
  | "processing"
  | "new_codes"
  | "review_security"
  | "email_sent"
  | "guard_held";

export const page_variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

export const page_transition = {
  duration: 0.2,
  ease: "easeOut",
};

export interface AlertProps {
  message: string;
  is_dark: boolean;
}

export const Alert = ({ message, is_dark }: AlertProps) => {
  const reduce_motion = use_should_reduce_motion();

  return (
    <motion.div
      animate={{ opacity: 1 }}
      className="w-full mb-5"
      exit={{ opacity: 0 }}
      initial={reduce_motion ? false : { opacity: 0 }}
      role="alert"
      transition={{ duration: reduce_motion ? 0 : 0.15 }}
    >
      <p
        className="text-sm text-start"
        style={{ color: is_dark ? "#f87171" : "#dc2626" }}
      >
        {message}
      </p>
    </motion.div>
  );
};

export interface AccountChipProps {
  email: string;
  on_click?: () => void;
  label?: string;
}

export const AccountChip = ({ email, on_click, label }: AccountChipProps) => {
  const background_color = get_avatar_color(get_avatar_key(email, email));

  return (
    <AccountPill
      avatar={
        <ProfileAvatarView
          background_color={background_color}
          email={email}
          initials={get_initials(email, email, get_active_locale())}
          name={email}
          show_placeholder={false}
          size="xs"
          text_color={get_contrast_text(background_color)}
        />
      }
      email={email}
      label={label}
      on_click={on_click}
    />
  );
};

export interface StepHeaderProps {
  title: string;
  description: string;
  email?: string;
  on_change_account?: () => void;
  change_account_label?: string;
  logo?: ReactNode;
}

export const StepHeader = ({
  title,
  description,
  email,
  on_change_account,
  change_account_label,
  logo,
}: StepHeaderProps) => (
  <div className="flex w-full flex-col items-start text-start">
    {logo}
    <h1 className="mt-5 text-base font-semibold text-txt-primary">{title}</h1>
    <p className="mt-1.5 text-sm leading-relaxed text-txt-tertiary">
      {description}
    </p>
    {email && (
      <div className="mt-4">
        <AccountChip
          email={email}
          label={change_account_label}
          on_click={on_change_account}
        />
      </div>
    )}
  </div>
);

export interface ActionRowProps {
  children: ReactNode;
  secondary?: ReactNode;
}

export const ActionRow = ({ children, secondary }: ActionRowProps) => (
  <div className="mt-6 flex w-full flex-col items-center">
    {children}
    {secondary && (
      <div className="mt-4 flex w-full flex-col items-center gap-3">
        {secondary}
      </div>
    )}
  </div>
);

export interface TextLinkProps {
  label: string;
  on_click: () => void;
  disabled?: boolean;
  className?: string;
}

export const TextLink = ({
  label,
  on_click,
  disabled,
  className,
}: TextLinkProps) => (
  <button
    className={`w-full text-center text-sm font-semibold transition-opacity hover:opacity-80 disabled:cursor-default disabled:hover:opacity-100 ${className ?? ""}`}
    disabled={disabled}
    style={{
      color: disabled ? "var(--text-tertiary)" : "var(--accent-color)",
    }}
    type="button"
    onClick={on_click}
  >
    {label}
  </button>
);

export const PasswordStrengthIndicator = ({
  password,
}: {
  password: string;
}) => {
  const { t } = use_i18n();

  const get_strength = () => {
    if (!password) return { level: 0, label: "", color: "", suggestions: [] };

    let score = 0;
    const suggestions: string[] = [];

    if (password.length >= 8) score++;

    if (password.length >= PASSWORD_MIN_LENGTH) score++;
    else suggestions.push(t("auth.password_error_length_register"));

    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
    else suggestions.push(t("auth.mix_case"));

    if (/[0-9]/.test(password)) score++;
    else suggestions.push(t("auth.add_numbers"));

    if (/[^A-Za-z0-9]/.test(password)) score++;
    else if (score >= 2) suggestions.push(t("auth.add_special_characters"));

    if (score <= 1)
      return {
        level: 1,
        label: t("auth.password_weak"),
        color: "var(--color-danger)",
        suggestions,
      };
    if (score === 2)
      return {
        level: 2,
        label: t("auth.password_fair"),
        color: "var(--color-warning)",
        suggestions,
      };
    if (score === 3)
      return {
        level: 3,
        label: t("auth.password_good"),
        color: "var(--color-success)",
        suggestions,
      };

    return {
      level: 4,
      label: t("auth.password_strong"),
      color: "var(--color-success)",
      suggestions: [],
    };
  };

  const strength = get_strength();

  if (!password) return null;

  return (
    <div className="mt-2">
      <div className="flex items-center gap-2">
        <div className="flex gap-1 flex-1">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-1 flex-1 rounded-full transition-colors"
              style={{
                backgroundColor:
                  i <= strength.level
                    ? strength.color
                    : "var(--border-secondary)",
              }}
            />
          ))}
        </div>
        <span className="text-xs" style={{ color: strength.color }}>
          {strength.label}
        </span>
      </div>
      {strength.suggestions.length > 0 && strength.level < 3 && (
        <p className="text-xs mt-1.5 text-start text-txt-muted">
          {strength.suggestions[0]}
        </p>
      )}
    </div>
  );
};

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
import { use_i18n } from "@/lib/i18n/context";
import { compute_password_strength_tier } from "@/services/password_strength_score";
import { PASSWORD_MIN_LENGTH } from "@/services/sanitize";

interface PasswordStrengthIndicatorProps {
  password: string;
  show_suggestions?: boolean;
}

export function PasswordStrengthIndicator({
  password,
  show_suggestions = true,
}: PasswordStrengthIndicatorProps) {
  const { t } = use_i18n();

  const get_strength = () => {
    if (!password) return { level: 0, label: "", color: "", suggestions: [] };

    const level = compute_password_strength_tier(password);
    const suggestions: string[] = [];

    if (password.length < PASSWORD_MIN_LENGTH)
      suggestions.push(t("auth.password_error_length_register"));

    if (!(/[A-Z]/.test(password) && /[a-z]/.test(password)))
      suggestions.push(t("auth.mix_case"));

    if (!/[0-9]/.test(password)) suggestions.push(t("auth.add_numbers"));

    if (!/[^A-Za-z0-9]/.test(password) && level >= 3)
      suggestions.push(t("auth.add_special_characters"));

    if (level <= 1)
      return {
        level,
        label: t("common.password_strength_weak"),
        color: "var(--color-danger)",
        suggestions,
      };
    if (level === 2)
      return {
        level,
        label: t("common.password_strength_fair"),
        color: "var(--color-warning)",
        suggestions,
      };
    if (level === 3)
      return {
        level,
        label: t("common.password_strength_strong"),
        color: "var(--color-success)",
        suggestions,
      };

    return {
      level,
      label: t("common.password_strength_strong"),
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
      {show_suggestions &&
        strength.suggestions.length > 0 &&
        strength.level < 3 && (
          <p
            className="text-xs mt-1.5 text-start"
            style={{ color: "var(--text-muted)" }}
          >
            {strength.suggestions[0]}
          </p>
        )}
    </div>
  );
}

interface PasswordStrengthRingProps {
  password: string;
}

export function PasswordStrengthRing({ password }: PasswordStrengthRingProps) {
  const { t } = use_i18n();

  if (!password) return null;

  const level = compute_password_strength_tier(password);
  const fraction = Math.max(0.12, Math.min(1, (level + 1) / 5));
  const color =
    level <= 1
      ? "var(--color-danger)"
      : level === 2
        ? "var(--color-warning)"
        : "var(--color-success)";
  const label =
    level <= 1
      ? t("common.password_strength_weak")
      : level === 2
        ? t("common.password_strength_fair")
        : t("common.password_strength_strong");
  const radius = 7;
  const circumference = 2 * Math.PI * radius;

  return (
    <svg
      aria-label={label}
      className="h-5 w-5 flex-shrink-0"
      role="img"
      viewBox="0 0 20 20"
    >
      <circle
        cx="10"
        cy="10"
        fill="none"
        r={radius}
        stroke="var(--border-secondary)"
        strokeWidth="2.5"
      />
      <circle
        cx="10"
        cy="10"
        fill="none"
        r={radius}
        stroke={color}
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - fraction)}
        strokeLinecap="round"
        strokeWidth="2.5"
        style={{
          transform: "rotate(-90deg)",
          transformOrigin: "50% 50%",
          transition: "stroke-dashoffset 0.25s ease, stroke 0.25s ease",
        }}
      />
    </svg>
  );
}

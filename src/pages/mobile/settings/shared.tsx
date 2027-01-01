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
import { useCallback, useId, useRef, type ReactNode } from "react";
import type { SettingsListPage } from "./settings_layout";

import { motion } from "framer-motion";
import { ChevronRightIcon, ChevronLeftIcon } from "@heroicons/react/16/solid";
import { CheckIcon, XMarkIcon } from "@heroicons/react/20/solid";

import {
  OptionSelect,
  type OptionSelectItem,
} from "@/components/ui/option_select";
import { label_toggle_child } from "@/lib/labeled_control";
import { use_i18n } from "@/lib/i18n";
import { use_platform } from "@/hooks/use_platform";
import { use_should_reduce_motion } from "@/provider";

export type SettingsSection =
  | SettingsListPage
  | "account"
  | "appearance"
  | "accessibility"
  | "security"
  | "encryption"
  | "trusted_devices"
  | "aliases"
  | "domains"
  | "alias_directories"
  | "alias_sending"
  | "alias_preferences"
  | "ghost_aliases"
  | "family"
  | "billing"
  | "storage"
  | "referral"
  | "notifications"
  | "behavior"
  | "compose"
  | "connection"
  | "bridge"
  | "signatures"
  | "templates"
  | "import"
  | "export"
  | "external_accounts"
  | "conversations"
  | "categories"
  | "translation"
  | "swipe_actions"
  | "layout"
  | "protected_folders"
  | "spam"
  | "blocked"
  | "allowlist"
  | "screener"
  | "auto_forward"
  | "vacation_reply"
  | "advanced"
  | "mail_rules"
  | "feedback"
  | "about"
  | "developer";

export const chip_selected_style: React.CSSProperties = {
  background: "var(--accent-color)",
};

export function SettingsGroup({
  title,
  children,
}: {
  title?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="px-4 py-1.5">
      {title && (
        <p className="mb-1 px-1 pt-4 text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
          {title}
        </p>
      )}
      <div className="settings_mobile_list overflow-hidden">{children}</div>
    </div>
  );
}

const ROW_INTERACTIVE_SELECTOR =
  "a, button, input, select, textarea, label, [role='button'], [role='switch'], [role='link'], [role='menuitem'], [role='combobox']";

const ROW_TOGGLE_SELECTOR =
  "input.aster_switch_input, .aster_switch input[type='checkbox'], [role='switch']";

export function SettingsRow({
  icon,
  label,
  value,
  on_press,
  trailing,
  destructive,
  description,
}: {
  icon?: ReactNode;
  label: string;
  value?: string;
  on_press?: () => void;
  trailing?: ReactNode;
  destructive?: boolean;
  description?: string;
}) {
  const row_ref = useRef<HTMLDivElement>(null);
  const label_id = useId();

  const handle_row_tap = useCallback((e: React.MouseEvent) => {
    const target = e.target as HTMLElement;

    if (target.closest(ROW_INTERACTIVE_SELECTOR)) return;

    const toggle = row_ref.current?.querySelector(
      ROW_TOGGLE_SELECTOR,
    ) as HTMLElement | null;

    if (!toggle) return;
    if ((toggle as HTMLInputElement).disabled) return;
    if (toggle.getAttribute("aria-disabled") === "true") return;

    toggle.click();
  }, []);

  const labeled_trailing = label_toggle_child(trailing, label_id);

  const content = (
    <>
      {icon && (
        <span className="flex h-5 w-5 shrink-0 items-center justify-center text-[var(--text-muted)]">
          {icon}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span
          className={`block break-words text-[15px] ${destructive ? "text-[var(--color-danger,#ef4444)]" : "text-[var(--text-primary)]"}`}
          id={label_id}
        >
          {label}
        </span>
        {description && (
          <span className="mt-0.5 block text-[13px] text-[var(--text-muted)]">
            {description}
          </span>
        )}
      </span>
      {value && (
        <span className="shrink-0 text-[14px] text-[var(--text-muted)]">
          {value}
        </span>
      )}
      {labeled_trailing}
      {on_press && !trailing && (
        <ChevronRightIcon className="h-4 w-4 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
      )}
    </>
  );

  if (on_press) {
    return (
      <button
        data-settings-row
        className="flex w-full items-center gap-3 px-4 py-3.5 text-start active:bg-[var(--mobile-bg-card-hover)]"
        type="button"
        onClick={on_press}
      >
        {content}
      </button>
    );
  }

  if (trailing) {
    return (
      <div
        ref={row_ref}
        data-settings-row
        className="flex w-full cursor-pointer items-center gap-3 px-4 py-3.5 text-start active:bg-[var(--mobile-bg-card-hover)]"
        onClick={handle_row_tap}
      >
        {content}
      </div>
    );
  }

  return (
    <div data-settings-row className="flex items-center gap-3 px-4 py-3.5">
      {content}
    </div>
  );
}

export function SettingsHeader({
  title,
  on_back,
  on_close,
}: {
  title: string;
  on_back?: () => void;
  on_close: () => void;
}) {
  const { t } = use_i18n();
  const { safe_area_insets } = use_platform();

  return (
    <header
      data-toast-clear="bar"
      className="sticky top-0 z-40 flex h-12 shrink-0 items-center bg-[var(--bg-primary)] px-2"
      style={{
        paddingTop: safe_area_insets.top,
        height: 48 + safe_area_insets.top,
      }}
    >
      <div className="flex w-9 items-center justify-center">
        {on_back && (
          <motion.button
            aria-label={t("common.back")}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-secondary)]"
            type="button"
            onClick={on_back}
          >
            <ChevronLeftIcon className="h-4 w-4 rtl:-scale-x-100" />
          </motion.button>
        )}
      </div>
      <h1 className="min-w-0 flex-1 text-center text-[16px] font-bold text-[var(--text-primary)]">
        {title}
      </h1>
      <motion.button
        aria-label={t("common.close")}
        className="aster_popup_close"
        type="button"
        onClick={on_close}
      >
        <XMarkIcon className="h-4 w-4" />
      </motion.button>
    </header>
  );
}

export function SettingsSelectRow({
  label,
  options,
  value,
  on_change,
}: {
  label: string;
  options: readonly OptionSelectItem[];
  value: string;
  on_change: (value: string) => void;
}) {
  return (
    <SettingsRow
      label={label}
      trailing={
        <OptionSelect
          aria-label={label}
          className="!h-9 !w-auto max-w-[60%] shrink-0"
          options={options}
          value={value}
          on_value_change={on_change}
        />
      }
    />
  );
}

export function OptionList<T extends string>({
  options,
  value,
  on_change,
}: {
  options: { value: T; label: string }[];
  value: T;
  on_change: (v: T) => void;
}) {
  return (
    <div>
      {options.map((opt) => (
        <button
          key={opt.value}
          className="flex w-full items-center gap-3 px-4 py-3 text-start active:bg-[var(--mobile-bg-card-hover)]"
          type="button"
          onClick={() => on_change(opt.value)}
        >
          <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
            {opt.label}
          </span>
          {value === opt.value && (
            <CheckIcon className="h-5 w-5 shrink-0 text-[var(--accent-color,#3b82f6)]" />
          )}
        </button>
      ))}
    </div>
  );
}

export function SettingsAnimatedSection({ children }: { children: ReactNode }) {
  const reduce_motion = use_should_reduce_motion();

  return (
    <motion.div
      animate={{ opacity: 1, x: 0 }}
      className="absolute inset-0 flex flex-col bg-[var(--bg-primary)]"
      data-settings-section=""
      exit={reduce_motion ? undefined : { opacity: 0, x: -50 }}
      initial={reduce_motion ? false : { opacity: 0, x: 50 }}
      transition={
        reduce_motion ? { duration: 0 } : { duration: 0.2, ease: "easeInOut" }
      }
    >
      {children}
    </motion.div>
  );
}

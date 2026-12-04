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
import type { AlertProps } from "@/components/register/register_types";

import * as React from "react";
import { motion } from "framer-motion";
import { Island, IslandRow } from "@aster/ui";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { use_should_reduce_motion } from "@/provider";
import { use_i18n } from "@/lib/i18n/context";
import {
  ONBOARDING_PHASES,
  page_variants,
  page_transition,
  phase_for_step,
  type OnboardingPhase,
} from "@/components/register/register_types";

export const Alert = ({ message }: AlertProps) => {
  const reduce_motion = use_should_reduce_motion();

  return (
    <motion.div
      animate={{ opacity: 1 }}
      className="mt-5 w-full"
      exit={{ opacity: 0 }}
      initial={reduce_motion ? false : { opacity: 0 }}
      transition={{ duration: reduce_motion ? 0 : 0.15 }}
    >
      <p
        className="text-center text-sm"
        role="alert"
        style={{ color: "var(--color-danger)" }}
      >
        {message}
      </p>
    </motion.div>
  );
};

export const CopyIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    viewBox="0 0 24 24"
  >
    <path
      d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

interface OnboardingProgressProps {
  phase: OnboardingPhase;
}

export const OnboardingProgress = ({ phase }: OnboardingProgressProps) => {
  const { t } = use_i18n();
  const current_index = ONBOARDING_PHASES.indexOf(phase);

  return (
    <ol
      aria-label={t("auth.onboarding_progress_label")}
      className="grid w-full grid-cols-4 gap-2"
    >
      {ONBOARDING_PHASES.map((item, index) => {
        const is_current = index === current_index;
        const is_reached = index <= current_index;

        return (
          <li
            key={item}
            aria-current={is_current ? "step" : undefined}
            className="flex min-w-0 flex-col gap-2"
          >
            <span
              aria-hidden="true"
              className="block h-[3px] w-full rounded-full"
              style={{
                backgroundColor: is_reached
                  ? "var(--accent-color)"
                  : "var(--aster-island-divider, rgba(127, 127, 127, 0.18))",
              }}
            />
            <span
              className={cn(
                "truncate text-[12px] leading-4",
                is_current ? "font-medium text-txt-primary" : "text-txt-muted",
              )}
            >
              {t(PHASE_LABEL_KEYS[item])}
            </span>
          </li>
        );
      })}
    </ol>
  );
};

const PHASE_LABEL_KEYS = {
  account: "auth.onboarding_phase_account",
  security: "auth.onboarding_phase_security",
  plan: "auth.onboarding_phase_plan",
  setup: "auth.onboarding_phase_setup",
} as const;

type StepShellWidth = "narrow" | "wide" | "full";

interface StepShellProps {
  step_key: string;
  title: string;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  wide?: boolean;
  width?: StepShellWidth;
  hide_progress?: boolean;
  header_trailing?: React.ReactNode;
}

const SHELL_WIDTHS: Record<StepShellWidth, string> = {
  narrow: "max-w-[440px]",
  wide: "max-w-[560px]",
  full: "max-w-[1080px]",
};

export const StepShell = ({
  step_key,
  title,
  subtitle,
  children,
  wide = false,
  width,
  hide_progress = false,
  header_trailing,
}: StepShellProps) => {
  const reduce_motion = use_should_reduce_motion();
  const phase = phase_for_step(step_key);
  const resolved_width = width ?? (wide ? "wide" : "narrow");

  return (
    <motion.div
      key={step_key}
      animate="animate"
      className={cn("w-full", SHELL_WIDTHS[resolved_width])}
      exit="exit"
      initial={reduce_motion ? false : "initial"}
      transition={reduce_motion ? { duration: 0 } : page_transition}
      variants={page_variants}
    >
      <div className="flex w-full flex-col items-stretch text-start">
        <div className="flex items-center justify-between gap-3">
          <img
            alt="Aster"
            className="h-6 select-none"
            decoding="async"
            draggable={false}
            src="/text_logo.png"
          />
          {header_trailing}
        </div>
        {phase && !hide_progress && (
          <div
            className={cn(
              "mt-7",
              resolved_width === "full" && "mx-auto w-full max-w-[440px]",
            )}
          >
            <OnboardingProgress phase={phase} />
          </div>
        )}
        <div
          className={cn(
            "mt-8",
            resolved_width === "full" &&
              "mx-auto w-full max-w-[640px] text-center",
          )}
        >
          <h1 className="select-none text-[24px] font-semibold leading-8 tracking-[-0.01em] text-txt-primary">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2 select-none text-[15px] leading-6 text-txt-secondary">
              {subtitle}
            </p>
          )}
        </div>
        <div className="mt-7 w-full">{children}</div>
      </div>
    </motion.div>
  );
};

interface OptionListItem {
  id: string;
  label: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  value?: React.ReactNode;
  on_press?: () => void;
  href?: string;
  disabled?: boolean;
  trailing?: React.ReactNode;
}

interface OptionListProps {
  items: OptionListItem[];
  aria_label?: string;
}

export const OptionList = ({ items, aria_label }: OptionListProps) => (
  <Island divided aria-label={aria_label} role="group">
    {items.map((item) => (
      <IslandRow
        key={item.id}
        chevron={!item.trailing}
        description={item.description}
        disabled={item.disabled}
        href={item.href}
        icon={item.icon}
        label={item.label}
        on_press={item.on_press}
        rel={item.href ? "noopener noreferrer" : undefined}
        target={item.href ? "_blank" : undefined}
        trailing={item.trailing}
        value={item.value}
      />
    ))}
  </Island>
);

interface OnboardingNoteProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  tone?: "default" | "warning";
  className?: string;
}

export const OnboardingNote = ({
  children,
  icon,
  tone = "default",
  className,
}: OnboardingNoteProps) => (
  <Island
    className={cn("flex items-start gap-3", className)}
    padding="md"
    tone={tone}
  >
    {icon && (
      <span
        aria-hidden="true"
        className="mt-[1px] flex h-5 w-5 flex-shrink-0 items-center justify-center text-txt-secondary [&>svg]:h-5 [&>svg]:w-5"
      >
        {icon}
      </span>
    )}
    <div className="min-w-0 text-[13.5px] leading-5 text-txt-secondary">
      {children}
    </div>
  </Island>
);

type OnboardingButtonVariant = "primary" | "secondary";

interface OnboardingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: OnboardingButtonVariant;
  is_loading?: boolean;
  as_child?: boolean;
}

const BUTTON_VARIANTS: Record<OnboardingButtonVariant, "depth" | "secondary"> =
  {
    primary: "depth",
    secondary: "secondary",
  };

export const OnboardingButton = ({
  variant = "primary",
  is_loading = false,
  as_child = false,
  className,
  children,
  type = "button",
  ...props
}: OnboardingButtonProps) => (
  <Button
    as_child={as_child}
    className={cn("w-full", className)}
    is_loading={is_loading}
    size="xl"
    type={as_child ? undefined : type}
    variant={BUTTON_VARIANTS[variant]}
    {...props}
  >
    {children}
  </Button>
);

type OnboardingInputStatus = "default" | "success" | "error";

interface OnboardingInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  status?: OnboardingInputStatus;
}

export const OnboardingInput = React.forwardRef<
  HTMLInputElement,
  OnboardingInputProps
>(({ className, status = "default", ...props }, ref) => (
  <Input ref={ref} className={className} status={status} {...props} />
));

OnboardingInput.displayName = "OnboardingInput";

interface SkipLinkProps {
  label: string;
  on_click: () => void;
  disabled?: boolean;
}

export const SkipLink = ({ label, on_click, disabled }: SkipLinkProps) => (
  <button
    className="mx-auto mt-4 flex min-h-[40px] w-full items-center justify-center rounded-[10px] text-center text-[14px] font-medium text-txt-secondary transition-colors hover:text-txt-primary disabled:opacity-50"
    disabled={disabled}
    type="button"
    onClick={on_click}
  >
    {label}
  </button>
);

export const CheckCircleIcon = () => (
  <svg
    className="h-5 w-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

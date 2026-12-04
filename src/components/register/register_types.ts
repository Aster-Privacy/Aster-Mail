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
export type RegistrationStep =
  | "welcome"
  | "email"
  | "password"
  | "generating"
  | "recovery_key"
  | "recovery_email"
  | "recovery_email_verification"
  | "recovery_email_gate"
  | "install_limit"
  | "academic_offer"
  | "plan_selection"
  | "download_apps"
  | "notifications"
  | "addresses"
  | "custom_domain"
  | "import_mail";

export type OnboardingPhase = "account" | "security" | "plan" | "setup";

export const ONBOARDING_PHASES: OnboardingPhase[] = [
  "account",
  "security",
  "plan",
  "setup",
];

const STEP_PHASES: Partial<Record<RegistrationStep, OnboardingPhase>> = {
  email: "account",
  password: "account",
  generating: "security",
  recovery_key: "security",
  recovery_email: "security",
  recovery_email_verification: "security",
  recovery_email_gate: "security",
  install_limit: "plan",
  academic_offer: "plan",
  plan_selection: "plan",
  download_apps: "setup",
  notifications: "setup",
  addresses: "setup",
  custom_domain: "setup",
  import_mail: "setup",
};

export function phase_for_step(step: string): OnboardingPhase | null {
  if (step.startsWith("academic_offer")) return "plan";
  if (step.startsWith("recovery")) return "security";

  return STEP_PHASES[step as RegistrationStep] ?? null;
}

export const page_variants = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
};

export const page_transition = {
  duration: 0.16,
  ease: "easeOut",
};

export interface AlertProps {
  message: string;
  is_dark: boolean;
}

export const TRUSTED_REDIRECT_DOMAINS = [
  "checkout.stripe.com",
  "billing.stripe.com",
];

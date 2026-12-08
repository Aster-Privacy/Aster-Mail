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
import type { RecoveryReviewInfo } from "@/pages/forgot_password/use_recovery_flow";
import type { RecoveryStep } from "@/pages/forgot_password/shared";

export type { RecoveryStep };

export interface StepProps {
  error: string;
  is_dark: boolean;
  reduce_motion: boolean;
  set_error: (error: string) => void;
  set_step: (step: RecoveryStep) => void;
}

export interface AccountStepProps extends StepProps {
  email: string;
  on_change_account: () => void;
}

export interface EmailStepProps extends StepProps {
  username: string;
  set_username: (username: string) => void;
  email_domain: "astermail.org" | "aster.cx";
  set_email_domain: (domain: "astermail.org" | "aster.cx") => void;
  on_next: () => void;
  on_navigate_sign_in: () => void;
}

export interface OtherWaysStepProps extends AccountStepProps {
  on_select_code: () => void;
  on_select_email: () => void;
  on_no_options: () => void;
}

export interface ResetEmailConfirmStepProps extends AccountStepProps {
  on_send_reset_link: () => void;
}

export interface SupportStepProps extends AccountStepProps {
  on_email_support: () => void;
  on_help_center: () => void;
}

export interface EmailSentStepProps {
  email: string;
  error: string;
  is_dark: boolean;
  reduce_motion: boolean;
  resend_cooldown: number;
  is_resending: boolean;
  on_change_account: () => void;
  on_resend: () => void;
  on_use_code: () => void;
  on_navigate_sign_in: () => void;
}

export interface CodeStepProps extends AccountStepProps {
  recovery_code: string;
  set_recovery_code: (code: string) => void;
  on_submit: () => void;
}

export interface PasswordStepProps extends StepProps {
  email: string;
  password: string;
  set_password: (password: string) => void;
  confirm_password: string;
  set_confirm_password: (password: string) => void;
  is_password_visible: boolean;
  set_is_password_visible: (visible: boolean) => void;
  is_confirm_visible: boolean;
  set_is_confirm_visible: (visible: boolean) => void;
  previous_password: string;
  set_previous_password: (password: string) => void;
  is_previous_visible: boolean;
  set_is_previous_visible: (visible: boolean) => void;
  needs_previous_password: boolean;
  previous_password_skipped: boolean;
  on_skip_previous_password: () => void;
  on_use_previous_password: () => void;
  on_submit: () => void;
}

export interface ProcessingStepProps {
  reduce_motion: boolean;
  processing_status: string;
}

export interface NewCodesStepProps extends StepProps {
  email: string;
  new_recovery_codes: string[];
  is_key_visible: boolean;
  set_is_key_visible: (visible: boolean) => void;
  copy_success: boolean;
  codes_saved: boolean;
  set_codes_saved: (saved: boolean) => void;
  on_copy_codes: () => void;
  on_download_pdf: () => void;
  on_download_txt: () => void;
  on_print_codes: () => void;
  on_continue: () => void;
}

export interface ReviewSecurityStepProps {
  reduce_motion: boolean;
  review: RecoveryReviewInfo;
  account_address: string;
  on_navigate_sign_in: () => void;
}

export interface GuardHeldStepProps {
  reduce_motion: boolean;
  held_until: string | null;
  on_navigate_sign_in: () => void;
}

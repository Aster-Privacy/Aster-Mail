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
import { useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";

import { FullPageLoader } from "@/components/common/full_page_loader";
import { ErrorBoundary } from "@/components/ui/error_boundary";
import { use_registration } from "@/components/register/hooks/use_registration";
import { use_platform } from "@/hooks/use_platform";
import { RegisterStepAccount } from "@/components/register/register_step_account";
import { RegisterStepPassword } from "@/components/register/register_step_password";
import { RegisterStepKeys } from "@/components/register/register_step_keys";
import {
  RegisterStepRecoveryCodes,
  RegisterStepRecoveryEmail,
  RegisterStepRecoveryEmailVerification,
  RegisterStepRecoveryEmailGate,
} from "@/components/register/register_step_recovery";
import { RegisterStepPlanSelection } from "@/components/register/register_step_plan_selection";
import { RegisterStepAcademicOffer } from "@/components/register/register_step_academic_offer";
import { RegisterStepDownloadApps } from "@/components/register/register_step_download_apps";
import { RegisterStepNotifications } from "@/components/register/register_step_notifications";
import { RegisterStepAddresses } from "@/components/register/register_step_addresses";
import { RegisterStepCustomDomain } from "@/components/register/register_step_custom_domain";
import { RegisterStepSource } from "@/components/register/register_step_source";
import { RegisterStepBringMail } from "@/components/register/register_step_bring_mail";
import { RegisterStepSetupMail } from "@/components/register/register_step_setup_mail";
import { RegisterStepImportMail } from "@/components/register/register_step_import_mail";
import { RegisterStepInstallLimit } from "@/components/register/register_step_install_limit";

export default function MobileRegisterPage() {
  const reg = use_registration();
  const scroll_ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scroll_ref.current) scroll_ref.current.scrollTop = 0;
  }, [reg.step]);
  const { safe_area_insets } = use_platform();

  useEffect(() => {
    if (reg.step === "welcome") {
      reg.set_step("email");
    }
  }, [reg.step]);

  useEffect(() => {
    if (reg.step !== "plan_selection") return;
    import("@/pages/mobile/mobile_inbox").catch(() => undefined);
  }, [reg.step]);

  if (reg.auth_loading || reg.is_restoring || reg.has_existing_session) {
    return <FullPageLoader />;
  }

  const render_step_content = () => {
    switch (reg.step) {
      case "welcome":
      case "email":
        return <RegisterStepAccount reg={reg} />;
      case "password":
        return <RegisterStepPassword reg={reg} />;
      case "generating":
        return <RegisterStepKeys reg={reg} />;
      case "recovery_key":
        return <RegisterStepRecoveryCodes reg={reg} />;
      case "recovery_email":
        return <RegisterStepRecoveryEmail reg={reg} />;
      case "recovery_email_verification":
        return <RegisterStepRecoveryEmailVerification reg={reg} />;
      case "recovery_email_gate":
        return <RegisterStepRecoveryEmailGate reg={reg} />;
      case "install_limit":
        return <RegisterStepInstallLimit reg={reg} />;
      case "academic_offer":
        return <RegisterStepAcademicOffer reg={reg} />;
      case "plan_selection":
        return <RegisterStepPlanSelection reg={reg} />;
      case "download_apps":
        return <RegisterStepDownloadApps reg={reg} />;
      case "notifications":
        return <RegisterStepNotifications reg={reg} />;
      case "addresses":
        return <RegisterStepAddresses reg={reg} />;
      case "custom_domain":
        return <RegisterStepCustomDomain reg={reg} />;
      case "source":
        return <RegisterStepSource reg={reg} />;
      case "bring_mail":
        return <RegisterStepBringMail reg={reg} />;
      case "setup_mail":
        return <RegisterStepSetupMail reg={reg} />;
      case "import_mail":
        return <RegisterStepImportMail reg={reg} />;
      default:
        return <RegisterStepKeys reg={reg} />;
    }
  };

  return (
    <div
      ref={scroll_ref}
      className="fixed inset-0 overflow-y-auto bg-surf-primary"
      style={{
        paddingTop: safe_area_insets.top,
        paddingBottom: safe_area_insets.bottom,
      }}
    >
      <div className="flex min-h-full items-center justify-center px-5 py-8">
        <ErrorBoundary>
          <AnimatePresence mode="wait">{render_step_content()}</AnimatePresence>
        </ErrorBoundary>
      </div>
    </div>
  );
}

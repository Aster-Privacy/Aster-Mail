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
import { AnimatePresence } from "framer-motion";

import { RecoveryScreens } from "./recovery_screens";
import { use_recovery_flow } from "./use_recovery_flow";

import { ConfirmationModal } from "@/components/modals/confirmation_modal";

export default function ForgotPasswordPage() {
  const flow = use_recovery_flow();

  return (
    <div className="fixed inset-0 overflow-y-auto transition-colors duration-200 bg-surf-primary">
      <div className="flex min-h-full items-center justify-center px-5 py-10 sm:py-16">
        <AnimatePresence mode="wait">
          <RecoveryScreens key={flow.step} flow={flow} />
        </AnimatePresence>
      </div>
      <ConfirmationModal
        cancel_text={flow.t("common.cancel")}
        confirm_text={flow.t("auth.older_recovery_backup_confirm")}
        focus_cancel
        is_open={flow.asks_older_backup}
        message={flow.t("auth.older_recovery_backup_message")}
        on_cancel={flow.handle_decline_older_backup}
        on_confirm={flow.handle_accept_older_backup}
        title={flow.t("auth.older_recovery_backup_title")}
        variant="warning"
      />
    </div>
  );
}

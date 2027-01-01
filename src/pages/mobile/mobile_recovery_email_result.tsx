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
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { show_toast } from "@/components/toast/simple_toast";
import { use_auth } from "@/contexts/auth_context";
import { use_i18n } from "@/lib/i18n/context";

const RESULT_KEY = "recovery_email_verification_result";

export function MobileRecoveryEmailResult() {
  const { t } = use_i18n();
  const { is_authenticated } = use_auth();
  const { pathname } = useLocation();

  useEffect(() => {
    if (!is_authenticated || pathname === "/verify-recovery-email") return;

    const result = sessionStorage.getItem(RESULT_KEY);

    if (!result) return;
    sessionStorage.removeItem(RESULT_KEY);

    if (result === "success") {
      show_toast(t("auth.recovery_email_verified"), "success");
    } else {
      show_toast(t("auth.verification_failed"), "error");
    }
  }, [is_authenticated, pathname, t]);

  return null;
}

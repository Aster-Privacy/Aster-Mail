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

import { use_auth } from "@/contexts/auth_context";
import { resume_local_applies } from "@/services/mail_rules_local_apply";
import { ignore_error } from "@/lib/ignore_error";

const RESUME_DELAY_MS = 4000;

export function use_mail_rule_local_apply(): void {
  const { vault, user } = use_auth();
  const account_id = user?.id ?? null;

  useEffect(() => {
    if (!vault || !account_id) return;

    const timeout_id = setTimeout(() => {
      resume_local_applies(account_id).catch((caught) =>
        ignore_error("hooks/use_mail_rule_local_apply", caught),
      );
    }, RESUME_DELAY_MS);

    return () => clearTimeout(timeout_id);
  }, [vault, account_id]);
}

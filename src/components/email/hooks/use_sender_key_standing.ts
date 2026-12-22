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
import { useEffect, useState } from "react";

import { ignore_error } from "@/lib/ignore_error";
import { get_recipient_identity_status } from "@/services/crypto/recipient_identity_check";

export type SenderKeyStanding = "checking" | "retired" | "current";

export function use_sender_key_standing(
  email: string,
  active: boolean,
): SenderKeyStanding {
  const [checked, set_checked] = useState<{
    email: string;
    retired: boolean;
  } | null>(null);

  useEffect(() => {
    if (!active) return;

    let cancelled = false;

    get_recipient_identity_status(email)
      .then((status) => {
        if (!cancelled) set_checked({ email, retired: status === "retired" });
      })
      .catch((error) =>
        ignore_error(
          "components/email/hooks/use_sender_key_standing:check",
          error,
        ),
      );

    return () => {
      cancelled = true;
    };
  }, [email, active]);

  if (!checked || checked.email !== email) return "checking";

  return checked.retired ? "retired" : "current";
}

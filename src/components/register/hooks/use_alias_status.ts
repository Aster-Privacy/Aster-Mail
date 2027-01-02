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
import type { AddressStatus } from "@/components/register/hooks/use_address_status";

import { useEffect, useState } from "react";

import { check_alias_availability } from "@/services/api/aliases/crud";
import {
  has_valid_length,
  is_too_short,
} from "@/lib/onboarding/address_suggestions";

const CHECK_DELAY_MS = 500;

export function use_alias_status(
  local_part: string,
  domain: string,
  is_listed: boolean,
): AddressStatus {
  const [status, set_status] = useState<AddressStatus>("idle");

  useEffect(() => {
    let active = true;

    if (!has_valid_length(local_part) || local_part.endsWith(".")) {
      set_status(is_too_short(local_part) ? "too_short" : "idle");

      return;
    }
    if (is_listed) {
      set_status("taken");

      return;
    }
    set_status("checking");
    const timer = window.setTimeout(() => {
      check_alias_availability(local_part, domain)
        .catch(() => null)
        .then((response) => {
          if (!active) return;
          if (typeof response?.data?.available !== "boolean") {
            set_status("idle");
          } else {
            set_status(response.data.available ? "available" : "taken");
          }
        });
    }, CHECK_DELAY_MS);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [local_part, domain, is_listed]);

  return status;
}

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
import { useEffect, useRef, useState } from "react";

import { check_registration_availability } from "@/services/api/auth";
import {
  classify_availability_response,
  RESERVED_USERNAMES,
  type UsernameAvailability,
} from "@/components/register/username_availability";
import {
  address_candidates,
  has_valid_length,
  is_too_short,
  type AddressCandidate,
} from "@/lib/onboarding/address_suggestions";
import { signup_domains, type SignupDomain } from "@/lib/mail_domains";

export type AddressStatus =
  "idle" | "too_short" | "checking" | "available" | "taken";

const CHECK_DELAY_MS = 400;
const MAX_SUGGESTIONS = 3;
const MAX_LOOKUPS = 4;
const MAX_TAKEN_FOR_SUGGESTIONS = 4;
const MAX_TAKEN_ANSWERS = 7;

let taken_answers = 0;

const lookup = async (
  local_part: string,
  domain: string,
): Promise<UsernameAvailability> => {
  if (RESERVED_USERNAMES.has(local_part.replace(/\./g, ""))) return "taken";
  if (taken_answers >= MAX_TAKEN_ANSWERS) return "unknown";
  const result = classify_availability_response(
    await check_registration_availability(local_part, domain as SignupDomain),
  );

  if (result === "taken") taken_answers += 1;

  return result;
};

export function use_address_status(
  username: string,
  domain: string,
  display_name: string,
): { status: AddressStatus; suggestions: AddressCandidate[] } {
  const [status, set_status] = useState<AddressStatus>("idle");
  const [suggestions, set_suggestions] = useState<AddressCandidate[]>([]);

  const display_name_ref = useRef(display_name);

  display_name_ref.current = display_name;

  useEffect(() => {
    let active = true;

    set_status(is_too_short(username) ? "too_short" : "idle");
    set_suggestions([]);
    if (!has_valid_length(username) || username.endsWith(".")) return;
    set_status("checking");

    const run = async () => {
      const result = await lookup(username, domain);

      if (!active) return;
      if (result === "available") set_status("available");
      if (result !== "taken") {
        if (result !== "available") set_status("idle");

        return;
      }
      set_status("taken");

      const found: AddressCandidate[] = [];
      const candidates = address_candidates(
        username,
        display_name_ref.current,
        domain,
        signup_domains(),
      ).slice(0, MAX_LOOKUPS);

      for (const candidate of candidates) {
        if (taken_answers >= MAX_TAKEN_FOR_SUGGESTIONS) break;
        const next = await lookup(candidate.local_part, candidate.domain);

        if (!active) return;
        if (next === "rate_limited") break;
        if (next !== "available") continue;
        found.push(candidate);
        if (found.length === MAX_SUGGESTIONS) break;
      }
      set_suggestions(found);
    };
    const timer = window.setTimeout(
      () =>
        void run().catch(() => {
          if (active) {
            set_status((now) => (now === "checking" ? "idle" : now));
          }
        }),
      CHECK_DELAY_MS,
    );

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [username, domain]);

  return { status, suggestions };
}

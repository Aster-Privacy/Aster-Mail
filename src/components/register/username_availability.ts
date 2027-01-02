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
import type { ApiResponse } from "@/services/api/client";

export type UsernameAvailability =
  "available" | "taken" | "rate_limited" | "unknown";

export const RESERVED_USERNAMES = new Set([
  "admin",
  "administrator",
  "postmaster",
  "abuse",
  "noreply",
  "no-reply",
  "root",
  "hostmaster",
  "webmaster",
  "mailer-daemon",
  "security",
  "support",
  "help",
  "info",
  "contact",
  "billing",
  "legal",
  "privacy",
  "team",
  "mailer",
  "daemon",
  "system",
  "mail",
  "test",
  "nobody",
  "ops",
  "dev",
  "jobs",
  "compliance",
  "feedback",
  "newsletter",
  "operator",
  "sysadmin",
  "moderator",
  "staff",
  "official",
  "service",
  "noc",
  "cert",
  "hello",
  "press",
  "updates",
  "notifications",
  "alerts",
  "do-not-reply",
  "aster",
  "astermail",
  "asterprivacy",
  "walmart",
  "amazon",
  "microsoft",
  "apple",
  "google",
  "meta",
  "facebook",
  "instagram",
  "twitter",
  "netflix",
  "paypal",
  "stripe",
  "visa",
  "mastercard",
  "blackrock",
  "jpmorgan",
  "chase",
  "bankofamerica",
  "icbc",
  "wells",
  "fargo",
  "irs",
  "fbi",
  "cia",
  "nsa",
  "gov",
]);

interface AvailabilityShape {
  available?: unknown;
}

export function is_username_conflict_response(
  response: Pick<ApiResponse<unknown>, "code" | "server_code" | "status">,
): boolean {
  return (
    response.code === "USERNAME_IN_USE" ||
    response.server_code === "USERNAME_IN_USE" ||
    response.status === 409
  );
}

export function classify_availability_response(
  response: ApiResponse<AvailabilityShape>,
): UsernameAvailability {
  if (response.data && typeof response.data.available === "boolean") {
    return response.data.available ? "available" : "taken";
  }
  if (response.code === "RATE_LIMIT_EXCEEDED" || response.status === 429) {
    return "rate_limited";
  }
  if (is_username_conflict_response(response)) return "taken";

  return "unknown";
}

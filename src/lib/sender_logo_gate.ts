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
import {
  summarize_email_authentication,
  type EmailAuthResults,
} from "@/utils/email_authentication";

export interface SenderLogoAuthSource extends EmailAuthResults {
  is_spam?: boolean | null;
  phishing_level?: string | null;
  sender_aligned?: boolean | null;
  sender_verification?: string | null;
}

const RISKY_PHISHING_LEVELS = new Set(["suspicious", "dangerous"]);

export function sender_logo_auth_ok(
  source: SenderLogoAuthSource | null | undefined,
): boolean {
  if (!source) return true;
  if (source.is_spam === true) return false;
  if (source.phishing_level && RISKY_PHISHING_LEVELS.has(source.phishing_level)) {
    return false;
  }
  if (source.sender_aligned === false) return false;
  if (source.sender_verification === "invalid") return false;

  return summarize_email_authentication(source)?.verdict !== "failed";
}

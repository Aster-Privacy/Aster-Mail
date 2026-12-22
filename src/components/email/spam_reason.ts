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
import type { TranslationKey } from "@/lib/i18n/types";
import type { RawHeader } from "@/utils/message_header_details";

import { normalize_email_auth_status } from "@/utils/email_authentication";

const PLACED_BY_ASTER = "x-aster-spam";

export function spam_reason_key(
  raw_headers: RawHeader[] | null | undefined,
  dmarc_result?: string | null,
): TranslationKey {
  const placed = raw_headers?.[0];

  if (placed?.name.trim().toLowerCase() !== PLACED_BY_ASTER) {
    return "mail.spam_tip_general";
  }

  const [verdict, ...fields] = placed.value
    .split(";")
    .map((part) => part.trim().toLowerCase());
  const reason = fields
    .find((field) => field.startsWith("reason="))
    ?.slice("reason=".length);

  if (verdict === "no") return "mail.spam_tip_moved";
  if (verdict !== "yes") return "mail.spam_tip_general";
  if (reason === "sender-marked-spam") return "mail.spam_tip_sender";
  if (reason === "rule") return "mail.spam_tip_rule";
  if (reason !== "score") return "mail.spam_tip_general";

  return normalize_email_auth_status(dmarc_result).status === "fail"
    ? "mail.spam_tip_filter_unconfirmed"
    : "mail.spam_tip_filter";
}

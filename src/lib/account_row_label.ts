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
import type { StoredAccount } from "@/services/account_manager";
import type { TranslationKey } from "@/lib/i18n/types";

import { display_address } from "@/lib/display_address";
import {
  has_failed_shared_grant,
  has_pending_shared_grant,
} from "@/services/shared_grant_confirmation";

export interface AccountRowLabel {
  title: string;
  subtitle: string;
  awaiting_review: boolean;
  unverified: boolean;
}

export function account_row_label(
  account: StoredAccount,
  name: string,
  t: (key: TranslationKey, params?: Record<string, string | number>) => string,
): AccountRowLabel {
  if (account.kind !== "shared") {
    return {
      title: name,
      subtitle: account.user.display_email || account.user.email,
      awaiting_review: false,
      unverified: false,
    };
  }

  const awaiting_review = has_pending_shared_grant(account.id);
  const unverified = !awaiting_review && has_failed_shared_grant(account.id);
  const mailbox_address = display_address(account.user.email).text;

  if (!account.shared_by) {
    return {
      title: display_address(name).text,
      subtitle: mailbox_address,
      awaiting_review,
      unverified,
    };
  }

  return {
    title: mailbox_address,
    subtitle: t("shared_mailboxes.shared_by", {
      email: display_address(account.shared_by).text,
    }),
    awaiting_review,
    unverified,
  };
}

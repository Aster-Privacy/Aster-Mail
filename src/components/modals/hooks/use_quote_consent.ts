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
import { useCallback, useState } from "react";

import {
  quote_allowed_by_default,
  quote_may_be_sent,
  quote_recipient_set,
} from "@/lib/reply_quote";
import { is_body_shown, use_quote_basis } from "@/services/quote_basis_store";

interface UseQuoteConsentOptions {
  is_open: boolean;
  source_id: string | undefined;
  own_addresses: string[];
  session_id?: string;
}

interface quote_session {
  key: string | null;
  body_shown: boolean;
  confirmed_for: string[] | null;
}

export function use_quote_consent({
  is_open,
  source_id,
  own_addresses,
  session_id = "",
}: UseQuoteConsentOptions) {
  const basis = use_quote_basis(source_id);
  const session_key = is_open ? `${session_id}|${source_id ?? ""}` : null;
  const [session, set_session] = useState<quote_session>({
    key: null,
    body_shown: false,
    confirmed_for: null,
  });

  if (session.key !== session_key) {
    set_session({
      key: session_key,
      body_shown: is_open && is_body_shown(source_id),
      confirmed_for: null,
    });
  }

  const { body_shown, confirmed_for } = session;

  const allowed_by_default = useCallback(
    (recipients: string[]) =>
      quote_allowed_by_default({
        basis,
        body_shown,
        recipients,
        own_addresses,
      }),
    [basis, body_shown, own_addresses],
  );

  const may_send = useCallback(
    (recipients: string[], is_source_unclear = false) =>
      quote_may_be_sent({
        basis: is_source_unclear ? { kind: "unproven" } : basis,
        body_shown,
        recipients,
        own_addresses,
        confirmed_for,
      }),
    [basis, body_shown, own_addresses, confirmed_for],
  );

  const confirm_for = useCallback(
    (recipients: string[]) => {
      set_session((previous) => ({
        ...previous,
        confirmed_for: quote_recipient_set(recipients, own_addresses),
      }));
    },
    [own_addresses],
  );

  return {
    is_restricted: basis.kind !== "open",
    allowed_by_default,
    may_send,
    confirm_for,
  };
}

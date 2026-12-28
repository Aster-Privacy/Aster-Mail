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
import { useEffect, useMemo, useSyncExternalStore } from "react";

import {
  evaluate_sender_trust,
  type SenderTrust,
  type SenderTrustInput,
} from "@/lib/sender_trust";
import {
  get_sender_trust_context,
  saved_contact_name,
  subscribe_sender_trust_context,
  type SenderTrustContext,
} from "@/lib/sender_trust_store";
import {
  ensure_contact_email_index,
  is_contact_index_fresh,
  subscribe_contact_index,
} from "@/services/contact_email_index";
import {
  has_sender_identity_doubt,
  is_aster_trusted_sender,
} from "@/lib/utils";
import { same_address_ignoring_dots } from "@/utils/address_dots";

export interface SenderTrustMessage {
  sender_name?: string | null;
  sender_email?: string | null;
  display_sender_name?: string | null;
  display_sender_email?: string | null;
  reply_to?: string | null;
  spf_result?: string | null;
  dkim_result?: string | null;
  dmarc_result?: string | null;
  sender_aligned?: boolean | null;
  sender_verified?: boolean | null;
  sender_verified_domain?: string | null;
  is_external?: boolean | null;
  system_origin?: boolean | null;
  sender_verification?: string | null;
  item_type?: string | null;
  e2e_sender_bound?: boolean | null;
  sender_identity?: string | null;
}

export interface SenderTrustOverrides {
  shown_name?: string | null;
  shown_email?: string | null;
}

const OWN_OUTGOING_TYPES = new Set(["sent", "scheduled", "draft"]);

function recorded_status(raw: string | null | undefined): string {
  const value = (raw ?? "").trim().toLowerCase();

  return value === "missing" ? "" : value;
}

export function sender_trust_input(
  message: SenderTrustMessage,
  context: SenderTrustContext,
  overrides: SenderTrustOverrides = {},
): SenderTrustInput {
  const actual_email = message.sender_email ?? "";
  const email =
    overrides.shown_email ?? message.display_sender_email ?? actual_email;
  const name =
    overrides.shown_name ??
    message.display_sender_name ??
    message.sender_name ??
    "";
  const is_rewritten =
    email.trim().toLowerCase() !== actual_email.trim().toLowerCase();
  const aligned = message.sender_aligned ?? undefined;
  const dmarc = recorded_status(message.dmarc_result);
  const unrecorded =
    !recorded_status(message.spf_result) &&
    !recorded_status(message.dkim_result) &&
    !dmarc;
  const carrier_trusted =
    aligned === true ||
    (aligned === undefined && (unrecorded || dmarc === "pass"));
  const drop_auth = is_rewritten && carrier_trusted;
  const identity_doubt = has_sender_identity_doubt(message);
  const unbound_internal =
    message.is_external === false &&
    message.e2e_sender_bound === false &&
    message.sender_verification !== "verified" &&
    !is_aster_trusted_sender({
      sender_email: actual_email,
      system_origin: message.system_origin ?? undefined,
      is_external: message.is_external ?? undefined,
    });
  const drop_verified = is_rewritten || unbound_internal || identity_doubt;
  const actual_key = actual_email.trim().toLowerCase();
  const own_outgoing =
    !is_rewritten &&
    !identity_doubt &&
    OWN_OUTGOING_TYPES.has(message.item_type ?? "") &&
    actual_key !== "" &&
    context.own_addresses.some(
      (address) => address.trim().toLowerCase() === actual_key,
    );

  return {
    name,
    email,
    reply_to: message.reply_to ?? undefined,
    spf_result: drop_auth ? undefined : (message.spf_result ?? undefined),
    dkim_result: drop_auth ? undefined : (message.dkim_result ?? undefined),
    dmarc_result: drop_auth ? undefined : (message.dmarc_result ?? undefined),
    sender_aligned: drop_auth ? undefined : is_rewritten ? false : aligned,
    sender_verified: drop_verified
      ? false
      : (message.sender_verified ?? !!message.sender_verified_domain),
    sender_verified_domain: drop_verified
      ? undefined
      : (message.sender_verified_domain ?? undefined),
    is_internal:
      own_outgoing ||
      (!is_rewritten &&
        message.is_external === false &&
        message.sender_verification !== "invalid"),
    internal_route: !is_rewritten && message.is_external === false,
    own_addresses: context.own_addresses,
    contacts: context.contacts,
  };
}

export function is_sender_judged(
  item_type: string | null | undefined,
  message: Pick<SenderTrustMessage, "sender_email" | "sender_identity">,
  own_addresses: readonly string[],
): boolean {
  if ((item_type ?? "received") === "received") return true;

  return (
    has_sender_identity_doubt(message) &&
    !own_addresses.some((address) =>
      same_address_ignoring_dots(address, message.sender_email ?? ""),
    )
  );
}

export function trusted_sender_name(
  trust: SenderTrust | null | undefined,
  raw_name: string | null | undefined,
  placeholder: string,
): string {
  if (!trust) return raw_name || placeholder;

  const saved_name = trust.show_identity_marks
    ? saved_contact_name(trust.address)
    : "";

  return saved_name || trust.name || trust.address || placeholder;
}

export function sender_trust_for(
  message: SenderTrustMessage,
  overrides: SenderTrustOverrides = {},
): SenderTrust {
  return evaluate_sender_trust(
    sender_trust_input(message, get_sender_trust_context(), overrides),
  );
}

export function use_sender_trust_context(): SenderTrustContext {
  useEffect(() => {
    void ensure_contact_email_index();

    return subscribe_contact_index(() => {
      if (!is_contact_index_fresh()) void ensure_contact_email_index();
    });
  }, []);

  return useSyncExternalStore(
    subscribe_sender_trust_context,
    get_sender_trust_context,
    get_sender_trust_context,
  );
}

export interface SearchSenderTrustSource {
  sender_name: string;
  sender_email: string;
  actual_sender_email?: string;
  avatar_url?: string;
  item_type?: string;
  is_outgoing?: boolean;
  is_external?: boolean;
  system_origin?: boolean;
  sender_verification?: string;
  sender_aligned?: boolean;
  spf_result?: string;
  dkim_result?: string;
  dmarc_result?: string;
}

export function use_search_sender_trust(
  result: SearchSenderTrustSource,
  placeholder: string,
): {
  shown_name: string;
  marks_hidden: boolean;
} {
  const evaluated = use_sender_trust({
    sender_name: result.sender_name,
    sender_email: result.actual_sender_email ?? result.sender_email,
    display_sender_email: result.sender_email,
    spf_result: result.spf_result,
    dkim_result: result.dkim_result,
    dmarc_result: result.dmarc_result,
    sender_aligned: result.sender_aligned,
    is_external: result.is_external ?? true,
    system_origin: result.system_origin,
    sender_verification: result.sender_verification,
    item_type: result.item_type,
  });

  if (result.is_outgoing === true) {
    return {
      shown_name: saved_contact_name(result.sender_email) || result.sender_name,
      marks_hidden: false,
    };
  }

  return {
    shown_name: trusted_sender_name(evaluated, result.sender_name, placeholder),
    marks_hidden: !evaluated.show_identity_marks,
  };
}

export function use_sender_trust(
  message: SenderTrustMessage,
  overrides: SenderTrustOverrides = {},
): SenderTrust {
  const context = use_sender_trust_context();
  const {
    sender_name,
    sender_email,
    display_sender_name,
    display_sender_email,
    reply_to,
    spf_result,
    dkim_result,
    dmarc_result,
    sender_aligned,
    sender_verified,
    sender_verified_domain,
    is_external,
    system_origin,
    sender_verification,
    item_type,
    e2e_sender_bound,
    sender_identity,
  } = message;
  const { shown_name, shown_email } = overrides;

  return useMemo(
    () =>
      evaluate_sender_trust(
        sender_trust_input(
          {
            sender_name,
            sender_email,
            display_sender_name,
            display_sender_email,
            reply_to,
            spf_result,
            dkim_result,
            dmarc_result,
            sender_aligned,
            sender_verified,
            sender_verified_domain,
            is_external,
            system_origin,
            sender_verification,
            item_type,
            e2e_sender_bound,
            sender_identity,
          },
          context,
          { shown_name, shown_email },
        ),
      ),
    [
      context,
      sender_name,
      sender_email,
      display_sender_name,
      display_sender_email,
      reply_to,
      spf_result,
      dkim_result,
      dmarc_result,
      sender_aligned,
      sender_verified,
      sender_verified_domain,
      is_external,
      system_origin,
      sender_verification,
      item_type,
      e2e_sender_bound,
      sender_identity,
      shown_name,
      shown_email,
    ],
  );
}

//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { split_outside_quotes } from "@/lib/address_scans";
import { EMAIL_REGEX, get_email_username } from "@/lib/utils";
import { parse_address, type ParsedAddress } from "@/utils/reply_to";
import { decode_header_for_display } from "@/services/import/mime_utils";

export type ForwardingService = "simplelogin" | "addy" | "addy_custom";

export interface ForwardedAliasInfo {
  service: ForwardingService;
  original: ParsedAddress;
  reverse_alias: ParsedAddress;
}

export interface ForwardingDisplay {
  display_sender_name: string;
  display_sender_email: string;
  forwarding_service: ForwardingService;
}

interface HeaderLike {
  name: string;
  value: string;
}

const SIMPLELOGIN_DOMAINS = [
  "simplelogin.co",
  "simplelogin.com",
  "simplelogin.fr",
  "simplelogin.io",
  "slmail.me",
  "slmails.com",
  "silomails.com",
  "aleeas.com",
  "8alias.com",
  "8shield.net",
  "dralias.com",
];

const ADDY_DOMAINS = [
  "addy.io",
  "anonaddy.me",
  "anonaddy.com",
  "4wrd.cc",
  "mailer.me",
  "addymail.com",
];

export const FORWARDING_HEADER_NAMES: readonly string[] = [
  "reply-to",
  "x-simplelogin-type",
  "x-simplelogin-original-from",
  "x-simplelogin-envelope-from",
  "x-anonaddy-original-sender",
  "x-anonaddy-original-from-header",
  "x-anonaddy-original-reply-to-header",
  "x-anonaddy-authentication-results",
];

const MAX_DISPLAY_NAME_LENGTH = 128;
const MAX_HEADER_VALUE_LENGTH = 998;
const NAME_CONTROL_CHARS =
  /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g;

function domain_of(email: string): string {
  const at = email.lastIndexOf("@");

  return at >= 0 ? email.slice(at + 1).toLowerCase() : "";
}

function matches_forwarder(email: string, domains: string[]): boolean {
  const domain = domain_of(email);

  return domains.some((d) => domain === d || domain.endsWith(`.${d}`));
}

function find_header(
  raw_headers: HeaderLike[],
  name: string,
): string | undefined {
  const target = name.toLowerCase();
  const values = raw_headers
    .filter((h) => h.name.toLowerCase() === target)
    .map((h) => (typeof h.value === "string" ? h.value.trim() : ""))
    .filter(Boolean);

  if (values.length === 0) return undefined;
  if (values.some((v) => v !== values[0])) return undefined;
  if (values[0].length > MAX_HEADER_VALUE_LENGTH) return undefined;

  return values[0];
}

function clean_display_name(name: string | undefined): string | undefined {
  if (!name) return undefined;
  const decoded = decode_header_for_display(name)
    .replace(NAME_CONTROL_CHARS, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^"(.*)"$/, "$1")
    .trim();

  if (!decoded) return undefined;

  return decoded.length > MAX_DISPLAY_NAME_LENGTH
    ? decoded.slice(0, MAX_DISPLAY_NAME_LENGTH).trim()
    : decoded;
}

export function parse_original_sender(
  value: string | undefined,
): ParsedAddress | undefined {
  if (!value) return undefined;
  const parsed = parse_address(value);

  if (!parsed?.email) return undefined;

  return { name: clean_display_name(parsed.name), email: parsed.email };
}

function addy_dmarc_failed(raw_headers: HeaderLike[]): boolean {
  const target = "x-anonaddy-authentication-results";

  return raw_headers.some(
    (h) =>
      h.name.toLowerCase() === target &&
      typeof h.value === "string" &&
      /\bdmarc\s*=\s*fail\b/i.test(h.value),
  );
}

function same_email(a: string, b: string): boolean {
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}

export function detect_forwarded_alias(
  raw_headers: HeaderLike[] | undefined,
  literal_from: { name?: string; email: string } | undefined,
): ForwardedAliasInfo | undefined {
  if (!raw_headers || raw_headers.length === 0) return undefined;
  if (!literal_from?.email) return undefined;

  const reverse_alias: ParsedAddress = {
    name: literal_from.name || undefined,
    email: literal_from.email,
  };

  const sl_type = find_header(raw_headers, "X-SimpleLogin-Type");
  const sl_original = find_header(raw_headers, "X-SimpleLogin-Original-From");
  const sl_envelope = find_header(raw_headers, "X-SimpleLogin-Envelope-From");

  if (
    (sl_original || sl_envelope) &&
    matches_forwarder(reverse_alias.email, SIMPLELOGIN_DOMAINS)
  ) {
    const is_forward = !sl_type || /forward/i.test(sl_type);

    if (is_forward) {
      const original =
        parse_original_sender(sl_original) ??
        parse_original_sender(sl_envelope);

      if (original?.email && !same_email(original.email, reverse_alias.email)) {
        return { service: "simplelogin", original, reverse_alias };
      }
    }
  }

  const addy_from_header = find_header(
    raw_headers,
    "X-AnonAddy-Original-From-Header",
  );
  const addy_original = find_header(raw_headers, "X-AnonAddy-Original-Sender");

  if (
    (addy_from_header || addy_original) &&
    matches_forwarder(reverse_alias.email, ADDY_DOMAINS) &&
    !addy_dmarc_failed(raw_headers)
  ) {
    const original =
      parse_original_sender(addy_from_header) ??
      parse_original_sender(addy_original);

    if (original?.email && !same_email(original.email, reverse_alias.email)) {
      return { service: "addy", original, reverse_alias };
    }
  }

  return undefined;
}

export interface ForwardingAuthResults {
  dkim_result?: string;
  dmarc_result?: string | null;
  sender_aligned?: boolean | null;
}

function auth_status(raw: string | null | undefined): string {
  const value = (raw ?? "").trim().toLowerCase();

  return value === "missing" ? "" : value;
}

export function is_forwarder_authenticated(
  auth: ForwardingAuthResults | undefined,
): boolean {
  const dkim = auth_status(auth?.dkim_result);
  const dmarc = auth_status(auth?.dmarc_result);

  if (auth?.sender_aligned === false) return false;
  if (auth?.sender_aligned === true) return true;
  if (!dkim && !dmarc) return true;
  if (dmarc === "pass") return true;
  if (dmarc && dmarc !== "none") return false;

  return dkim === "pass";
}

function is_known_forwarder(email: string): boolean {
  return (
    matches_forwarder(email, ADDY_DOMAINS) ||
    matches_forwarder(email, SIMPLELOGIN_DOMAINS)
  );
}

export function decode_custom_domain_forward_address(
  from_email: string,
): string | undefined {
  const trimmed = from_email.trim();

  if (!EMAIL_REGEX.test(trimmed)) return undefined;
  const at = trimmed.lastIndexOf("@");

  if (at <= 0) return undefined;
  const local = trimmed.slice(0, at);
  const plus = local.lastIndexOf("+");

  if (plus <= 0) return undefined;
  const tag = local.slice(plus + 1);

  if (tag.split("=").length !== 2) return undefined;
  const eq = tag.lastIndexOf("=");
  const decoded = `${tag.slice(0, eq)}@${tag.slice(eq + 1)}`;

  if (!EMAIL_REGEX.test(decoded)) return undefined;

  return decoded;
}

function is_custom_forward_authenticated(
  auth: ForwardingAuthResults | undefined,
): boolean {
  if (!auth) return false;
  if (auth.sender_aligned === false) return false;
  if (auth.dmarc_result === undefined || auth.dmarc_result === null) {
    return auth.sender_aligned === true;
  }

  return auth_status(auth.dmarc_result) === "pass";
}

function header_present(raw_headers: HeaderLike[], name: string): boolean {
  const target = name.toLowerCase();

  return raw_headers.some((h) => h.name.toLowerCase() === target);
}

function local_part_of(email: string): string {
  const at = email.lastIndexOf("@");

  return at >= 0 ? email.slice(0, at).toLowerCase() : "";
}

function decode_reply_to_forward_address(
  raw_headers: HeaderLike[],
  from_email: string,
): string | undefined {
  const reply_to_value = find_header(raw_headers, "Reply-To");

  if (!reply_to_value) return undefined;
  const addresses = split_outside_quotes(reply_to_value);

  if (addresses.length !== 1) return undefined;
  const reply_to = parse_address(addresses[0]);

  if (!reply_to?.email) return undefined;
  if (domain_of(reply_to.email) !== domain_of(from_email)) return undefined;

  const from_local = local_part_of(from_email);
  const reply_email = reply_to.email.trim();
  const reply_local = local_part_of(reply_email);

  if (!from_local || !reply_local.startsWith(`${from_local}+`)) {
    return undefined;
  }
  const tag = reply_email.slice(
    from_local.length + 1,
    reply_email.lastIndexOf("@"),
  );
  const eq = tag.lastIndexOf("=");

  if (eq <= 0) return undefined;
  const decoded = `${tag.slice(0, eq)}@${tag.slice(eq + 1)}`;

  return EMAIL_REGEX.test(decoded) ? decoded : undefined;
}

export function detect_custom_domain_forward(
  raw_headers: HeaderLike[] | undefined,
  literal_from: { name?: string; email: string } | undefined,
  auth: ForwardingAuthResults | undefined,
): ForwardedAliasInfo | undefined {
  if (!raw_headers || raw_headers.length === 0) return undefined;
  if (!literal_from?.email) return undefined;
  if (is_known_forwarder(literal_from.email)) return undefined;

  const from_decoded = decode_custom_domain_forward_address(literal_from.email);
  const reply_decoded = from_decoded
    ? undefined
    : decode_reply_to_forward_address(raw_headers, literal_from.email);
  const decoded = from_decoded ?? reply_decoded;

  if (!decoded) return undefined;
  if (!is_custom_forward_authenticated(auth)) return undefined;
  if (addy_dmarc_failed(raw_headers)) return undefined;

  const sender_header = "X-AnonAddy-Original-Sender";
  const from_header_name = "X-AnonAddy-Original-From-Header";
  const sender_value = find_header(raw_headers, sender_header);
  const from_header_value = find_header(raw_headers, from_header_name);

  if (!sender_value && header_present(raw_headers, sender_header)) {
    return undefined;
  }
  if (!from_header_value && header_present(raw_headers, from_header_name)) {
    return undefined;
  }

  const from_header = parse_original_sender(from_header_value);
  const bound = sender_value
    ? parse_original_sender(sender_value)
    : from_header;

  if (!bound?.email) return undefined;
  if (same_email(bound.email, literal_from.email)) return undefined;

  const original_reply_to = reply_decoded
    ? parse_original_sender(
        find_header(raw_headers, "X-AnonAddy-Original-Reply-To-Header"),
      )
    : undefined;
  const is_bound =
    same_email(bound.email, decoded) ||
    (!!original_reply_to?.email &&
      same_email(original_reply_to.email, decoded));

  if (!is_bound) return undefined;

  const name =
    from_header && same_email(from_header.email, bound.email)
      ? from_header.name
      : undefined;

  return {
    service: "addy_custom",
    original: { name, email: bound.email },
    reverse_alias: {
      name: literal_from.name || undefined,
      email: literal_from.email,
    },
  };
}

export function custom_forward_via_domain(
  item: SenderDisplayFields,
): string | null {
  const shown = item.display_sender_email?.trim();
  const literal = item.sender_email?.trim();

  if (!shown || !literal) return null;
  if (is_known_forwarder(literal)) return null;
  if (
    item.forwarding_service === "addy_custom" &&
    !same_email(shown, literal)
  ) {
    return domain_of(literal) || null;
  }
  const decoded = decode_custom_domain_forward_address(literal);

  if (!decoded || !same_email(decoded, shown)) return null;

  return domain_of(literal) || null;
}

export function resolve_forwarding_display(
  from: { name?: string; email: string } | undefined,
  raw_headers: HeaderLike[] | undefined,
  auth?: ForwardingAuthResults,
): ForwardingDisplay | undefined {
  const literal = from?.email
    ? { name: from.name, email: from.email }
    : undefined;
  const forwarded =
    (is_forwarder_authenticated(auth)
      ? detect_forwarded_alias(raw_headers, literal)
      : undefined) ?? detect_custom_domain_forward(raw_headers, literal, auth);

  if (!forwarded) return undefined;

  return {
    display_sender_name:
      forwarded.original.name ||
      get_email_username(forwarded.original.email) ||
      forwarded.original.email,
    display_sender_email: forwarded.original.email,
    forwarding_service: forwarded.service,
  };
}

export interface SenderDisplayFields {
  sender_name?: string;
  sender_email?: string;
  display_sender_name?: string;
  display_sender_email?: string;
  forwarding_service?: string;
}

export function displayed_sender(item: SenderDisplayFields): {
  name: string;
  email: string;
} {
  if (item.display_sender_email) {
    return {
      name: item.display_sender_name || item.display_sender_email,
      email: item.display_sender_email,
    };
  }

  return {
    name: item.sender_name || "",
    email: item.sender_email || "",
  };
}

export function envelope_display_sender(
  envelope: {
    from?: { name?: string; email: string };
    raw_headers?: HeaderLike[];
  },
  auth?: ForwardingAuthResults,
): { name: string; email: string } {
  return displayed_sender({
    sender_name: envelope.from?.name,
    sender_email: envelope.from?.email,
    ...resolve_forwarding_display(envelope.from, envelope.raw_headers, auth),
  });
}

export function forwarding_address(item: SenderDisplayFields): string | null {
  const shown = item.display_sender_email?.trim();
  const literal = item.sender_email?.trim();

  if (!shown || !literal) return null;
  if (same_email(shown, literal)) return null;

  return literal;
}

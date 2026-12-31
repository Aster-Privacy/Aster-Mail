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
import type { SenderVerificationStatus } from "@/types/email";

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import { app_locale } from "@/utils/date_format";
import { ACCOUNT_DOMAINS } from "@/lib/mail_domains";

export const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function format_bytes(bytes: number): string {
  if (!bytes || !Number.isFinite(bytes) || bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB", "TB", "PB"];
  const i = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1,
  );
  const value = bytes / Math.pow(1024, i);
  const digits = i > 0 && value < 10 ? 1 : 0;

  return `${format_decimal(value, digits)} ${units[i]}`;
}

const number_formatter_cache = new Map<string, Intl.NumberFormat>();

function number_formatter(
  locale: string | undefined,
  options?: Intl.NumberFormatOptions,
): Intl.NumberFormat {
  const key = `${locale ?? ""}|${options ? JSON.stringify(options) : ""}`;
  const cached = number_formatter_cache.get(key);

  if (cached) return cached;

  const created = new Intl.NumberFormat(locale, options);

  number_formatter_cache.set(key, created);

  return created;
}

export function format_decimal(value: number, digits: number): string {
  try {
    return number_formatter(app_locale(), {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).format(value);
  } catch {
    return value.toFixed(digits);
  }
}

export function format_number(value: number): string {
  if (!Number.isFinite(value)) return String(value);

  try {
    return number_formatter(app_locale()).format(value);
  } catch {
    return String(value);
  }
}

export function normalize_untrusted_url(value: string): string {
  return value
    .normalize("NFC")
    .replace(
      /[\u0000-\u001F\u007F-\u009F\u200B-\u200F\u2028\u2029\u202A-\u202E\u2060\u2066-\u2069\uFEFF]/g,
      "",
    )
    .trim();
}

const OFFICIAL_SENDER_DOMAINS = new Set<string>(ACCOUNT_DOMAINS);

function official_sender_parts(
  email?: string | null,
): { local_part: string; domain: string } | null {
  if (!email) return null;
  const parts = email.trim().toLowerCase().split("@");

  if (parts.length !== 2) return null;

  const [local_part, domain] = parts;

  if (!local_part || !domain) return null;
  if (!OFFICIAL_SENDER_DOMAINS.has(domain)) return null;

  return { local_part, domain };
}

export function is_astermail_sender(
  _sender_name?: string | null,
  sender_email?: string | null,
): boolean {
  return official_sender_parts(sender_email) !== null;
}

const SYSTEM_SENDER_ROLES = new Set([
  "noreply",
  "no-reply",
  "updates",
  "mailer-daemon",
  "postmaster",
]);

export interface SenderTrustSource {
  sender_email?: string | null;
  sender?: { email?: string | null } | string | null;
  system_origin?: boolean;
  is_external?: boolean;
  sender_verification?: SenderVerificationStatus;
  sender_identity?: string | null;
}

export function has_sender_identity_doubt(
  source: { sender_identity?: string | null } | null | undefined,
): boolean {
  return (
    source?.sender_identity === "first_contact" ||
    source?.sender_identity === "unproven" ||
    source?.sender_identity === "unverified" ||
    source?.sender_identity === "mismatch"
  );
}

function trust_source_address(source: SenderTrustSource): string | null {
  if (source.sender_email) return source.sender_email;

  if (source.sender && typeof source.sender === "object") {
    return source.sender.email ?? null;
  }

  return null;
}

export function has_system_origin(source: SenderTrustSource): boolean {
  return (
    source.system_origin === true &&
    source.is_external !== true &&
    !has_sender_identity_doubt(source)
  );
}

export function is_spam_reportable(source: SenderTrustSource): boolean {
  return !has_system_origin(source) && !is_official_sender(source);
}

export function spam_reportable_only<T extends SenderTrustSource>(
  sources: T[],
): T[] {
  return sources.filter(is_spam_reportable);
}

export function is_official_address(email?: string | null): boolean {
  const parts = official_sender_parts(email);

  if (!parts) return false;

  if (OFFICIAL_SENDER_ADDRESSES.has(`${parts.local_part}@${parts.domain}`)) {
    return true;
  }

  return OFFICIAL_SENDER_ROLES.has(parts.local_part);
}

export function is_system_address(email?: string | null): boolean {
  const parts = official_sender_parts(email);

  if (!parts) return false;

  return SYSTEM_SENDER_ROLES.has(parts.local_part);
}

export function is_system_email(source: SenderTrustSource): boolean {
  if (!has_system_origin(source)) return false;

  return is_system_address(trust_source_address(source));
}

// Every role here MUST also be a reserved username and reserved alias in the
// backend (RESERVED_USERNAMES, RESERVED_ALIAS_NAMES); otherwise a user could
// register the address and earn the official badge.
const OFFICIAL_SENDER_ROLES = new Set([
  "hello",
  "support",
  "security",
  "privacy",
  "billing",
  "abuse",
  "legal",
  "press",
  "team",
  "noreply",
  "no-reply",
  "updates",
]);

const OFFICIAL_SENDER_ADDRESSES = new Set(["findley@aster.cx"]);

export function trust_source_for_display(
  source: SenderTrustSource,
  displayed_email?: string | null,
): SenderTrustSource {
  const shown = (displayed_email ?? trust_source_address(source) ?? "")
    .trim()
    .toLowerCase();
  const actual = (trust_source_address(source) ?? "").trim().toLowerCase();

  if (!shown || shown !== actual) return { sender_email: displayed_email };

  return source;
}

export function is_official_sender(source: SenderTrustSource): boolean {
  if (!is_official_address(trust_source_address(source))) return false;
  if (has_sender_identity_doubt(source)) return false;

  if (has_system_origin(source)) return true;

  return (
    source.is_external === false && source.sender_verification === "verified"
  );
}

export function is_aster_trusted_sender(source: SenderTrustSource): boolean {
  return is_system_email(source) || is_official_sender(source);
}

export function get_email_username(email: string | null | undefined): string {
  return email?.split("@")[0] || "";
}

export function get_root_domain(domain: string): string {
  const parts = domain.toLowerCase().split(".");

  if (parts.length <= 2) return domain.toLowerCase();

  const TWO_PART_TLDS = new Set([
    "co.uk",
    "co.jp",
    "co.kr",
    "co.nz",
    "co.za",
    "co.in",
    "co.id",
    "co.th",
    "co.il",
    "co.ke",
    "co.tz",
    "co.ug",
    "co.ao",
    "co.bw",
    "co.cr",
    "co.ve",
    "com.au",
    "com.br",
    "com.cn",
    "com.mx",
    "com.sg",
    "com.hk",
    "com.tw",
    "com.ar",
    "com.co",
    "com.my",
    "com.ph",
    "com.pk",
    "com.tr",
    "com.ua",
    "com.vn",
    "com.eg",
    "com.ng",
    "com.pe",
    "com.ec",
    "com.bd",
    "com.kw",
    "com.sa",
    "com.qa",
    "com.om",
    "com.lb",
    "com.gt",
    "com.do",
    "com.uy",
    "net.au",
    "net.br",
    "net.cn",
    "net.nz",
    "org.au",
    "org.uk",
    "org.nz",
    "org.za",
    "org.br",
    "org.cn",
    "ac.uk",
    "ac.jp",
    "ac.kr",
    "ac.nz",
    "ac.za",
    "ac.in",
    "gov.uk",
    "gov.au",
    "gov.br",
    "gov.cn",
    "edu.au",
    "edu.cn",
    "edu.hk",
    "ne.jp",
    "or.jp",
    "or.kr",
  ]);

  const last_two = parts.slice(-2).join(".");

  if (TWO_PART_TLDS.has(last_two)) {
    return parts.slice(-3).join(".");
  }

  return parts.slice(-2).join(".");
}

export function get_email_domain(email: string): string {
  const domain = email.split("@")[1] || "";

  return get_root_domain(domain);
}

export type Platform = "mac" | "windows" | "linux" | "unknown";

let cached_platform: Platform | null = null;

export function detect_platform(): Platform {
  if (typeof window === "undefined") return "unknown";

  if (cached_platform !== null) return cached_platform;

  const nav = navigator as Navigator & {
    userAgentData?: { platform: string };
  };

  if (nav.userAgentData?.platform) {
    const platform = nav.userAgentData.platform.toLowerCase();

    if (platform === "macos") {
      cached_platform = "mac";
    } else if (platform === "windows") {
      cached_platform = "windows";
    } else if (platform === "linux" || platform === "chromeos") {
      cached_platform = "linux";
    } else {
      cached_platform = "unknown";
    }

    return cached_platform;
  }

  const platform = navigator.platform.toLowerCase();

  if (platform.includes("mac")) {
    cached_platform = "mac";
  } else if (platform.includes("win")) {
    cached_platform = "windows";
  } else if (platform.includes("linux") || platform.includes("x11")) {
    cached_platform = "linux";
  } else {
    cached_platform = "unknown";
  }

  return cached_platform;
}

export function is_mac_platform(): boolean {
  return detect_platform() === "mac";
}

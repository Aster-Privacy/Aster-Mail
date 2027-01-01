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
export const NEW_MAIN_DOMAIN = "aster.me";
export const LEGACY_MAIN_DOMAIN = "astermail.org";
export const SHORT_DOMAIN = "aster.cx";

export type SignupDomain = "aster.me" | "astermail.org" | "aster.cx";

export function is_new_domain_live(): boolean {
  return import.meta.env.VITE_NEW_DOMAIN_LIVE === "true";
}

export function signup_domains(): readonly SignupDomain[] {
  return is_new_domain_live()
    ? [NEW_MAIN_DOMAIN, LEGACY_MAIN_DOMAIN]
    : [LEGACY_MAIN_DOMAIN];
}

export function owner_address_domains(
  predates_new_domain: boolean | undefined,
): readonly SignupDomain[] {
  return !is_new_domain_live() || predates_new_domain === true
    ? primary_address_domains()
    : signup_domains();
}

export function default_signup_domain(): SignupDomain {
  return signup_domains()[0] ?? LEGACY_MAIN_DOMAIN;
}

export function parse_signup_domain(raw: unknown): SignupDomain | null {
  return signup_domains().find((domain) => domain === raw) ?? null;
}

export function primary_address_domains(): readonly SignupDomain[] {
  return is_new_domain_live()
    ? [NEW_MAIN_DOMAIN, LEGACY_MAIN_DOMAIN, SHORT_DOMAIN]
    : [LEGACY_MAIN_DOMAIN, SHORT_DOMAIN];
}

export function sign_in_menu_domains(): readonly SignupDomain[] {
  return primary_address_domains().filter((domain) => domain !== SHORT_DOMAIN);
}

export const ACCOUNT_DOMAINS: readonly SignupDomain[] = [
  NEW_MAIN_DOMAIN,
  LEGACY_MAIN_DOMAIN,
  SHORT_DOMAIN,
];

export function is_account_domain(raw: unknown): raw is SignupDomain {
  return ACCOUNT_DOMAINS.some((domain) => domain === raw);
}

export function to_account_domain(raw: unknown): SignupDomain | null {
  return is_account_domain(raw) ? raw : null;
}

export function changeable_primary_domains(
  offered: readonly string[] | undefined,
): readonly string[] {
  const usable = ACCOUNT_DOMAINS.filter((domain) => offered?.includes(domain));

  return usable.length > 0 ? usable : [LEGACY_MAIN_DOMAIN, SHORT_DOMAIN];
}

export function limit_to_offered_domains(
  known: readonly string[],
  offered: unknown,
): readonly string[] {
  const primary: readonly string[] = [
    NEW_MAIN_DOMAIN,
    LEGACY_MAIN_DOMAIN,
    SHORT_DOMAIN,
  ];

  if (
    !Array.isArray(offered) ||
    !primary.some((domain) => offered.includes(domain))
  ) {
    return known.filter((domain) => domain !== NEW_MAIN_DOMAIN);
  }

  return known.filter(
    (domain) => !primary.includes(domain) || offered.includes(domain),
  );
}

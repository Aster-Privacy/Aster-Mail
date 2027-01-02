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
export type MailProvider =
  "gmail" | "outlook" | "yahoo" | "icloud" | "proton" | "other";

const MAIL_PROVIDERS: readonly MailProvider[] = [
  "gmail",
  "outlook",
  "yahoo",
  "icloud",
  "proton",
  "other",
];

export const to_mail_provider = (value: unknown): MailProvider | null =>
  MAIL_PROVIDERS.find((provider) => provider === value) ?? null;

export interface ProviderMatch {
  provider: MailProvider;
  address: string;
  corrected: boolean;
}

const EXACT_DOMAINS: Record<string, MailProvider> = {
  "gmail.com": "gmail",
  "googlemail.com": "gmail",
  "outlook.com": "outlook",
  "hotmail.com": "outlook",
  "live.com": "outlook",
  "msn.com": "outlook",
  "ymail.com": "yahoo",
  "rocketmail.com": "yahoo",
  "icloud.com": "icloud",
  "me.com": "icloud",
  "mac.com": "icloud",
  "proton.me": "proton",
  "protonmail.com": "proton",
  "protonmail.ch": "proton",
  "pm.me": "proton",
};

const DOMAIN_FAMILIES: [RegExp, MailProvider][] = [
  [/^(outlook|hotmail|live)\.[a-z]{2,3}(\.[a-z]{2})?$/, "outlook"],
  [/^yahoo\.[a-z]{2,3}(\.[a-z]{2})?$/, "yahoo"],
];

const DOMAIN_TYPOS: Record<string, string> = {
  "gmial.com": "gmail.com",
  "gmai.com": "gmail.com",
  "gmal.com": "gmail.com",
  "gamil.com": "gmail.com",
  "gnail.com": "gmail.com",
  "gmail.co": "gmail.com",
  "gmail.con": "gmail.com",
  "hotmial.com": "hotmail.com",
  "hotmai.com": "hotmail.com",
  "hotmail.con": "hotmail.com",
  "outlok.com": "outlook.com",
  "outloo.com": "outlook.com",
  "outlook.con": "outlook.com",
  "yaho.com": "yahoo.com",
  "yahooo.com": "yahoo.com",
  "yahoo.con": "yahoo.com",
  "iclod.com": "icloud.com",
  "icloud.con": "icloud.com",
  "protonmai.com": "protonmail.com",
  "proton.em": "proton.me",
};

const provider_for_domain = (domain: string): MailProvider => {
  const exact = EXACT_DOMAINS[domain];

  if (exact) return exact;
  const family = DOMAIN_FAMILIES.find(([pattern]) => pattern.test(domain));

  return family ? family[1] : "other";
};

export function recognize_provider(input: string): ProviderMatch | null {
  const address = input.replace(/\s+/g, "").toLowerCase();
  const at_index = address.lastIndexOf("@");
  const domain = address.slice(at_index + 1);

  if (!domain.includes(".") || domain.endsWith(".")) return null;
  const fixed = DOMAIN_TYPOS[domain] ?? domain;
  const corrected = fixed !== domain;

  return {
    provider: provider_for_domain(fixed),
    address: address.slice(0, at_index + 1) + fixed,
    corrected,
  };
}

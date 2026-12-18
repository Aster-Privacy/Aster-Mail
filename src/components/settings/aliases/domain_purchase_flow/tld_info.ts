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
import { domain_tld } from "../domain_results_utils";

export type tld_kind = "generic" | "https" | "country_open" | "country_local";

export interface tld_info {
  tld: string;
  kind: tld_kind;
  region: string | null;
}

const HTTPS_TLDS = new Set([
  "app",
  "dev",
  "page",
  "new",
  "day",
  "foo",
  "esq",
  "bank",
  "insurance",
]);

const OPEN_COUNTRY_TLDS = new Set([
  "io",
  "me",
  "co",
  "ai",
  "tv",
  "cc",
  "fm",
  "gg",
  "sh",
  "ac",
  "so",
  "to",
  "ws",
  "la",
  "im",
  "is",
  "li",
  "ly",
  "vc",
  "nu",
  "uk",
  "de",
  "nl",
  "ch",
  "be",
  "at",
  "es",
  "pl",
  "in",
  "mx",
]);

const REGION_OVERRIDES: Record<string, string> = {
  uk: "GB",
  ac: "AC",
};

export function get_tld_info(domain: string): tld_info {
  const tld = domain_tld(domain);

  if (HTTPS_TLDS.has(tld)) return { tld, kind: "https", region: null };
  if (/^[a-z]{2}$/.test(tld)) {
    const region = REGION_OVERRIDES[tld] ?? tld.toUpperCase();

    return {
      tld,
      kind: OPEN_COUNTRY_TLDS.has(tld) ? "country_open" : "country_local",
      region,
    };
  }

  return { tld, kind: "generic", region: null };
}

export function region_name(region: string, locale?: string): string {
  try {
    const names = new Intl.DisplayNames(locale ? [locale, "en"] : ["en"], {
      type: "region",
    });

    return names.of(region) ?? region;
  } catch {
    return region;
  }
}

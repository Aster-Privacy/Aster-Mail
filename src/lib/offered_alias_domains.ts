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
export const NEW_ALIAS_DOMAIN = "aster.me";

const STANDARD_ALIAS_DOMAINS = ["astermail.org", "aster.cx"];

export function is_new_alias_domain(domain: string): boolean {
  return domain.trim().toLowerCase() === NEW_ALIAS_DOMAIN;
}

export function offered_alias_domains(
  built_in: readonly string[],
  offered: readonly string[] | undefined,
): string[] {
  const known = built_in.filter((domain) => !is_new_alias_domain(domain));

  if (
    !Array.isArray(offered) ||
    ![NEW_ALIAS_DOMAIN, ...STANDARD_ALIAS_DOMAINS].some((domain) =>
      offered.includes(domain),
    )
  ) {
    return known;
  }

  const limited = known.filter(
    (domain) =>
      !STANDARD_ALIAS_DOMAINS.includes(domain) || offered.includes(domain),
  );

  return offered.includes(NEW_ALIAS_DOMAIN)
    ? [NEW_ALIAS_DOMAIN, ...limited]
    : limited;
}

export function claimed_name_field(
  local_part: string,
  domain: string,
): { local_part?: string } {
  return is_new_alias_domain(domain) ? { local_part } : {};
}

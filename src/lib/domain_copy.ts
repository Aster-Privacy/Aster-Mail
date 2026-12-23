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
import type { TranslationKey } from "@/lib/i18n/types";

import { is_new_domain_live } from "@/lib/mail_domains";

const NEW_DOMAIN_COPY = {
  "errors.sign_in_domain_unsupported":
    "errors.sign_in_domain_unsupported_new_domain",
  "errors.domain_reserved": "errors.domain_reserved_new_domain",
  "settings.plan_tip_extra_alias_domains":
    "settings.plan_tip_extra_alias_domains_new_domain",
  "settings.primary_address_info": "settings.primary_address_info_new_domain",
} as const satisfies Partial<Record<TranslationKey, TranslationKey>>;

export type DomainCopyKey = keyof typeof NEW_DOMAIN_COPY;

export function domain_copy_key(key: DomainCopyKey): TranslationKey {
  return is_new_domain_live() ? NEW_DOMAIN_COPY[key] : key;
}

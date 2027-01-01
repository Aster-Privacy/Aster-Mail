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

import { useEffect, useRef } from "react";

import { use_i18n } from "@/lib/i18n/context";

const REASON_KEYS = new Map<string, TranslationKey>([
  ["session_expired", "common.session_expired_sign_in"],
  ["inactivity", "common.signed_out_inactivity"],
  ["device_revoked", "common.device_revoked"],
]);

export function sign_out_reason_key(
  reason: string | null,
): TranslationKey | null {
  return (reason && REASON_KEYS.get(reason)) || null;
}

export function is_sign_out_reason_message(
  message: string,
  t: (key: TranslationKey) => string,
): boolean {
  return [...REASON_KEYS.values()].some((key) => t(key) === message);
}

export function use_sign_out_reason_change(
  search: string,
  show_message: (message: string) => void,
): void {
  const { t } = use_i18n();
  const seen_search = useRef(search);

  useEffect(() => {
    if (seen_search.current === search) return;
    seen_search.current = search;

    const reason_key = sign_out_reason_key(
      new URLSearchParams(search).get("reason"),
    );

    if (reason_key) show_message(t(reason_key));
  }, [search, show_message, t]);
}

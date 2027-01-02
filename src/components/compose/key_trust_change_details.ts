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
import type { TranslationKey } from "@/lib/i18n";
import { format_fingerprint } from "@/services/api/keys";
import type { KeyFingerprintChange } from "@/services/key_trust_consent";
import type { RecipientKeyFingerprint } from "@/services/crypto/recipient_identity_check";

type Translate = (
  key: TranslationKey,
  params?: Record<string, string | number>,
) => string;

function fingerprint_detail(
  email: string,
  fingerprint: RecipientKeyFingerprint,
  t: Translate,
): string {
  const is_account = fingerprint.kind === "account";
  const current = format_fingerprint(fingerprint.new_fingerprint);

  if (!fingerprint.prior_fingerprint) {
    return t(
      is_account
        ? "common.key_trust_account_key_new_detail"
        : "common.key_trust_identity_key_new_detail",
      { email, current },
    );
  }

  return t(
    is_account
      ? "common.key_trust_account_key_detail"
      : "common.key_trust_identity_key_detail",
    {
      email,
      prior: format_fingerprint(fingerprint.prior_fingerprint),
      current,
    },
  );
}

function change_detail(change: KeyFingerprintChange, t: Translate): string {
  if (change.missing) {
    return change.prior_fingerprint
      ? t("common.key_trust_missing_detail", {
          email: change.email,
          prior: format_fingerprint(change.prior_fingerprint),
        })
      : t("common.key_trust_missing_unreadable_detail", {
          email: change.email,
        });
  }

  if (change.fingerprints && change.fingerprints.length > 1) {
    return change.fingerprints
      .map((fingerprint) => fingerprint_detail(change.email, fingerprint, t))
      .join(" ");
  }

  if (change.unconfirmed) {
    return t("common.key_trust_unconfirmed_detail", {
      email: change.email,
      current: format_fingerprint(change.new_fingerprint),
    });
  }

  if (change.unreadable || !change.prior_fingerprint) {
    return t("common.key_trust_unreadable_detail", {
      email: change.email,
      current: format_fingerprint(change.new_fingerprint),
    });
  }

  return t("common.key_trust_change_detail", {
    email: change.email,
    prior: format_fingerprint(change.prior_fingerprint),
    current: format_fingerprint(change.new_fingerprint),
  });
}

export function key_trust_change_details(
  changes: KeyFingerprintChange[],
  t: Translate,
): string {
  return changes
    .filter(
      (change) =>
        change.missing ||
        Boolean(change.new_fingerprint) ||
        Boolean(change.prior_fingerprint),
    )
    .flatMap((change) => [
      ...(change.unsigned
        ? [t("common.key_trust_unsigned_detail", { email: change.email })]
        : []),
      ...(change.account_only
        ? [t("common.key_trust_account_only_detail", { email: change.email })]
        : []),
      change_detail(change, t),
      ...(change.undated
        ? [t("common.key_trust_undated_detail", { email: change.email })]
        : []),
    ])
    .join(" ");
}

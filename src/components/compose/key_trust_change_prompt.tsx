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
import { useEffect, useRef, useState } from "react";

import { ConfirmModal } from "@/components/email/inbox/inbox_confirmation_dialog";
import { use_i18n } from "@/lib/i18n/context";
import {
  set_key_trust_prompt_handler,
  type KeyFingerprintChange,
} from "@/services/key_trust_consent";

import { key_trust_change_details } from "./key_trust_change_details";

export function KeyTrustChangePrompt(): React.ReactElement {
  const { t } = use_i18n();
  const [changes, set_changes] = useState<KeyFingerprintChange[] | null>(null);
  const pending_resolve = useRef<((trusted: boolean) => void) | null>(null);

  useEffect(() => {
    set_key_trust_prompt_handler((pending) => {
      pending_resolve.current?.(false);

      return new Promise<boolean>((resolve) => {
        pending_resolve.current = resolve;
        set_changes(pending);
      });
    });

    return () => {
      set_key_trust_prompt_handler(null);
    };
  }, []);

  const settle = (trusted: boolean) => {
    const resolve = pending_resolve.current;

    pending_resolve.current = null;
    set_changes(null);
    resolve?.(trusted);
  };

  const pending = changes ?? [];

  const details = key_trust_change_details(pending, t);

  const missing = pending.filter((change) => change.missing);
  const own = pending.filter((change) => change.own && !change.missing);
  const now_external = pending.filter((change) => change.now_external);
  const changed = pending.filter(
    (change) =>
      !change.unreadable &&
      !change.missing &&
      !change.own &&
      !change.now_external &&
      !change.unconfirmed,
  );
  const unread = pending.filter(
    (change) => change.unreadable && !change.missing && !change.own,
  );
  const unconfirmed = pending.filter((change) => change.unconfirmed);
  const only_missing = missing.length > 0 && missing.length === pending.length;
  const only_unconfirmed =
    unconfirmed.length > 0 && unconfirmed.length === pending.length;
  const unencrypted = missing.length > 0 || now_external.length > 0;
  let title = t("common.key_trust_change_title");

  if (only_missing) title = t("common.key_trust_missing_title");
  if (only_unconfirmed) title = t("common.key_trust_unconfirmed_title");
  if (now_external.length > 0) title = t("common.key_trust_external_title");

  const summary = [
    own.length > 0
      ? t("common.key_trust_own_message", {
          recipients: own.map((change) => change.email).join(", "),
        })
      : "",
    changed.length > 0
      ? t("common.key_trust_change_message", {
          recipients: changed.map((change) => change.email).join(", "),
        })
      : "",
    unconfirmed.length > 0
      ? t("common.key_trust_unconfirmed_message", {
          recipients: unconfirmed.map((change) => change.email).join(", "),
        })
      : "",
    unread.length > 0
      ? t("common.key_trust_unreadable_message", {
          recipients: unread.map((change) => change.email).join(", "),
        })
      : "",
    missing.length > 0
      ? t("common.key_trust_missing_message", {
          recipients: missing.map((change) => change.email).join(", "),
        })
      : "",
    now_external.length > 0
      ? t("common.key_trust_external_message", {
          recipients: now_external.map((change) => change.email).join(", "),
        })
      : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <ConfirmModal
      hide_dont_ask
      confirm_text={t(
        unencrypted
          ? "common.key_trust_missing_confirm"
          : only_unconfirmed
            ? "common.key_trust_unconfirmed_confirm"
            : "common.key_trust_change_confirm",
      )}
      confirm_variant="destructive"
      description={details ? `${summary} ${details}` : summary}
      dont_ask={false}
      on_cancel={() => settle(false)}
      on_confirm={() => settle(true)}
      on_dont_ask_change={() => {}}
      show={changes !== null}
      title={title}
    />
  );
}

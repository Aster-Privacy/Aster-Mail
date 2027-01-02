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
import { useContext, useEffect, useRef, useState } from "react";

import { ConfirmModal } from "@/components/email/inbox/inbox_confirmation_dialog";
import { AppLockedContext } from "@/contexts/app_locked_context";
import { use_i18n } from "@/lib/i18n/context";
import { on_vault_cleared } from "@/services/crypto/memory_key_store";
import {
  set_key_trust_prompt_handler,
  type KeyFingerprintChange,
} from "@/services/key_trust_consent";

import { key_trust_change_details } from "./key_trust_change_details";

const FOLLOW_UP_HOLD_MS = 500;
const ANSWER_KEYS = new Set(["Enter", " ", "Escape"]);

interface QueuedPrompt {
  changes: KeyFingerprintChange[];
  resolve: (trusted: boolean) => void;
}

function accepted_key(change: KeyFingerprintChange): string | null {
  if (change.now_external || change.missing) return null;

  const shown_key = change.keys
    ? [
        change.keys.pin_id,
        change.keys.binding,
        change.keys.scoped,
        change.keys.owner_public_key,
      ]
    : [change.prior_fingerprint, change.new_fingerprint, change.fingerprints];

  return JSON.stringify([
    change.email.trim().toLowerCase(),
    Boolean(change.own),
    Boolean(change.unreadable),
    Boolean(change.retired),
    Boolean(change.unsigned),
    shown_key,
  ]);
}

function without_accepted(
  queued: QueuedPrompt[],
  accepted: KeyFingerprintChange[],
): { answered: QueuedPrompt[]; waiting: QueuedPrompt[] } {
  const accepted_keys = new Set(accepted.map(accepted_key));
  const answered: QueuedPrompt[] = [];
  const waiting: QueuedPrompt[] = [];

  for (const prompt of queued) {
    const changes = prompt.changes.filter((change) => {
      const key = accepted_key(change);

      return key === null || !accepted_keys.has(key);
    });

    if (changes.length === 0) answered.push(prompt);
    else waiting.push({ ...prompt, changes });
  }

  return { answered, waiting };
}

export function KeyTrustChangePrompt(): React.ReactElement {
  const { t } = use_i18n();
  const is_app_locked = useContext(AppLockedContext);
  const is_app_locked_ref = useRef(is_app_locked);
  const [shown, set_shown] = useState<QueuedPrompt | null>(null);
  const [round, set_round] = useState(0);
  const [is_held, set_is_held] = useState(false);
  const queue = useRef<QueuedPrompt[]>([]);
  const hold_timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const is_open = shown !== null;

  const release_hold = () => {
    if (hold_timer.current !== null) clearTimeout(hold_timer.current);
    hold_timer.current = null;
    set_is_held(false);
  };

  const start_hold = () => {
    if (hold_timer.current !== null) clearTimeout(hold_timer.current);
    hold_timer.current = setTimeout(release_hold, FOLLOW_UP_HOLD_MS);
    set_is_held(true);
  };

  const show_next = () => {
    set_shown(queue.current[0] ?? null);
    if (queue.current.length > 0) set_round((count) => count + 1);
  };

  const decline_all = () => {
    const held = queue.current;

    queue.current = [];
    release_hold();
    set_shown(null);
    held.forEach((prompt) => prompt.resolve(false));
  };

  useEffect(() => {
    is_app_locked_ref.current = is_app_locked;
    if (is_app_locked) decline_all();
  }, [is_app_locked]);

  useEffect(() => {
    set_key_trust_prompt_handler(
      (changes) =>
        new Promise<boolean>((resolve) => {
          if (is_app_locked_ref.current) {
            resolve(false);

            return;
          }

          queue.current.push({ changes, resolve });
          if (queue.current.length > 1) return;
          if (hold_timer.current !== null) start_hold();
          show_next();
        }),
    );

    const stop_listening = on_vault_cleared((event) => {
      if (!event.same_owner) decline_all();
    });

    return () => {
      set_key_trust_prompt_handler(null);
      stop_listening();
      decline_all();
    };
  }, []);

  useEffect(() => {
    if (!is_open) return;

    const ignore_repeat = (event: KeyboardEvent) => {
      if (!event.repeat || !ANSWER_KEYS.has(event.key)) return;

      event.preventDefault();
      event.stopPropagation();
    };

    window.addEventListener("keydown", ignore_repeat, true);

    return () => window.removeEventListener("keydown", ignore_repeat, true);
  }, [is_open]);

  const settle = (prompt: QueuedPrompt | null, trusted: boolean) => {
    if (!prompt || queue.current[0] !== prompt) return;
    if (hold_timer.current !== null) return;

    const rest = queue.current.slice(1);
    const { answered, waiting } = trusted
      ? without_accepted(rest, prompt.changes)
      : { answered: [], waiting: rest };

    queue.current = waiting;
    start_hold();
    show_next();
    prompt.resolve(trusted);
    answered.forEach((covered) => covered.resolve(true));
  };

  const pending = shown?.changes ?? [];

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
  const unconfirmed = pending.filter(
    (change) =>
      change.unconfirmed && !change.first_files && !change.earlier_contact,
  );
  const first_files = pending.filter((change) => change.first_files);
  const earlier_contacts = pending.filter((change) => change.earlier_contact);
  const only_missing = missing.length > 0 && missing.length === pending.length;
  const only_first_files =
    first_files.length > 0 && first_files.length === pending.length;
  const only_file_checks =
    pending.length > 0 &&
    first_files.length + earlier_contacts.length === pending.length;
  const only_unconfirmed =
    pending.length > 0 &&
    unconfirmed.length + first_files.length + earlier_contacts.length ===
      pending.length;
  const unencrypted = missing.length > 0 || now_external.length > 0;
  let title = t("common.key_trust_change_title");

  if (only_missing) title = t("common.key_trust_missing_title");
  if (only_unconfirmed) title = t("common.key_trust_unconfirmed_title");
  if (only_file_checks) title = t("common.key_trust_earlier_contact_title");
  if (only_first_files) title = t("common.key_trust_first_files_title");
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
    first_files.length > 0
      ? t("common.key_trust_first_files_message", {
          recipients: first_files.map((change) => change.email).join(", "),
        })
      : "",
    earlier_contacts.length > 0
      ? t("common.key_trust_earlier_contact_message", {
          recipients: earlier_contacts.map((change) => change.email).join(", "),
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
      key={round}
      hide_dont_ask
      confirm_disabled={is_held}
      confirm_text={t(
        unencrypted
          ? "common.key_trust_missing_confirm"
          : only_unconfirmed
            ? "common.key_trust_unconfirmed_confirm"
            : "common.key_trust_change_confirm",
      )}
      confirm_variant={only_file_checks ? "default" : "destructive"}
      description={details ? `${summary} ${details}` : summary}
      dont_ask={false}
      on_cancel={() => settle(shown, false)}
      on_confirm={() => settle(shown, true)}
      on_dont_ask_change={() => {}}
      show={shown !== null}
      title={title}
    />
  );
}

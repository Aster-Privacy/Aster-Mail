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
import type { HandshakeChangeKind } from "@/services/crypto/ratchet_verification_status";

import { useEffect, useState } from "react";
import { ShieldExclamationIcon } from "@heroicons/react/24/solid";

import { use_i18n } from "@/lib/i18n/context";
import {
  is_internal_recipient,
  use_recipient_classification,
} from "@/services/recipient_classification";
import { acknowledge_identity_change } from "@/services/crypto/ratchet_identity_pin";
import {
  get_recipient_identity_status,
  type RecipientIdentityStatus,
} from "@/services/crypto/recipient_identity_check";
import { confirm_internal_key_trust } from "@/services/key_trust_consent";
import { show_toast } from "@/components/toast/simple_toast";
import {
  clear_lane_drop,
  has_lane_drop,
  mark_lane_drop_seen,
  subscribe_peer_identity_events,
} from "@/services/crypto/ratchet_verification_status";
import {
  accept_handshake_change,
  forget_handshake_downgrade,
  handshake_change_kind,
  restore_handshake_downgrade,
} from "@/services/crypto/handshake_keys/downgrade_marker";
import { is_email_shape } from "@/lib/email_shape";

interface RecipientIdentityNoticeProps {
  recipients: string[];
  class_name?: string;
  is_sending: boolean;
}

const LANE_DROP_SEEN_AFTER_MS = 2000;

interface ChangedRecipient {
  email: string;
  status:
    | Exclude<RecipientIdentityStatus, "unchanged">
    | "downgraded"
    | "lane_dropped";
  change?: HandshakeChangeKind;
}

const CHANGE_MESSAGE_KEYS = {
  older_opening: "mail.recipient_handshake_older_opening",
  lowered: "mail.recipient_handshake_lowered",
  unsigned: "mail.recipient_handshake_unsigned",
  pq_stripped: "mail.recipient_identity_downgraded",
} as const;

export function RecipientIdentityNotice({
  recipients,
  class_name,
  is_sending,
}: RecipientIdentityNoticeProps) {
  const { t } = use_i18n();
  const [changed, set_changed] = useState<ChangedRecipient[]>([]);
  const [dismissed, set_dismissed] = useState<Set<string>>(() => new Set());
  const [event_tick, set_event_tick] = useState(0);
  const [has_sent, set_has_sent] = useState(false);

  use_recipient_classification(recipients);

  const recipients_key = [
    ...new Set(
      recipients
        .map((email) => email.trim().toLowerCase())
        .filter(
          (email) => is_email_shape(email) && is_internal_recipient(email),
        ),
    ),
  ]
    .sort()
    .join(",");

  useEffect(
    () => subscribe_peer_identity_events(() => set_event_tick((v) => v + 1)),
    [],
  );

  useEffect(() => {
    const candidates = recipients_key ? recipients_key.split(",") : [];

    if (candidates.length === 0) {
      set_changed([]);

      return;
    }

    let cancelled = false;

    Promise.all(
      candidates.map(async (email) => ({
        email,
        status: await get_recipient_identity_status(email),
        downgraded: await restore_handshake_downgrade(email),
      })),
    )
      .then((results) => {
        if (cancelled) return;

        set_changed(
          results.flatMap((entry): ChangedRecipient[] => {
            const lane: ChangedRecipient[] = has_lane_drop(entry.email)
              ? [{ email: entry.email, status: "lane_dropped" }]
              : [];

            if (entry.status !== "unchanged") {
              return [{ email: entry.email, status: entry.status }, ...lane];
            }

            return entry.downgraded
              ? [
                  {
                    email: entry.email,
                    status: "downgraded",
                    change: handshake_change_kind(entry.email),
                  },
                  ...lane,
                ]
              : lane;
          }),
        );
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, [recipients_key, event_tick]);

  const visible = changed.filter(
    (entry) =>
      entry.status === "untrusted" ||
      entry.status === "lane_dropped" ||
      !dismissed.has(entry.email),
  );

  const seen_lane_key = visible
    .filter((entry) => entry.status === "lane_dropped")
    .map((entry) => entry.email)
    .join(",");

  useEffect(() => {
    if (is_sending) set_has_sent(true);
  }, [is_sending]);

  useEffect(() => {
    if (!seen_lane_key || is_sending || has_sent) return;

    let timer: ReturnType<typeof setTimeout> | undefined;

    const restart_timer = () => {
      clearTimeout(timer);
      timer = undefined;
      if (document.visibilityState !== "visible") return;
      timer = setTimeout(
        () => seen_lane_key.split(",").forEach(mark_lane_drop_seen),
        LANE_DROP_SEEN_AFTER_MS,
      );
    };

    restart_timer();
    document.addEventListener("visibilitychange", restart_timer);

    return () => {
      document.removeEventListener("visibilitychange", restart_timer);
      clearTimeout(timer);
    };
  }, [seen_lane_key, event_tick, is_sending, has_sent]);

  if (visible.length === 0) return null;

  return (
    <div
      className={`flex flex-col gap-1.5${class_name ? ` ${class_name}` : ""}`}
      data-testid="recipient-identity-notice"
      role={
        visible.some((entry) => entry.status === "untrusted")
          ? "alert"
          : "status"
      }
    >
      {visible.map(({ email, status, change }) =>
        status === "untrusted" ? (
          <div
            key={`${status}:${email}`}
            className="flex items-start gap-2 rounded-[var(--aster-radius-control)] bg-red-500/10 px-3 py-2 text-xs text-txt-primary"
            data-testid="recipient-identity-untrusted"
          >
            <ShieldExclamationIcon
              aria-hidden="true"
              className="w-4 h-4 flex-shrink-0 text-red-500"
            />
            <span className="flex-1 min-w-0 break-words">
              {t("mail.recipient_identity_untrusted", { email })}
            </span>
            <button
              className="flex-shrink-0 font-medium text-txt-secondary hover:text-txt-primary"
              type="button"
              onClick={() => {
                confirm_internal_key_trust([email])
                  .catch(() => {
                    show_toast(t("mail.trust_new_key_failed"), "error");
                  })
                  .finally(() => set_event_tick((v) => v + 1));
              }}
            >
              {t("mail.trust_new_key")}
            </button>
          </div>
        ) : (
          <div
            key={`${status}:${email}`}
            className="flex items-start gap-2 rounded-[var(--aster-radius-control)] bg-amber-500/10 px-3 py-2 text-xs text-txt-primary"
          >
            <ShieldExclamationIcon
              aria-hidden="true"
              className="w-4 h-4 flex-shrink-0 text-amber-500"
            />
            <span className="flex-1 min-w-0 break-words">
              {t(
                status === "lane_dropped"
                  ? "mail.recipient_lane_key_missing"
                  : status === "downgraded"
                    ? CHANGE_MESSAGE_KEYS[change ?? "pq_stripped"]
                    : "mail.recipient_identity_changed",
                { email },
              )}
            </span>
            {status === "downgraded" && change === "lowered" && (
              <button
                className="flex-shrink-0 font-medium text-txt-secondary hover:text-txt-primary"
                data-testid="recipient-handshake-accept"
                type="button"
                onClick={() => {
                  accept_handshake_change(email)
                    .then(() =>
                      set_dismissed((prev) => new Set(prev).add(email)),
                    )
                    .catch(() => {
                      show_toast(
                        t("mail.accept_handshake_change_failed"),
                        "error",
                      );
                    })
                    .finally(() => set_event_tick((v) => v + 1));
                }}
              >
                {t("mail.accept_handshake_change")}
              </button>
            )}
            <button
              className="flex-shrink-0 font-medium text-txt-secondary hover:text-txt-primary"
              type="button"
              onClick={() => {
                if (status === "lane_dropped") {
                  clear_lane_drop(email);

                  return;
                }

                set_dismissed((prev) => new Set(prev).add(email));

                if (status === "downgraded") {
                  forget_handshake_downgrade(email).catch(() => undefined);

                  return;
                }

                acknowledge_identity_change(email).catch(() => undefined);
              }}
            >
              {t("common.dismiss")}
            </button>
          </div>
        ),
      )}
    </div>
  );
}

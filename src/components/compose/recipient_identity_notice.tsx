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

import { useContext, useEffect, useId, useRef, useState } from "react";
import { ShieldExclamationIcon } from "@heroicons/react/24/solid";

import { use_i18n } from "@/lib/i18n/context";
import {
  is_internal_recipient,
  use_recipient_classification,
} from "@/services/recipient_classification";
import {
  acknowledge_identity_change,
  lookup_identity_pin_record,
} from "@/services/crypto/ratchet_identity_pin";
import {
  get_recipient_identity_status,
  type RecipientIdentityStatus,
} from "@/services/crypto/recipient_identity_check";
import { confirm_internal_key_trust } from "@/services/key_trust_consent";
import { show_toast } from "@/components/toast/simple_toast";
import { ComposeForegroundContext } from "@/components/compose/compose_foreground";
import {
  arm_lane_drop,
  clear_lane_drop,
  disarm_lane_drop,
  forget_lane_drop_viewer,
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
  lane_viewer?: string;
}

const LANE_DROP_SEEN_AFTER_MS = 2000;
const LANE_DROP_CHECK_MS = 100;
const LANE_ROW_MIN_RATIO = 0.5;

function lane_row_on_top(row: Element): boolean {
  if (typeof document.elementFromPoint !== "function") return false;

  const rect = row.getBoundingClientRect();

  if (rect.width <= 0 || rect.height <= 0) return false;

  const hit = document.elementFromPoint(
    rect.left + rect.width / 2,
    rect.top + rect.height / 2,
  );

  return !!hit && row.contains(hit);
}

function page_in_front(): boolean {
  return (
    document.visibilityState === "visible" &&
    typeof document.hasFocus === "function" &&
    document.hasFocus()
  );
}

interface ChangedRecipient {
  email: string;
  status:
    | Exclude<RecipientIdentityStatus, "unchanged">
    | "downgraded"
    | "lane_dropped";
  change?: HandshakeChangeKind;
  shown_fingerprint?: string | null;
}

async function shown_pin_fingerprint(
  email: string,
  status: RecipientIdentityStatus,
): Promise<string | null> {
  if (status !== "rotated") return null;

  const record = await Promise.resolve()
    .then(() => lookup_identity_pin_record(email))
    .catch(() => "unreadable" as const);

  return record && record !== "unreadable" ? record.fingerprint : null;
}

async function identity_status_with_pin(email: string) {
  const status = await get_recipient_identity_status(email);

  return {
    status,
    shown_fingerprint: await shown_pin_fingerprint(email, status),
  };
}

async function load_notices(email: string): Promise<ChangedRecipient[]> {
  const { status, shown_fingerprint } = await identity_status_with_pin(email);
  const downgraded = await restore_handshake_downgrade(email);
  const notices: ChangedRecipient[] = [];

  if (status !== "unchanged") {
    notices.push({ email, status, shown_fingerprint });
  }
  if (downgraded) {
    notices.push({
      email,
      status: "downgraded",
      change: handshake_change_kind(email),
    });
  }
  if (has_lane_drop(email)) notices.push({ email, status: "lane_dropped" });

  return notices;
}

function notice_key(entry: ChangedRecipient): string {
  return JSON.stringify([
    entry.email,
    entry.status,
    entry.change ?? null,
    entry.shown_fingerprint ?? null,
  ]);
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
  lane_viewer,
}: RecipientIdentityNoticeProps) {
  const { t } = use_i18n();
  const [changed, set_changed] = useState<ChangedRecipient[]>([]);
  const [dismissed, set_dismissed] = useState<Set<string>>(() => new Set());
  const [event_tick, set_event_tick] = useState(0);
  const [has_sent, set_has_sent] = useState(false);
  const own_viewer = useId();
  const viewer = lane_viewer || own_viewer;
  const is_foreground = useContext(ComposeForegroundContext);
  const notice_ref = useRef<HTMLDivElement>(null);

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
      candidates.map((email) => load_notices(email).catch(() => null)),
    ).then((results) => {
      if (cancelled) return;

      set_changed((prev) =>
        results.flatMap(
          (notices, index) =>
            notices ??
            prev.filter((entry) => entry.email === candidates[index]),
        ),
      );
    });

    return () => {
      cancelled = true;
    };
  }, [recipients_key, event_tick]);

  const visible = changed.filter(
    (entry) =>
      entry.status === "untrusted" ||
      entry.status === "retired" ||
      entry.status === "lane_dropped" ||
      !dismissed.has(notice_key(entry)),
  );

  const dismiss = (entry: ChangedRecipient) =>
    set_dismissed((prev) => new Set(prev).add(notice_key(entry)));

  const seen_lane_key = visible
    .filter((entry) => entry.status === "lane_dropped")
    .map((entry) => entry.email)
    .join(",");

  useEffect(() => {
    if (!is_sending) return;

    const armed = recipients_key.split(",").filter(Boolean);

    set_has_sent(true);
    armed.forEach((email) => arm_lane_drop(email, viewer));

    return () => armed.forEach((email) => disarm_lane_drop(email, viewer));
  }, [is_sending, recipients_key, viewer]);

  useEffect(() => () => forget_lane_drop_viewer(viewer), [viewer]);

  useEffect(() => {
    const rows = notice_ref.current
      ? [...notice_ref.current.querySelectorAll("[data-lane-drop]")]
      : [];

    if (
      !seen_lane_key ||
      is_sending ||
      has_sent ||
      !is_foreground ||
      rows.length === 0 ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const in_view = new Map<Element, boolean>();
    let shown_ms: number | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) =>
          in_view.set(
            entry.target,
            entry.isIntersecting &&
              entry.intersectionRatio >= LANE_ROW_MIN_RATIO,
          ),
        );
        if (!rows.every((row) => in_view.get(row))) shown_ms = null;
      },
      { threshold: [0, LANE_ROW_MIN_RATIO, 1] },
    );

    const reset = () => {
      shown_ms = null;
    };

    const check = () => {
      const shown =
        page_in_front() &&
        rows.every((row) => in_view.get(row) && lane_row_on_top(row));

      if (!shown) shown_ms = null;
      else shown_ms = shown_ms === null ? 0 : shown_ms + LANE_DROP_CHECK_MS;
      if (shown_ms !== null && shown_ms >= LANE_DROP_SEEN_AFTER_MS) {
        seen_lane_key
          .split(",")
          .forEach((email) => mark_lane_drop_seen(email, viewer));

        return;
      }
      timer = setTimeout(check, LANE_DROP_CHECK_MS);
    };

    rows.forEach((row) => observer.observe(row));
    timer = setTimeout(check, LANE_DROP_CHECK_MS);
    document.addEventListener("visibilitychange", reset);
    window.addEventListener("blur", reset);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", reset);
      window.removeEventListener("blur", reset);
    };
  }, [seen_lane_key, event_tick, is_sending, has_sent, is_foreground, viewer]);

  if (visible.length === 0) return null;

  return (
    <div
      ref={notice_ref}
      className={`flex flex-col gap-1.5${class_name ? ` ${class_name}` : ""}`}
      data-testid="recipient-identity-notice"
      role={
        visible.some(
          (entry) => entry.status === "untrusted" || entry.status === "retired",
        )
          ? "alert"
          : "status"
      }
    >
      {visible.map((entry) => {
        const { email, status, change, shown_fingerprint } = entry;

        return status === "retired" ? (
          <div
            key={`${status}:${email}`}
            className="flex items-start gap-2 rounded-[var(--aster-radius-control)] bg-red-500/10 px-3 py-2 text-xs text-txt-primary"
            data-testid="recipient-identity-retired"
          >
            <ShieldExclamationIcon
              aria-hidden="true"
              className="w-4 h-4 flex-shrink-0 text-red-500"
            />
            <span className="flex-1 min-w-0 break-words">
              {t("mail.recipient_identity_retired", { email })}
            </span>
          </div>
        ) : status === "untrusted" ? (
          <div
            key={`${status}:${email}`}
            className="flex items-start gap-2 max-sm:flex-wrap rounded-[var(--aster-radius-control)] bg-red-500/10 px-3 py-2 text-xs text-txt-primary"
            data-testid="recipient-identity-untrusted"
          >
            <ShieldExclamationIcon
              aria-hidden="true"
              className="w-4 h-4 flex-shrink-0 text-red-500"
            />
            <span className="flex-1 min-w-0 break-words max-sm:basis-[calc(100%-1.5rem)]">
              {t("mail.recipient_identity_untrusted", { email })}
            </span>
            <div className="flex flex-shrink-0 items-start gap-2 max-sm:pl-6">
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
          </div>
        ) : (
          <div
            key={`${status}:${email}`}
            className="flex items-start gap-2 max-sm:flex-wrap rounded-[var(--aster-radius-control)] bg-amber-500/10 px-3 py-2 text-xs text-txt-primary"
            data-lane-drop={status === "lane_dropped" ? "" : undefined}
          >
            <ShieldExclamationIcon
              aria-hidden="true"
              className="w-4 h-4 flex-shrink-0 text-amber-500"
            />
            <span className="flex-1 min-w-0 break-words max-sm:basis-[calc(100%-1.5rem)]">
              {t(
                status === "lane_dropped"
                  ? "mail.recipient_lane_key_missing"
                  : status === "downgraded"
                    ? CHANGE_MESSAGE_KEYS[change ?? "pq_stripped"]
                    : "mail.recipient_identity_changed",
                { email },
              )}
            </span>
            <div className="flex flex-shrink-0 items-start gap-2 max-sm:pl-6">
              {status === "downgraded" && change === "lowered" && (
                <button
                  className="flex-shrink-0 font-medium text-txt-secondary hover:text-txt-primary"
                  data-testid="recipient-handshake-accept"
                  type="button"
                  onClick={() => {
                    accept_handshake_change(email)
                      .then(() => dismiss(entry))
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

                  dismiss(entry);

                  if (status === "downgraded") {
                    forget_handshake_downgrade(email).catch(() => undefined);

                    return;
                  }

                  acknowledge_identity_change(
                    email,
                    shown_fingerprint ?? null,
                  ).catch(() => undefined);
                }}
              >
                {t("common.dismiss")}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

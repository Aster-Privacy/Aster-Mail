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

import {
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  InformationCircleIcon,
  ShieldExclamationIcon,
} from "@heroicons/react/24/solid";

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
import {
  confirm_internal_key_trust,
  confirm_unconfirmed_keys,
} from "@/services/key_trust_consent";
import { get_current_account_id } from "@/services/account_manager";
import { forget_own_address_lists } from "@/services/own_address_lists";
import {
  keep_unconfirmed_dismissed,
  subscribe_unconfirmed_dismissals,
  unconfirmed_dismissal_key,
  unconfirmed_dismissals,
} from "@/services/unconfirmed_notice_dismissals";
import {
  find_late_recipients,
  type LateRecipient,
} from "@/services/unconfirmed_recipient_keys";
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
    | "unconfirmed"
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

function has_settled_identity(notices: ChangedRecipient[] | null): boolean {
  return (
    notices !== null &&
    notices.every(
      ({ status }) => status === "downgraded" || status === "lane_dropped",
    )
  );
}

interface LateNotices {
  session: number;
  account_id: string | null;
  recipients: LateRecipient[];
}

const NO_LATE_NOTICES: LateNotices = {
  session: 0,
  account_id: null,
  recipients: [],
};

async function load_late_notices(
  emails: string[],
  viewer: string,
): Promise<LateNotices> {
  const { session } = unconfirmed_dismissals();
  const recipients = await find_late_recipients(emails, viewer);

  if (recipients.length === 0) return NO_LATE_NOTICES;

  return { session, recipients, account_id: await get_current_account_id() };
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
  const [late, set_late] = useState<LateNotices>(NO_LATE_NOTICES);
  const own_viewer = useId();
  const viewer = lane_viewer || own_viewer;
  const [dismissed, set_dismissed] = useState<Set<string>>(() => new Set());
  const kept = useSyncExternalStore(
    subscribe_unconfirmed_dismissals,
    unconfirmed_dismissals,
  );
  const [event_tick, set_event_tick] = useState(0);
  const confirming_ref = useRef(new Set<string>());
  const [confirming, set_confirming] = useState<Set<string>>(() => new Set());
  const [has_sent, set_has_sent] = useState(false);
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
      set_late(NO_LATE_NOTICES);

      return;
    }

    let cancelled = false;

    Promise.all(
      candidates.map((email) => load_notices(email).catch(() => null)),
    ).then(async (results) => {
      if (cancelled) return;

      const settled = candidates.filter((_, index) =>
        has_settled_identity(results[index]),
      );

      set_changed((prev) =>
        results.flatMap(
          (notices, index) =>
            notices ??
            prev.filter((entry) => entry.email === candidates[index]),
        ),
      );
      set_late((prev) => ({
        ...prev,
        recipients: prev.recipients.filter(({ email }) =>
          settled.includes(email),
        ),
      }));

      const found = await load_late_notices(settled, viewer).catch(
        () => NO_LATE_NOTICES,
      );

      if (!cancelled) set_late(found);
    });

    return () => {
      cancelled = true;
    };
  }, [recipients_key, event_tick, viewer]);

  const late_key = (email: string, fingerprint: string) =>
    unconfirmed_dismissal_key(late.account_id, email, fingerprint);

  const unconfirmed_entries =
    late.session === kept.session
      ? late.recipients
          .filter(
            ({ email, fingerprint }) =>
              !kept.keys.has(late_key(email, fingerprint)),
          )
          .map(({ email, fingerprint }): ChangedRecipient => ({
            email,
            status: "unconfirmed",
            shown_fingerprint: fingerprint,
          }))
      : [];

  const visible = [...changed, ...unconfirmed_entries].filter(
    (entry) =>
      entry.status === "untrusted" ||
      entry.status === "retired" ||
      entry.status === "unverifiable" ||
      entry.status === "lane_dropped" ||
      entry.status === "unconfirmed" ||
      !dismissed.has(notice_key(entry)),
  );

  const dismiss = (entry: ChangedRecipient) => {
    if (entry.status === "unconfirmed") {
      keep_unconfirmed_dismissed(
        late_key(entry.email, entry.shown_fingerprint ?? ""),
      );

      return;
    }

    set_dismissed((prev) => new Set(prev).add(notice_key(entry)));
  };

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

  useEffect(
    () => () => {
      forget_lane_drop_viewer(viewer);
      forget_own_address_lists(viewer);
    },
    [viewer],
  );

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

  const confirm_unconfirmed = (email: string) => {
    if (confirming_ref.current.has(email)) return;

    confirming_ref.current.add(email);
    set_confirming(new Set(confirming_ref.current));
    confirm_unconfirmed_keys([email])
      .then((result) => {
        if (result === "unavailable") {
          show_toast(t("common.something_went_wrong_try_again"), "error");
        }
      })
      .catch(() => {
        show_toast(t("mail.trust_new_key_failed"), "error");
      })
      .finally(() => {
        confirming_ref.current.delete(email);
        set_confirming(new Set(confirming_ref.current));
        set_event_tick((v) => v + 1);
      });
  };

  return (
    <div
      ref={notice_ref}
      className={`flex flex-col gap-1.5${class_name ? ` ${class_name}` : ""}`}
      data-testid="recipient-identity-notice"
      role={
        visible.some(
          ({ status }) =>
            status === "untrusted" ||
            status === "retired" ||
            status === "unverifiable",
        )
          ? "alert"
          : "status"
      }
    >
      {visible.map((entry) => {
        const { email, status, change, shown_fingerprint } = entry;

        return status === "retired" || status === "unverifiable" ? (
          <div
            key={`${status}:${email}`}
            className="flex items-start gap-2 px-1 py-1.5 text-xs text-txt-primary"
            data-testid={`recipient-identity-${status}`}
          >
            <ShieldExclamationIcon
              aria-hidden="true"
              className="w-4 h-4 flex-shrink-0 text-red-500"
            />
            <span className="flex-1 min-w-0 break-words">
              {t(
                status === "retired"
                  ? "mail.recipient_identity_retired"
                  : "mail.recipient_identity_unverifiable",
                { email },
              )}
            </span>
          </div>
        ) : status === "untrusted" ? (
          <div
            key={`${status}:${email}`}
            className="flex items-start gap-2 max-sm:flex-wrap px-1 py-1.5 text-xs text-txt-primary"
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
        ) : status === "unconfirmed" ? (
          <div
            key={`${status}:${email}`}
            className="flex items-start gap-2 max-sm:flex-wrap px-1 py-1.5 text-xs text-txt-primary"
            data-testid="recipient-identity-unconfirmed"
          >
            <InformationCircleIcon
              aria-hidden="true"
              className="w-4 h-4 flex-shrink-0 text-txt-muted"
            />
            <span className="flex-1 min-w-0 break-words max-sm:basis-[calc(100%-1.5rem)]">
              {t("mail.recipient_identity_unconfirmed", { email })}
            </span>
            <div className="flex flex-shrink-0 items-start gap-2 max-sm:pl-6">
              <button
                aria-disabled={confirming.has(email)}
                aria-label={`${t("common.confirm")}: ${email}`}
                className="flex-shrink-0 font-medium text-txt-secondary hover:text-txt-primary aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
                type="button"
                onClick={() => confirm_unconfirmed(email)}
              >
                {t("common.confirm")}
              </button>
              <button
                aria-label={`${t("common.dismiss")}: ${email}`}
                className="flex-shrink-0 font-medium text-txt-secondary hover:text-txt-primary"
                type="button"
                onClick={() => dismiss(entry)}
              >
                {t("common.dismiss")}
              </button>
            </div>
          </div>
        ) : (
          <div
            key={`${status}:${email}`}
            className="flex items-start gap-2 max-sm:flex-wrap px-1 py-1.5 text-xs text-txt-primary"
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

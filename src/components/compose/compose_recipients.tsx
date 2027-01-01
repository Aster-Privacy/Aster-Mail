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
import type { DecryptedContact } from "@/types/contacts";
import type { DecryptedRecentRecipient } from "@/types/recent_recipients";
import type { UseComposeReturn } from "@/components/compose/use_compose";

import {
  useState,
  useRef,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
} from "react";

import { CloseIcon, LockIcon } from "@/components/common/icons";
import {
  COMPOSE_ROW_ICON_BUTTON_CLASS,
  COMPOSE_TEXT_BUTTON_CLASS,
} from "@/components/compose/compose_toolbar/shared";
import { EmailAutocomplete } from "@/components/common/email_autocomplete";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import { cn, get_email_username } from "@/lib/utils";
import { use_i18n } from "@/lib/i18n/context";
import { use_compose_spellcheck } from "@/hooks/use_compose_spellcheck";
import { use_preferences } from "@/contexts/preferences_context";
import { RecipientIdentityNotice } from "@/components/compose/recipient_identity_notice";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { show_toast } from "@/components/toast/simple_toast";
import { copy_text } from "@/utils/copy_text";
import {
  contains_address,
  recipient_move_targets,
  resolve_recipient_edit,
  type RecipientFieldName,
} from "@/components/compose/recipient_chip_actions";
import { discover_external_keys_batch } from "@/services/api/keys";
import { opportunistic_lock_status } from "@/services/opportunistic_key_trust";
import {
  classify_recipients,
  is_internal_recipient,
  normalize_recipient_address,
  use_recipient_classification,
} from "@/services/recipient_classification";
import { is_unregistered_aster_address } from "@/services/recipient_existence";
import { is_valid_email } from "@/components/compose/compose_shared";
import {
  forget_field_lock_statuses,
  record_field_lock_statuses,
  shows_encrypted_lock,
  use_recipient_lock_epoch,
  type RecipientLockEntry,
  type RecipientLockScope,
  type RecipientLockStatus,
} from "@/services/recipient_lock_state";

export { DdgFavicon } from "@/components/compose/ddg_favicon";

type EncryptionStatus = RecipientLockStatus;

const MOVE_LABEL_KEYS = {
  to: "mail.move_to_to_field",
  cc: "mail.move_to_cc_field",
  bcc: "mail.move_to_bcc_field",
} as const;

interface RecipientBadgeProps {
  email: string;
  image_url?: string;
  on_remove?: () => void;
  encryption_status?: EncryptionStatus;
  pgp_override?: boolean | null;
  on_toggle_encryption?: () => void;
  sender_is_linked?: boolean;
  class_name?: string;
  with_menu?: boolean;
  on_edit?: () => void;
  move_targets?: RecipientFieldName[];
  on_move?: (target: RecipientFieldName) => void;
}

export function RecipientBadge({
  email,
  image_url,
  on_remove,
  encryption_status,
  pgp_override = null,
  on_toggle_encryption,
  sender_is_linked = false,
  class_name,
  with_menu = false,
  on_edit,
  move_targets = [],
  on_move,
}: RecipientBadgeProps) {
  const skip_focus_return_ref = useRef(false);
  const { t } = use_i18n();
  const [info_open, set_info_open] = useState(false);

  const pgp_active = pgp_override === true;
  const is_releasable =
    pgp_active &&
    !!on_toggle_encryption &&
    encryption_status !== "available" &&
    encryption_status !== "encrypted" &&
    (sender_is_linked || !is_internal_recipient(email));
  const is_toggleable =
    is_releasable ||
    (encryption_status === "available" && !!on_toggle_encryption);
  const effective_status: EncryptionStatus | undefined =
    encryption_status === "available" || encryption_status === "encrypted"
      ? shows_encrypted_lock(encryption_status, pgp_override)
        ? "encrypted"
        : is_toggleable
          ? "available"
          : "transit"
      : encryption_status;

  const lock_color =
    effective_status === "encrypted" || is_releasable
      ? "var(--accent-color)"
      : effective_status === "key_invalid" || effective_status === "unknown"
        ? "rgb(245, 158, 11)"
        : "var(--text-muted)";

  const lock_label =
    effective_status === "encrypted"
      ? t("common.end_to_end_encrypted_label")
      : effective_status === "unknown"
        ? t("common.encryption_status_unknown")
        : effective_status === "key_invalid"
          ? t("common.recipient_key_outdated")
          : effective_status === "available"
            ? t("common.encryption_available")
            : t("common.protected_in_transit");

  const lock_desc =
    effective_status === "encrypted"
      ? t("common.wkd_encrypted_description")
      : effective_status === "unknown"
        ? t("common.encryption_status_unknown_desc")
        : effective_status === "key_invalid"
          ? t("common.recipient_key_outdated_desc")
          : effective_status === "available"
            ? t("common.encryption_available_desc")
            : t("common.encrypted_in_transit_stored");

  const lock_title = is_releasable
    ? t("common.encryption_on_click_to_turn_off")
    : is_toggleable
      ? pgp_active
        ? t("common.click_to_disable_encryption")
        : t("common.click_to_encrypt")
      : lock_label;

  const has_info = encryption_status !== "checking" && !is_toggleable;

  const lock_button = (
    <button
      aria-label={lock_title}
      aria-pressed={is_toggleable ? pgp_active : undefined}
      className={`flex items-center transition-opacity hover:opacity-80${is_toggleable ? " cursor-pointer" : ""}`}
      style={{
        color: lock_color,
        opacity:
          encryption_status === "checking" && !is_releasable
            ? 0.4
            : is_toggleable && !pgp_active
              ? 0.7
              : 1,
      }}
      title={
        encryption_status === "checking" && !is_releasable
          ? undefined
          : lock_title
      }
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        if (is_toggleable) on_toggle_encryption?.();
      }}
    >
      <LockIcon size={12} />
    </button>
  );

  return (
    <div
      className={cn(
        "flex min-w-0 max-w-full items-center gap-1.5 bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] rounded-full px-2 py-1 border border-transparent select-none",
        class_name,
      )}
    >
      {(encryption_status || is_releasable) && (
        <span className="relative flex-shrink-0 flex items-center">
          <Popover open={info_open && has_info} onOpenChange={set_info_open}>
            {has_info ? (
              <PopoverTrigger asChild>{lock_button}</PopoverTrigger>
            ) : (
              lock_button
            )}
            <PopoverContent
              align="start"
              aria-label={lock_label}
              className="w-60 max-w-[calc(100vw-1rem)] p-2.5 max-h-[var(--radix-popover-content-available-height)] overflow-y-auto"
              collisionPadding={8}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-1.5">
                <span className="flex-shrink-0" style={{ color: lock_color }}>
                  <LockIcon size={14} />
                </span>
                <p className="text-xs font-medium text-txt-primary">
                  {lock_label}
                </p>
              </div>
              <p className="text-xs text-txt-muted mt-1 ps-5">{lock_desc}</p>
            </PopoverContent>
          </Popover>
        </span>
      )}
      {with_menu ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              aria-label={t("mail.recipient_options", { email })}
              className="flex min-w-0 items-center gap-1.5 rounded-full text-start outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)]"
              data-recipient-chip={email}
              title={email}
              type="button"
            >
              <ProfileAvatar
                use_domain_logo
                className="flex-shrink-0"
                email={email}
                image_url={image_url}
                name={get_email_username(email)}
                size="xs"
              />
              <span className="min-w-0 text-sm text-txt-primary truncate">
                {email}
              </span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            className="min-w-44"
            onCloseAutoFocus={(e) => {
              if (skip_focus_return_ref.current) {
                skip_focus_return_ref.current = false;
                e.preventDefault();
              }
            }}
          >
            {on_edit && (
              <DropdownMenuItem
                onSelect={() => {
                  skip_focus_return_ref.current = true;
                  on_edit();
                }}
              >
                {t("common.edit")}
              </DropdownMenuItem>
            )}
            <DropdownMenuItem
              onSelect={() => {
                void copy_text(email).then((copied) => {
                  if (copied) {
                    show_toast(t("common.copied_to_clipboard"), "success");
                  }
                });
              }}
            >
              {t("common.copy_address")}
            </DropdownMenuItem>
            {on_move &&
              move_targets.map((target) => (
                <DropdownMenuItem
                  key={target}
                  onSelect={() => {
                    skip_focus_return_ref.current = true;
                    on_move(target);
                  }}
                >
                  {t(MOVE_LABEL_KEYS[target])}
                </DropdownMenuItem>
              ))}
            {on_remove && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onSelect={() => {
                    skip_focus_return_ref.current = true;
                    on_remove();
                  }}
                >
                  {t("common.remove")}
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <>
          <ProfileAvatar
            use_domain_logo
            className="flex-shrink-0"
            email={email}
            image_url={image_url}
            name={get_email_username(email)}
            size="xs"
          />
          <span
            className="min-w-0 text-sm text-txt-primary truncate"
            title={email}
          >
            {email}
          </span>
        </>
      )}
      {on_remove && (
        <button
          aria-label={t("mail.remove_recipient", { email })}
          className="flex-shrink-0 text-txt-muted hover:text-txt-secondary transition-colors"
          tabIndex={with_menu ? -1 : undefined}
          type="button"
          onClick={on_remove}
        >
          <CloseIcon className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

function focus_revealed_row(
  compose_root: Element | null,
  row: "cc" | "bcc",
): void {
  window.setTimeout(
    () =>
      compose_root
        ?.querySelector<HTMLElement>(`[data-compose-tab="${row}"]`)
        ?.focus(),
    0,
  );
}

interface RecipientFieldProps {
  label: string;
  recipients: string[];
  input_value: string;
  on_input_change: (val: string) => void;
  on_add_recipient: (email: string) => void;
  on_remove_recipient: (email: string) => void;
  on_remove_last: () => void;
  on_close?: () => void;
  show_cc_bcc_buttons?: boolean;
  on_show_cc?: () => void;
  on_show_bcc?: () => void;
  show_cc?: boolean;
  show_bcc?: boolean;
  contacts?: DecryptedContact[];
  recent_recipients?: DecryptedRecentRecipient[];
  auto_focus?: boolean;
  pgp_override?: boolean | null;
  on_toggle_pgp?: () => void;
  lock_scope?: RecipientLockScope;
  sender_is_linked?: boolean;
  all_recipients?: string[];
  label_class_name?: string;
  chip_class_name?: string;
  list_class_name?: string;
  input_class_name?: string;
  class_name?: string;
  field?: RecipientFieldName;
  on_replace_recipient?: (from: string, email: string) => void;
  on_move_recipient?: (email: string, target: RecipientFieldName) => void;
}

export function RecipientField({
  label,
  recipients,
  input_value,
  on_input_change,
  on_add_recipient,
  on_remove_recipient,
  on_remove_last,
  on_close,
  show_cc_bcc_buttons,
  on_show_cc,
  on_show_bcc,
  show_cc,
  show_bcc,
  contacts = [],
  recent_recipients,
  auto_focus = false,
  pgp_override = null,
  on_toggle_pgp,
  lock_scope,
  sender_is_linked = false,
  all_recipients,
  label_class_name,
  chip_class_name,
  list_class_name,
  input_class_name,
  class_name,
  field,
  on_replace_recipient,
  on_move_recipient,
}: RecipientFieldProps) {
  const { t } = use_i18n();
  const [editing_email, set_editing_email] = useState<string | null>(null);
  const [edit_value, set_edit_value] = useState("");
  const [edit_invalid, set_edit_invalid] = useState(false);
  const edit_error_id = useId();
  const edit_input_ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing_email === null) return;
    const input = edit_input_ref.current;

    if (!input) return;
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
  }, [editing_email]);
  const { preferences } = use_preferences();
  const [is_expanded, set_is_expanded] = useState(false);
  const [overflow_count, set_overflow_count] = useState(0);
  const measure_ref = useRef<HTMLDivElement>(null);
  const [encryption_map, set_encryption_map] = useState<
    Map<string, EncryptionStatus>
  >(new Map());

  const resolved_ref = useRef<Set<string>>(new Set());
  const in_flight_ref = useRef<Set<string>>(new Set());
  const internal_ref = useRef<Set<string>>(new Set());
  const generation_ref = useRef(0);
  const field_id = useId();
  const lock_epoch = use_recipient_lock_epoch();
  const seen_epoch_ref = useRef(lock_epoch);
  const retry_count_ref = useRef<Map<string, number>>(new Map());
  const retry_timers_ref = useRef<Set<ReturnType<typeof setTimeout>>>(
    new Set(),
  );
  const [discovery_tick, set_discovery_tick] = useState(0);
  const field_ref = useRef<HTMLDivElement>(null);
  const encrypt_by_default_ref = useRef(preferences.encrypt_emails === true);

  encrypt_by_default_ref.current = preferences.encrypt_emails === true;

  const focus_input = () => {
    field_ref.current?.querySelector("input")?.focus();
  };

  useEffect(() => {
    const timers = retry_timers_ref.current;

    return () => {
      for (const timer of timers) {
        clearTimeout(timer);
      }
      timers.clear();
    };
  }, []);

  const show_locks = preferences.show_encryption_indicators;

  const classification_version = use_recipient_classification(
    all_recipients ?? recipients,
  );
  const seen_classification_ref = useRef(classification_version);

  const has_external_recipient = (all_recipients ?? recipients).some(
    (email) => is_valid_email(email) && !is_internal_recipient(email),
  );

  const resolve_encryption_status = (
    email: string,
  ): EncryptionStatus | undefined => {
    const status = encryption_map.get(email);

    if (
      sender_is_linked &&
      (status === "encrypted" ||
        (status === "available" && pgp_override !== true))
    ) {
      return "transit";
    }

    if (
      status === "encrypted" &&
      has_external_recipient &&
      is_internal_recipient(email)
    ) {
      return "transit";
    }

    return status;
  };

  useEffect(() => {
    if (seen_epoch_ref.current === lock_epoch) return;

    seen_epoch_ref.current = lock_epoch;
    generation_ref.current += 1;
    resolved_ref.current.clear();
    in_flight_ref.current.clear();
    internal_ref.current.clear();
    retry_count_ref.current.clear();
    set_encryption_map(new Map());
    set_discovery_tick((tick) => tick + 1);
  }, [lock_epoch]);

  useEffect(() => {
    if (seen_classification_ref.current === classification_version) return;

    seen_classification_ref.current = classification_version;

    const moved = [...internal_ref.current].filter(
      (email) => !is_internal_recipient(email),
    );

    if (moved.length === 0) return;

    for (const email of moved) {
      resolved_ref.current.delete(email);
      internal_ref.current.delete(email);
      retry_count_ref.current.delete(email);
    }
    set_discovery_tick((tick) => tick + 1);
  }, [classification_version]);

  useEffect(() => {
    if (!lock_scope) return;

    if (!show_locks || seen_epoch_ref.current !== lock_epoch) {
      forget_field_lock_statuses(lock_scope, field_id);

      return;
    }

    const shown: [string, RecipientLockEntry][] = [];

    for (const email of recipients) {
      const status = encryption_map.get(email);

      if (status === undefined) continue;
      shown.push([
        email,
        {
          status,
          internal:
            internal_ref.current.has(email) || is_internal_recipient(email),
          shown: resolve_encryption_status(email),
        },
      ]);
    }

    record_field_lock_statuses(lock_scope, field_id, shown);
  }, [
    lock_scope,
    field_id,
    encryption_map,
    recipients,
    show_locks,
    lock_epoch,
    classification_version,
    sender_is_linked,
    pgp_override,
    has_external_recipient,
  ]);

  useEffect(() => {
    if (!lock_scope) return;

    return () => forget_field_lock_statuses(lock_scope, field_id);
  }, [lock_scope, field_id]);

  useEffect(() => {
    if (!show_locks) return;

    const schedule_discovery_retry = (delay_ms: number) => {
      const timer = setTimeout(() => {
        retry_timers_ref.current.delete(timer);
        set_discovery_tick((tick) => tick + 1);
      }, delay_ms);

      retry_timers_ref.current.add(timer);
    };

    const generation = generation_ref.current;
    const current_set = new Set(recipients);
    const to_discover: string[] = [];

    for (const email of recipients) {
      if (resolved_ref.current.has(email)) continue;
      if (in_flight_ref.current.has(email)) continue;

      if (is_internal_recipient(email)) {
        resolved_ref.current.add(email);
        internal_ref.current.add(email);
        set_encryption_map((prev) => {
          const next = new Map(prev);

          next.set(email, "encrypted");

          return next;
        });
        void is_unregistered_aster_address(email).then((unregistered) => {
          if (!unregistered || generation !== generation_ref.current) return;
          set_encryption_map((prev) => {
            if (!prev.has(email)) return prev;

            const next = new Map(prev);

            next.delete(email);

            return next;
          });
        });
      } else {
        const retries = retry_count_ref.current.get(email) || 0;

        if (retries >= 3) continue;

        in_flight_ref.current.add(email);
        set_encryption_map((prev) => {
          const next = new Map(prev);

          next.set(email, "checking");

          return next;
        });
        to_discover.push(email);
      }
    }

    for (const key of [...resolved_ref.current]) {
      if (!current_set.has(key)) {
        resolved_ref.current.delete(key);
        internal_ref.current.delete(key);
        retry_count_ref.current.delete(key);
        set_encryption_map((prev) => {
          const next = new Map(prev);

          next.delete(key);

          return next;
        });
      }
    }

    for (const key of [...in_flight_ref.current]) {
      if (!current_set.has(key)) {
        in_flight_ref.current.delete(key);
        retry_count_ref.current.delete(key);
        set_encryption_map((prev) => {
          const next = new Map(prev);

          next.delete(key);

          return next;
        });
      }
    }

    const run_discovery = (pending: string[]) => {
      if (
        preferences.auto_discover_keys === false &&
        !encrypt_by_default_ref.current &&
        preferences.require_encryption !== true &&
        pgp_override !== true
      ) {
        for (const email of pending) {
          in_flight_ref.current.delete(email);
        }
        set_encryption_map((prev) => {
          const next = new Map(prev);

          for (const email of pending) {
            next.set(email, "transit");
          }

          return next;
        });

        return;
      }

      discover_external_keys_batch(pending)
        .then(async (result) => {
          if (generation !== generation_ref.current) return;

          const key_map = new Map<string, EncryptionStatus>();

          if (result.data) {
            for (const info of result.data) {
              const status: EncryptionStatus = await opportunistic_lock_status(
                info,
                encrypt_by_default_ref.current,
              ).catch(() => "unknown" as const);

              key_map.set(info.email.toLowerCase(), status);
            }
          }

          if (generation !== generation_ref.current) return;

          const resolved_statuses = new Map<string, EncryptionStatus>();
          const retry_delays: number[] = [];

          for (const email of pending) {
            const found = key_map.get(email.toLowerCase());

            if (found !== undefined) {
              resolved_statuses.set(email, found);
              resolved_ref.current.add(email);
              in_flight_ref.current.delete(email);
            } else if (
              !result.data ||
              result.data.length === 0 ||
              result.error
            ) {
              in_flight_ref.current.delete(email);
              const count = (retry_count_ref.current.get(email) || 0) + 1;

              retry_count_ref.current.set(email, count);
              if (count < 3) {
                resolved_statuses.set(email, "checking");
                retry_delays.push(2000 * count);
              } else {
                resolved_statuses.set(
                  email,
                  result.error ? "unknown" : "transit",
                );
              }
            } else {
              resolved_statuses.set(email, "transit");
              resolved_ref.current.add(email);
              in_flight_ref.current.delete(email);
            }
          }

          set_encryption_map((prev) => {
            const next = new Map(prev);

            for (const [email, status] of resolved_statuses) {
              next.set(email, status);
            }

            return next;
          });

          if (retry_delays.length > 0) {
            schedule_discovery_retry(Math.max(...retry_delays));
          }
        })
        .catch(() => {
          if (generation !== generation_ref.current) return;

          let should_retry = false;

          for (const email of pending) {
            in_flight_ref.current.delete(email);
            const count = (retry_count_ref.current.get(email) || 0) + 1;

            retry_count_ref.current.set(email, count);

            if (count < 3) {
              should_retry = true;
            }
          }

          set_encryption_map((prev) => {
            const next = new Map(prev);

            for (const email of pending) {
              const count = retry_count_ref.current.get(email) || 0;

              next.set(email, count >= 3 ? "unknown" : "checking");
            }

            return next;
          });

          if (should_retry) {
            const max_count = Math.max(
              ...pending.map((e) => retry_count_ref.current.get(e) || 1),
            );

            schedule_discovery_retry(2000 * max_count);
          }
        });
    };

    if (to_discover.length > 0) {
      classify_recipients(to_discover)
        .then((classified) => {
          if (generation !== generation_ref.current) return;

          const still_pending = to_discover.filter((email) =>
            in_flight_ref.current.has(email),
          );
          const hosted = still_pending.filter(
            (email) =>
              classified.get(normalize_recipient_address(email)) === "internal",
          );
          const remaining = still_pending.filter(
            (email) => !hosted.includes(email),
          );

          if (hosted.length > 0) {
            for (const email of hosted) {
              resolved_ref.current.add(email);
              internal_ref.current.add(email);
              in_flight_ref.current.delete(email);
            }

            set_encryption_map((prev) => {
              const next = new Map(prev);

              for (const email of hosted) {
                next.set(email, "encrypted");
              }

              return next;
            });
          }

          if (remaining.length > 0) {
            run_discovery(remaining);
          }
        })
        .catch(() => run_discovery(to_discover));
    }
  }, [
    recipients,
    show_locks,
    discovery_tick,
    preferences.auto_discover_keys,
    preferences.encrypt_emails,
    preferences.require_encryption,
    pgp_override,
  ]);

  const contact_avatar_map = useMemo(() => {
    const map = new Map<string, string>();

    for (const contact of contacts) {
      if (!contact.avatar_url) continue;
      for (const email of contact.emails) {
        if (email) map.set(email.toLowerCase(), contact.avatar_url);
      }
    }

    return map;
  }, [contacts]);

  useLayoutEffect(() => {
    if (recipients.length <= 1) {
      set_is_expanded(false);
      set_overflow_count(0);

      return;
    }

    const container = measure_ref.current;

    if (!container) return;

    const calculate = () => {
      const badges = container.querySelectorAll(
        "[data-measure]",
      ) as NodeListOf<HTMLElement>;
      const more_el = container.querySelector(
        "[data-measure-more]",
      ) as HTMLElement | null;

      if (badges.length === 0) {
        set_overflow_count(0);

        return;
      }

      const available = container.clientWidth;
      const more_width = more_el ? more_el.offsetWidth : 60;
      const input_min = 120;
      const gap = 6;

      let used = 0;
      let fits = 0;

      for (let i = 0; i < badges.length; i++) {
        const w = badges[i].offsetWidth;
        const gap_before = i > 0 ? gap : 0;
        const width_after = used + gap_before + w;
        const remaining = badges.length - (i + 1);

        let space_needed = gap + input_min;

        if (remaining > 0) {
          space_needed += gap + more_width;
        }

        if (width_after + space_needed <= available || i === 0) {
          fits++;
          used = width_after;
        } else {
          break;
        }
      }

      set_overflow_count(Math.max(0, recipients.length - fits));
    };

    calculate();

    const observer = new ResizeObserver(calculate);

    observer.observe(container);

    return () => observer.disconnect();
  }, [recipients, is_expanded]);

  const visible_count =
    overflow_count > 0 ? recipients.length - overflow_count : recipients.length;
  const visible_recipients = is_expanded
    ? recipients
    : recipients.slice(0, visible_count);
  const hidden_count = is_expanded ? 0 : overflow_count;

  const start_edit = (email: string) => {
    set_editing_email(email);
    set_edit_value(email);
    set_edit_invalid(false);
  };

  const finish_edit = (refocus: boolean) => {
    set_editing_email(null);
    set_edit_value("");
    set_edit_invalid(false);
    if (refocus) {
      requestAnimationFrame(focus_input);
    }
  };

  const commit_edit = (refocus: boolean): boolean => {
    if (editing_email === null) return true;
    const result = resolve_recipient_edit(edit_value, editing_email);

    if (result.kind === "invalid") {
      set_edit_invalid(true);

      return false;
    }
    if (result.kind === "removed") {
      on_remove_recipient(editing_email);
    } else if (result.kind === "changed" && on_replace_recipient) {
      on_replace_recipient(editing_email, result.email);
    }
    finish_edit(refocus);

    return true;
  };

  const handle_edit_key_down = (e: React.KeyboardEvent<HTMLInputElement>) => {
    e.stopPropagation();
    if (e["key"] === "Escape") {
      e.preventDefault();
      finish_edit(true);

      return;
    }
    if (e["key"] === "Enter" || e["key"] === "," || e["key"] === ";") {
      e.preventDefault();
      commit_edit(true);

      return;
    }
    if (e["key"] === "Tab" && !commit_edit(false)) {
      e.preventDefault();
    }
  };

  const remove_and_focus = (email: string) => {
    on_remove_recipient(email);
    requestAnimationFrame(focus_input);
  };

  const focus_chip = (from: HTMLElement, step: number) => {
    const chips = Array.from(
      field_ref.current?.querySelectorAll<HTMLElement>(
        "[data-recipient-chip]",
      ) ?? [],
    );
    const index = chips.indexOf(from);
    const is_rtl =
      getComputedStyle(field_ref.current ?? document.body).direction === "rtl";
    const next = index + (is_rtl ? -step : step);

    if (next >= chips.length) {
      focus_input();
    } else if (next >= 0) {
      chips[next].focus();
    }
  };

  const handle_chip_key_down = (e: React.KeyboardEvent) => {
    const chip = (e.target as HTMLElement).closest<HTMLElement>(
      "[data-recipient-chip]",
    );

    if (!chip) return false;
    const email = chip.dataset["recipientChip"] ?? "";

    if (e["key"] === "ArrowLeft" || e["key"] === "ArrowRight") {
      e.preventDefault();
      focus_chip(chip, e["key"] === "ArrowLeft" ? -1 : 1);
    } else if (e["key"] === "Backspace" || e["key"] === "Delete") {
      e.preventDefault();
      remove_and_focus(email);
    }

    return true;
  };

  const handle_key_down = (e: React.KeyboardEvent) => {
    if (handle_chip_key_down(e)) return;
    const target = e.target as HTMLElement;

    if (
      e["key"] === "ArrowLeft" &&
      target.tagName === "INPUT" &&
      (target as HTMLInputElement).selectionStart === 0 &&
      (target as HTMLInputElement).selectionEnd === 0
    ) {
      const chips = field_ref.current?.querySelectorAll<HTMLElement>(
        "[data-recipient-chip]",
      );
      const last = chips?.[chips.length - 1];

      if (last) {
        e.preventDefault();
        last.focus();
      }

      return;
    }
    if (e["key"] === "Backspace" && e.repeat && !input_value) {
      e.preventDefault();

      return;
    }
    if (e["key"] === "Backspace" && !input_value && recipients.length > 0) {
      if (hidden_count > 0) {
        set_is_expanded(true);

        return;
      }

      e.preventDefault();
      on_remove_last();
      on_input_change(recipients[recipients.length - 1]);
    }
  };

  const handle_select = (email: string) => {
    if (!is_valid_email(email)) return;

    if (contains_address(all_recipients ?? recipients, email)) {
      on_input_change("");

      return;
    }

    on_add_recipient(email);
    on_input_change("");
  };

  return (
    <div ref={field_ref} className={cn("flex items-start gap-2", class_name)}>
      <button
        className={cn(
          "text-sm flex-shrink-0 py-1.5 text-txt-tertiary cursor-text",
          label_class_name,
        )}
        tabIndex={-1}
        type="button"
        onClick={focus_input}
      >
        {label}
      </button>
      <div className="flex-1 relative min-w-0">
        {recipients.length > 1 && (
          <div
            ref={measure_ref}
            aria-hidden="true"
            className="absolute inset-x-0 top-0 flex items-center gap-1.5 invisible pointer-events-none overflow-hidden"
            style={{ height: 0 }}
          >
            {recipients.map((email) => (
              <div
                key={email}
                data-measure
                className="flex max-w-full items-center gap-1.5 rounded-full px-2 py-1 flex-shrink-0"
                style={{ border: "1px solid transparent" }}
              >
                {(show_locks || (pgp_override === true && !!on_toggle_pgp)) && (
                  <span className="flex-shrink-0" style={{ width: 12 }} />
                )}
                <span className="w-5 h-5 flex-shrink-0 rounded-full" />
                <span className="min-w-0 text-sm truncate">{email}</span>
                <span className="w-5 h-5 flex-shrink-0" />
              </div>
            ))}
            <div
              data-measure-more
              className="flex items-center px-2.5 py-1 rounded-full text-xs font-medium flex-shrink-0"
              style={{ border: "1px solid transparent" }}
            >
              {t("common.n_more_recipients", { count: recipients.length - 1 })}
            </div>
          </div>
        )}
        <div
          className={cn(
            "flex flex-wrap items-center gap-1.5",
            is_expanded &&
              overflow_count > 0 &&
              "max-h-[160px] overflow-y-auto pe-1",
            list_class_name,
          )}
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) focus_input();
          }}
          onKeyDown={handle_key_down}
        >
          {visible_recipients.map((email) =>
            editing_email === email ? (
              <div
                key={email}
                className="flex min-w-[160px] max-w-full flex-col"
              >
                <div className="flex min-w-0 items-center gap-1.5 rounded-full bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] ps-2">
                  <ProfileAvatar
                    use_domain_logo
                    className="shrink-0"
                    email={edit_value || email}
                    image_url={contact_avatar_map.get(
                      edit_value.trim().toLowerCase(),
                    )}
                    name={get_email_username(edit_value || email)}
                    size="xs"
                  />
                  <input
                    ref={edit_input_ref}
                    aria-describedby={edit_invalid ? edit_error_id : undefined}
                    aria-invalid={edit_invalid}
                    aria-label={t("mail.edit_recipient_address")}
                    autoCapitalize="off"
                    autoComplete="off"
                    className={cn(
                      "min-w-0 max-w-full rounded-full border bg-transparent px-2.5 py-1 text-sm text-txt-primary outline-none",
                      edit_invalid
                        ? "border-red-500"
                        : "border-[var(--border-secondary)] focus:border-[var(--accent-color)]",
                    )}
                    data-recipient-edit
                    inputMode="email"
                    spellCheck={false}
                    style={{
                      width: `${Math.max(edit_value.length, 12) + 2}ch`,
                    }}
                    type="text"
                    value={edit_value}
                    onBlur={() => commit_edit(false)}
                    onChange={(e) => {
                      set_edit_value(e.target.value);
                      set_edit_invalid(false);
                    }}
                    onKeyDown={handle_edit_key_down}
                  />
                </div>
                {edit_invalid && (
                  <span
                    className="px-2.5 pt-0.5 text-xs text-red-600 dark:text-red-400"
                    id={edit_error_id}
                    role="alert"
                  >
                    {t("common.enter_valid_email")}
                  </span>
                )}
              </div>
            ) : (
              <RecipientBadge
                key={email}
                class_name={chip_class_name}
                email={email}
                encryption_status={
                  show_locks ? resolve_encryption_status(email) : undefined
                }
                image_url={contact_avatar_map.get(email.toLowerCase())}
                move_targets={recipient_move_targets(field)}
                on_edit={
                  on_replace_recipient ? () => start_edit(email) : undefined
                }
                on_move={
                  on_move_recipient
                    ? (target) => on_move_recipient(email, target)
                    : undefined
                }
                on_remove={() => remove_and_focus(email)}
                on_toggle_encryption={on_toggle_pgp}
                pgp_override={pgp_override}
                sender_is_linked={sender_is_linked}
                with_menu={field !== undefined}
              />
            ),
          )}
          {hidden_count > 0 && (
            <button
              className="flex items-center px-2.5 py-1 rounded-full text-xs font-medium transition-colors border cursor-pointer bg-surf-tertiary border-transparent text-txt-secondary"
              type="button"
              onClick={() => set_is_expanded(true)}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "var(--bg-hover)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "var(--bg-tertiary)";
              }}
            >
              {t("common.n_more_recipients", { count: hidden_count })}
            </button>
          )}
          {is_expanded && overflow_count > 0 && (
            <button
              className="flex items-center px-2 py-1 rounded-full text-xs transition-colors cursor-pointer text-txt-muted"
              type="button"
              onClick={() => set_is_expanded(false)}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "var(--text-secondary)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "var(--text-muted)";
              }}
            >
              {t("common.show_less")}
            </button>
          )}
          <div
            className={cn(
              "flex-1 min-w-[120px] compose_recipient_input",
              input_class_name,
            )}
          >
            <EmailAutocomplete
              auto_focus={auto_focus}
              tab_stop={field}
              contacts={contacts}
              existing_emails={all_recipients ?? recipients}
              on_change={on_input_change}
              on_select={handle_select}
              placeholder={
                recipients.length === 0 ? t("common.recipients") : ""
              }
              recent_recipients={recent_recipients}
              value={input_value}
            />
          </div>
        </div>
      </div>
      {show_cc_bcc_buttons && (
        <div className="flex items-center gap-1 flex-shrink-0">
          {!show_cc && (
            <button
              className={COMPOSE_TEXT_BUTTON_CLASS}
              data-compose-action="show_cc"
              title={t("common.carbon_copy")}
              type="button"
              onClick={(event) => {
                const compose_root = event.currentTarget.closest(
                  "[data-compose-root]",
                );

                on_show_cc?.();
                focus_revealed_row(compose_root, "cc");
              }}
            >
              {t("mail.cc")}
            </button>
          )}
          {!show_bcc && (
            <button
              className={COMPOSE_TEXT_BUTTON_CLASS}
              data-compose-action="show_bcc"
              title={t("common.blind_carbon_copy")}
              type="button"
              onClick={(event) => {
                const compose_root = event.currentTarget.closest(
                  "[data-compose-root]",
                );

                on_show_bcc?.();
                focus_revealed_row(compose_root, "bcc");
              }}
            >
              {t("mail.bcc")}
            </button>
          )}
        </div>
      )}
      {on_close && (
        <button
          aria-label={t("common.close")}
          className={COMPOSE_ROW_ICON_BUTTON_CLASS}
          type="button"
          onClick={on_close}
        >
          <CloseIcon className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

interface ComposeFormFieldsProps {
  compose: UseComposeReturn;
  auto_focus_to?: boolean;
}

export function ComposeFormFields({
  compose,
  auto_focus_to = false,
}: ComposeFormFieldsProps) {
  const { t } = use_i18n();
  const spellcheck = use_compose_spellcheck();
  const subject_ref = useRef<HTMLInputElement>(null);

  const compose_all_recipients = [
    ...compose.recipients.to,
    ...compose.recipients.cc,
    ...compose.recipients.bcc,
  ];

  return (
    <>
      <div className="px-4 py-2 aster_field_row border-b border-[var(--aster-floating-divider)]">
        <RecipientField
          show_cc_bcc_buttons
          all_recipients={compose_all_recipients}
          auto_focus={auto_focus_to}
          contacts={compose.contacts}
          input_value={compose.inputs.to}
          label={t("mail.to")}
          label_class_name="compose_field_label"
          field="to"
          on_move_recipient={(email, target) =>
            compose.move_recipient("to", target, email)
          }
          on_replace_recipient={(from, email) =>
            compose.replace_recipient("to", from, email)
          }
          on_add_recipient={(email) => compose.add_recipient("to", email)}
          on_input_change={(val) => compose.update_input("to", val)}
          on_remove_last={() => compose.remove_last_recipient("to")}
          on_remove_recipient={(email) => compose.remove_recipient("to", email)}
          on_show_bcc={compose.show_bcc_field}
          on_show_cc={compose.show_cc_field}
          on_toggle_pgp={compose.toggle_pgp}
          lock_scope={compose.lock_scope}
          sender_is_linked={compose.selected_sender?.type === "external"}
          pgp_override={compose.pgp_override}
          recent_recipients={compose.recent_recipients}
          recipients={compose.recipients.to}
          show_bcc={compose.visibility.bcc || compose.recipients.bcc.length > 0}
          show_cc={compose.visibility.cc || compose.recipients.cc.length > 0}
        />
      </div>

      {(compose.visibility.cc || compose.recipients.cc.length > 0) && (
        <div className="px-4 py-2 aster_field_row border-b border-[var(--aster-floating-divider)]">
          <RecipientField
            all_recipients={compose_all_recipients}
            contacts={compose.contacts}
            input_value={compose.inputs.cc}
            label={t("mail.cc")}
            label_class_name="compose_field_label"
            field="cc"
            on_move_recipient={(email, target) =>
              compose.move_recipient("cc", target, email)
            }
            on_replace_recipient={(from, email) =>
              compose.replace_recipient("cc", from, email)
            }
            on_add_recipient={(email) => compose.add_recipient("cc", email)}
            on_close={compose.hide_cc_field}
            on_input_change={(val) => compose.update_input("cc", val)}
            on_remove_last={() => compose.remove_last_recipient("cc")}
            on_remove_recipient={(email) =>
              compose.remove_recipient("cc", email)
            }
            on_toggle_pgp={compose.toggle_pgp}
            lock_scope={compose.lock_scope}
            sender_is_linked={compose.selected_sender?.type === "external"}
            pgp_override={compose.pgp_override}
            recent_recipients={compose.recent_recipients}
            recipients={compose.recipients.cc}
          />
        </div>
      )}

      {(compose.visibility.bcc || compose.recipients.bcc.length > 0) && (
        <div className="px-4 py-2 aster_field_row border-b border-[var(--aster-floating-divider)]">
          <RecipientField
            all_recipients={compose_all_recipients}
            contacts={compose.contacts}
            input_value={compose.inputs.bcc}
            label={t("mail.bcc")}
            label_class_name="compose_field_label"
            field="bcc"
            on_move_recipient={(email, target) =>
              compose.move_recipient("bcc", target, email)
            }
            on_replace_recipient={(from, email) =>
              compose.replace_recipient("bcc", from, email)
            }
            on_add_recipient={(email) => compose.add_recipient("bcc", email)}
            on_close={compose.hide_bcc_field}
            on_input_change={(val) => compose.update_input("bcc", val)}
            on_remove_last={() => compose.remove_last_recipient("bcc")}
            on_remove_recipient={(email) =>
              compose.remove_recipient("bcc", email)
            }
            on_toggle_pgp={compose.toggle_pgp}
            lock_scope={compose.lock_scope}
            sender_is_linked={compose.selected_sender?.type === "external"}
            pgp_override={compose.pgp_override}
            recent_recipients={compose.recent_recipients}
            recipients={compose.recipients.bcc}
          />
        </div>
      )}

      <RecipientIdentityNotice
        class_name="px-4 py-2 border-b border-[var(--aster-floating-divider)]"
        is_sending={compose.is_sending || compose.is_scheduling}
        lane_viewer={compose.lane_viewer}
        recipients={compose_all_recipients}
      />

      <div className="flex items-start gap-2 px-4 py-2 aster_field_row border-b border-[var(--aster-floating-divider)]">
        <button
          className="compose_field_label text-sm flex-shrink-0 py-1.5 text-txt-tertiary cursor-text"
          tabIndex={-1}
          type="button"
          onClick={() => subject_ref.current?.focus()}
        >
          {t("mail.subject")}
        </button>
        <input
          ref={subject_ref}
          aria-label={t("mail.subject")}
          data-compose-tab="subject"
          className="flex-1 w-full bg-transparent border-none outline-none py-1.5 text-sm text-txt-primary placeholder:text-txt-muted"
          maxLength={998}
          placeholder=""
          spellCheck={spellcheck}
          type="text"
          value={compose.subject}
          onChange={(e) => compose.set_subject(e.target.value)}
        />
      </div>
    </>
  );
}

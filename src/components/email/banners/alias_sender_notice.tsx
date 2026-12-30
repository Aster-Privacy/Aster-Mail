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
import type { SenderTrust } from "@/lib/sender_trust";
import type { DecryptedThreadMessage } from "@/types/thread";

import { useState, useSyncExternalStore } from "react";
import { AtSymbolIcon, ShieldExclamationIcon } from "@heroicons/react/24/solid";

import { Button } from "@/components/ui/button";
import { StatusAlert } from "@/components/ui/status_alert";
import { show_toast } from "@/components/toast/simple_toast";
import { use_preferences } from "@/contexts/preferences_context";
import { emit_alias_patched, emit_aliases_changed } from "@/hooks/mail_events";
import {
  find_message_alias,
  get_cached_ghost_aliases,
  patch_cached_alias,
  subscribe_aliases,
} from "@/hooks/use_sidebar_aliases";
import { find_unexpected_sender } from "@/lib/alias_sender_match";
import { use_i18n } from "@/lib/i18n/context";
import { saved_contact_name } from "@/lib/sender_trust_store";
import { is_system_email } from "@/lib/utils";
import { is_ghost_address, is_ghost_email } from "@/stores/ghost_alias_store";
import { is_alias_watched } from "@/utils/watched_aliases";
import {
  MAX_ALIAS_WEBSITES,
  update_alias,
  type DecryptedEmailAlias,
} from "@/services/api/aliases";
import { update_domain_address } from "@/services/api/domains";

const DOMAIN_ALIAS_PREFIX = "domain-";
const SLOT = /(\[\[domain\]\]|\[\[address\]\])/;

type AliasChange = { is_enabled: false } | { websites: string[] };

interface AliasSenderNoticeProps {
  message: DecryptedThreadMessage;
  trust: SenderTrust | null | undefined;
  received_on_address?: string | null;
  auth_warning_shown?: boolean;
  is_unsolicited?: boolean;
  className?: string;
}

function is_own_ghost_address(address: string): boolean {
  const wanted = address.trim().toLowerCase();

  return (
    !!wanted &&
    (is_ghost_email(wanted) ||
      (get_cached_ghost_aliases() ?? []).some(
        (ghost) => ghost.full_address.trim().toLowerCase() === wanted,
      ))
  );
}

function received_ghost_address(
  message: DecryptedThreadMessage,
  received_on_address: string | null | undefined,
): string | null {
  if (received_on_address) {
    return is_ghost_address(received_on_address) ? received_on_address : null;
  }

  const recipients = message.to_recipients ?? [];
  const address = recipients.length === 1 ? recipients[0].email : "";

  return is_own_ghost_address(address) ? address : null;
}

async function save_alias(alias: DecryptedEmailAlias, change: AliasChange) {
  const response = alias.domain_id
    ? await update_domain_address(
        alias.domain_id,
        alias.id.slice(DOMAIN_ALIAS_PREFIX.length),
        change,
      )
    : await update_alias(alias.id, change);

  if (response.error) throw new Error(response.error);
}

export function AliasSenderNotice({
  message,
  trust,
  received_on_address,
  auth_warning_shown = false,
  is_unsolicited = false,
  className = "mx-4 mt-2 mb-3",
}: AliasSenderNoticeProps) {
  const { t } = use_i18n();
  const { preferences } = use_preferences();
  const [saving, set_saving] = useState(false);
  const get_alias = () =>
    find_message_alias(message.routing_token, [
      received_on_address,
      ...(message.to_recipients ?? []).map((r) => r.email),
      ...(message.cc_recipients ?? []).map((r) => r.email),
    ]);
  const alias = useSyncExternalStore(subscribe_aliases, get_alias, get_alias);

  if (
    !trust ||
    message.item_type !== "received" ||
    preferences.show_alias_indicators === false ||
    is_system_email(message) ||
    saved_contact_name(trust.address)
  ) {
    return null;
  }

  const ghost_address = is_unsolicited
    ? received_ghost_address(message, received_on_address)
    : null;
  const watched_alias =
    alias?.is_enabled &&
    !alias.websites_unreadable &&
    is_alias_watched(preferences.watched_aliases, alias.full_address)
      ? alias
      : null;
  const address = ghost_address ?? watched_alias?.full_address;

  if (!address) return null;

  const sender = find_unexpected_sender(
    trust.address,
    ghost_address ? [] : watched_alias?.websites,
  );

  if (!sender) return null;

  const is_suspicious =
    message.is_spam === true ||
    !!trust.warning ||
    trust.auth_state === "failed";
  const website =
    ghost_address || is_suspicious || trust.auth_state === "unverified"
      ? null
      : sender.website;
  const can_disable =
    is_suspicious &&
    !ghost_address &&
    !watched_alias?.is_retained_primary &&
    !watched_alias?.downgrade_grace_expires_at;
  const is_warning = is_suspicious && !trust.warning && !auth_warning_shown;

  const apply = async (
    change: AliasChange,
    success: string,
    failure: string,
  ) => {
    if (!watched_alias) return;
    set_saving(true);
    try {
      await save_alias(watched_alias, change);
      patch_cached_alias(watched_alias.id, change);
      show_toast(success, "success");
      emit_alias_patched({ id: watched_alias.id, change });
      if ("is_enabled" in change) emit_aliases_changed();
    } catch {
      show_toast(failure, "error");
    } finally {
      set_saving(false);
    }
  };

  const approve_sender = () => {
    const websites = watched_alias?.websites ?? [];

    if (!website) return;
    if (websites.length >= MAX_ALIAS_WEBSITES) {
      show_toast(t("common.alias_websites_limit_reached"), "error");

      return;
    }

    void apply(
      { websites: [...websites, website] },
      t("common.alias_websites_updated"),
      t("common.failed_update_alias_websites"),
    );
  };

  const disable_alias = () =>
    void apply(
      { is_enabled: false },
      t("settings.alias_disabled_toast"),
      t("settings.alias_toggle_failed"),
    );

  const explanation = t(
    ghost_address ? "mail.alias_sender_ghost" : "mail.alias_sender_unexpected",
    { domain: "[[domain]]", address: "[[address]]" },
  )
    .split(SLOT)
    .map((part, position) => {
      if (position % 2 === 0) return part;

      return (
        <bdi
          key={position}
          className={`font-semibold ${is_warning ? "" : "text-txt-primary"}`}
        >
          {part === "[[domain]]" ? sender.domain : address}
        </bdi>
      );
    });

  return (
    <StatusAlert
      className={className}
      data-alias-sender={is_suspicious ? "suspicious" : "unexpected"}
      icon={is_suspicious ? ShieldExclamationIcon : AtSymbolIcon}
      role={is_suspicious ? "alert" : "note"}
      title={is_suspicious ? t("mail.alias_sender_leaked_title") : undefined}
      tone={is_warning ? "warning" : "neutral"}
    >
      <div
        className={
          is_suspicious
            ? "space-y-2"
            : "flex flex-wrap items-start justify-between gap-x-4 gap-y-3"
        }
      >
        <p className={is_suspicious ? undefined : "min-w-0 flex-1 basis-60"}>
          {explanation}
        </p>
        {(can_disable || website) && (
          <div
            className={`flex flex-wrap gap-2 ${is_suspicious ? "" : "-my-1"}`}
          >
            {can_disable && (
              <Button
                className={
                  is_warning
                    ? "!bg-white !text-amber-900 hover:!bg-white/90"
                    : undefined
                }
                disabled={saving}
                size="sm"
                type="button"
                variant="secondary"
                onClick={(e) => {
                  e.stopPropagation();
                  disable_alias();
                }}
              >
                {t("mail.alias_sender_disable")}
              </Button>
            )}
            {website && (
              <Button
                className={
                  is_warning
                    ? "!bg-white/15 !text-white hover:!bg-white/25"
                    : undefined
                }
                disabled={saving}
                size="sm"
                type="button"
                variant="secondary"
                onClick={(e) => {
                  e.stopPropagation();
                  approve_sender();
                }}
              >
                {t("mail.alias_sender_approve")}
              </Button>
            )}
          </div>
        )}
      </div>
    </StatusAlert>
  );
}

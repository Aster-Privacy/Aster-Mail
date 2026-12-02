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
import type {} from "@/services/api/aliases";
import type {} from "@/lib/i18n/types";

import { useCallback, useEffect, useState } from "react";
import {
  AdjustmentsHorizontalIcon,
  NoSymbolIcon,
  EyeSlashIcon,
} from "@heroicons/react/24/outline";
import { Island, IslandEmpty, IslandRow } from "@aster/ui";

import { format_relative_time } from "../alias_stats_format";

import { decrypt_mail_envelope } from "@/components/email/shared/decrypt_envelope";
import { LoadFailedNotice } from "@/components/settings/load_failed_notice";
import { use_i18n } from "@/lib/i18n/context";
import { Spinner } from "@/components/ui/spinner";
import {
  get_alias_delivery_log,
  get_domain_address_delivery_log,
  type DeliveryEvent,
} from "@/services/api/aliases";

export function delivery_reason_label(
  t: ReturnType<typeof use_i18n>["t"],
  reason: string,
): string {
  switch (reason) {
    case "sender_pin":
      return t("settings.alias_delivery_log_reason_sender_pin");
    case "alias_rule":
      return t("settings.alias_delivery_log_reason_alias_rule");
    case "alias_disabled":
      return t("settings.alias_delivery_log_reason_alias_disabled");
    default:
      return t("settings.alias_delivery_log_reason_unknown");
  }
}

export function delivery_reason_icon(reason: string): React.ReactNode {
  switch (reason) {
    case "sender_pin":
      return <NoSymbolIcon className="text-red-500 shrink-0" />;
    case "alias_rule":
      return <AdjustmentsHorizontalIcon className="text-orange-500 shrink-0" />;
    case "alias_disabled":
      return <EyeSlashIcon className="text-txt-muted shrink-0" />;
    default:
      return <NoSymbolIcon className="text-txt-muted shrink-0" />;
  }
}

async function decrypt_event_senders(
  events: DeliveryEvent[],
): Promise<Record<string, string>> {
  const entries = await Promise.all(
    events.map(async (ev) => {
      if (!ev.sender_encrypted) return null;
      const envelope = await decrypt_mail_envelope<{
        from: { email: string };
      }>(ev.sender_encrypted, ev.sender_nonce ?? "").catch(() => null);

      return envelope?.from?.email
        ? ([ev.id, envelope.from.email] as const)
        : null;
    }),
  );

  return Object.fromEntries(entries.filter((e) => e !== null));
}

function sender_description(
  t: ReturnType<typeof use_i18n>["t"],
  sender: string | undefined,
  created_at: string,
): string {
  const when = format_relative_time(t, created_at);

  return sender
    ? `${t("settings.alias_delivery_log_from", { sender })} - ${when}`
    : when;
}

export function DeliveryLogPanel({
  alias_id,
  domain_address_id,
  locked,
}: {
  alias_id?: string;
  domain_address_id?: string;
  locked?: boolean;
}) {
  const { t } = use_i18n();
  const [events, set_events] = useState<DeliveryEvent[]>([]);
  const [loading, set_loading] = useState(true);
  const [load_error, set_load_error] = useState(false);
  const [expanded, set_expanded] = useState(false);
  const [senders, set_senders] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    if (locked) {
      set_loading(false);

      return;
    }
    set_loading(true);
    set_load_error(false);
    try {
      const response = domain_address_id
        ? await get_domain_address_delivery_log(domain_address_id)
        : await get_alias_delivery_log(alias_id!);

      if (response.data) {
        const loaded = response.data.events ?? [];

        set_events(loaded);
        set_senders(await decrypt_event_senders(loaded));
      } else {
        set_load_error(true);
      }
    } catch {
      set_load_error(true);
      set_events([]);
    } finally {
      set_loading(false);
    }
  }, [alias_id, domain_address_id, locked]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <>
      {loading ? (
        <Island className="flex justify-center" padding="md">
          <Spinner size="md" />
        </Island>
      ) : load_error ? (
        <LoadFailedNotice on_retry={() => load()} />
      ) : events.length === 0 ? (
        <IslandEmpty title={t("settings.alias_delivery_log_empty")} />
      ) : (
        <Island divided>
          {(expanded ? events : events.slice(0, 3)).map((ev) => (
            <IslandRow
              key={ev.id}
              description={sender_description(t, senders[ev.id], ev.created_at)}
              icon={delivery_reason_icon(ev.blocked_reason)}
              label={
                <span className="block truncate">
                  {delivery_reason_label(t, ev.blocked_reason)}
                </span>
              }
            />
          ))}
          {events.length > 3 && (
            <IslandRow
              chevron={false}
              label={
                <span className="text-[13px] text-txt-muted">
                  {expanded
                    ? t("common.show_less")
                    : t("common.n_more", { count: events.length - 3 })}
                </span>
              }
              on_press={() => set_expanded((v) => !v)}
            />
          )}
        </Island>
      )}
    </>
  );
}

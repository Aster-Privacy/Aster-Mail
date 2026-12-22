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
import type { ScreenerUndecided } from "@/services/api/screener";
import type {
  DecisionStatus,
  DecisionView,
} from "@/components/screener/screener_decisions";
import type { ScreenAddress } from "@/components/screener/screener_addresses";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  ClockIcon,
  MagnifyingGlassIcon,
  ShieldCheckIcon,
  UserPlusIcon,
} from "@/components/icons/theme_icons";
import {
  Button,
  IslandEmpty,
  IslandSection,
  IslandSections,
  SettingControlRow,
  SettingToggleRow,
} from "@aster/ui";

import { use_i18n } from "@/lib/i18n/context";
import { use_auth } from "@/contexts/auth_context";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import { SettingsSkeleton } from "@/components/settings/settings_skeleton";
import { show_toast } from "@/components/toast/simple_toast";
import {
  change_decision,
  decision_status,
  filter_decisions,
  load_decisions,
} from "@/components/screener/screener_decisions";
import { load_screen_addresses } from "@/components/screener/screener_addresses";
import {
  load_screener,
  update_screener_settings,
  screener_subscription,
  session_subscription,
} from "@/stores/screener_store";

function format_day(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat(document.documentElement.lang || undefined, {
    dateStyle: "medium",
  }).format(date);
}

export function ScreenerSection() {
  return (
    <AccountScreenerSection
      key={useSyncExternalStore(...session_subscription)}
    />
  );
}

function AccountScreenerSection() {
  const { t } = use_i18n();
  const { user } = use_auth();
  const screener = useSyncExternalStore(...screener_subscription);
  const settings = screener.settings;
  const [items, set_items] = useState<DecisionView[]>([]);
  const [cursor, set_cursor] = useState<string | null>(null);
  const [state, set_state] = useState<"loading" | "ready" | "error">("loading");
  const [loading_more, set_loading_more] = useState(false);

  useEffect(() => {
    let cancelled = false;

    load_decisions().then((page) => {
      if (cancelled) return;
      if (page.status !== "ok") {
        set_state("error");

        return;
      }
      set_items(page.items);
      set_cursor(page.next_cursor);
      set_state("ready");
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const load_more = useCallback(async () => {
    if (!cursor || loading_more) return;
    set_loading_more(true);

    const page = await load_decisions(cursor);

    set_loading_more(false);
    if (page.status !== "ok") return;
    set_items((previous) => {
      const known = new Set(previous.map((item) => item.id));

      return [...previous, ...page.items.filter((item) => !known.has(item.id))];
    });
    set_cursor(page.next_cursor);
  }, [cursor, loading_more]);

  const replace = useCallback((next: DecisionView) => {
    set_items((previous) =>
      previous.map((item) => (item.id === next.id ? next : item)),
    );
  }, []);

  const decisions = {
    items,
    state,
    has_more: !!cursor,
    loading_more,
    load_more,
    replace,
  };
  const [addresses, set_addresses] = useState<ScreenAddress[] | null>(null);
  const [query, set_query] = useState("");
  const [scope_warning, set_scope_warning] = useState(false);
  const [changing, set_changing] = useState<string | null>(null);
  const primary_email = user?.email ?? "";

  useEffect(() => {
    void load_screener();
  }, []);

  useEffect(() => {
    if (!primary_email) return;
    let cancelled = false;

    load_screen_addresses(primary_email)
      .catch(() => [])
      .then((list) => {
        if (!cancelled) set_addresses(list);
      });

    return () => {
      cancelled = true;
    };
  }, [primary_email]);

  const unpinned = useMemo(
    () =>
      (addresses ?? [])
        .filter((entry) => !entry.pinned)
        .map((entry) => entry.id),
    [addresses],
  );
  const shown = useMemo(
    () => filter_decisions(decisions.items, query),
    [decisions.items, query],
  );

  if (!settings) {
    if (screener.load_error) {
      return (
        <IslandEmpty
          action={
            <Button onClick={() => void load_screener({ force: true })}>
              {t("common.retry")}
            </Button>
          }
          title={t("settings.screener_settings_failed")}
        />
      );
    }

    return <SettingsSkeleton variant="list" />;
  }

  const off = !settings.enabled;

  const set_scope = (value: string) => {
    set_scope_warning(false);
    if (value === "all") {
      void update_screener_settings({ screen_all_addresses: true });

      return;
    }
    const address_ids = settings.address_ids.length
      ? settings.address_ids
      : unpinned;

    if (address_ids.length === 0) {
      set_scope_warning(true);

      return;
    }
    void update_screener_settings({
      screen_all_addresses: false,
      address_ids,
    });
  };

  const toggle_address = (id: string, on: boolean) => {
    const next = on
      ? [...new Set([...settings.address_ids, id])]
      : settings.address_ids.filter((entry) => entry !== id);

    if (next.length === 0) {
      set_scope_warning(true);

      return;
    }
    set_scope_warning(false);
    void update_screener_settings({ address_ids: next });
  };

  const set_bypass = (key: keyof typeof settings.bypass, value: boolean) =>
    void update_screener_settings({
      bypass: { ...settings.bypass, [key]: value },
    });

  const on_change_decision = async (item: DecisionView, value: string) => {
    set_changing(item.id);

    const next = await change_decision(item, value as DecisionStatus);

    set_changing(null);
    if (next) {
      decisions.replace(next);
      show_toast(t("settings.screener_decision_changed"), "success");
    } else if (value !== decision_status(item)) {
      show_toast(t("common.something_went_wrong_try_again"), "error");
    }
  };

  return (
    <IslandSections>
      <IslandSection
        description={t("settings.screener_description")}
        icon={<UserPlusIcon />}
        title={t("settings.screener_title")}
      >
        <SettingToggleRow
          checked={settings.enabled}
          description={t("settings.screener_hold_description")}
          label={t("settings.screener_hold")}
          on_change={(value) =>
            void update_screener_settings({ enabled: value })
          }
        />
        <SettingControlRow
          control={
            <Select
              disabled={off || addresses === null}
              value={settings.screen_all_addresses ? "all" : "some"}
              onValueChange={set_scope}
            >
              <SelectTrigger
                aria-label={t("settings.screener_scope")}
                className="w-full"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  {t("settings.screener_scope_all")}
                </SelectItem>
                <SelectItem value="some">
                  {t("settings.screener_scope_some")}
                </SelectItem>
              </SelectContent>
            </Select>
          }
          description={t("settings.screener_scope_description")}
          disabled={off}
          label={t("settings.screener_scope")}
        />
        {!settings.screen_all_addresses && (
          <div className="ms-4 border-s border-edge-secondary ps-3">
            {(addresses ?? []).map((entry) => (
              <SettingToggleRow
                key={entry.id}
                className="select-text"
                checked={
                  !entry.pinned && settings.address_ids.includes(entry.id)
                }
                description={
                  entry.pinned ? t("settings.screener_scope_pinned") : undefined
                }
                disabled={off || entry.pinned}
                label={entry.address}
                on_change={(value) => toggle_address(entry.id, value)}
                size="sm"
              />
            ))}
          </div>
        )}
        {scope_warning && (
          <p
            className="ms-4 px-1 py-2 text-[13px] leading-[18px] text-[var(--cat-amber-text,#b45309)]"
            role="alert"
          >
            {t("settings.screener_scope_none")}
          </p>
        )}
        <SettingControlRow
          control={
            <Select
              disabled={off}
              value={settings.undecided}
              onValueChange={(value) =>
                void update_screener_settings({
                  undecided: value as ScreenerUndecided,
                })
              }
            >
              <SelectTrigger
                aria-label={t("settings.screener_undecided")}
                className="w-full"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="keep">
                  {t("settings.screener_undecided_keep")}
                </SelectItem>
                <SelectItem value="delete_30">
                  {t("settings.screener_undecided_30")}
                </SelectItem>
                <SelectItem value="delete_90">
                  {t("settings.screener_undecided_90")}
                </SelectItem>
              </SelectContent>
            </Select>
          }
          description={t("settings.screener_undecided_description")}
          disabled={off}
          label={t("settings.screener_undecided")}
        />
        <SettingToggleRow
          checked={settings.notify}
          description={t("settings.screener_notify_description")}
          disabled={off}
          label={t("settings.screener_notify")}
          on_change={(value) =>
            void update_screener_settings({ notify: value })
          }
        />
      </IslandSection>

      <IslandSection
        description={t("settings.screener_bypass_description")}
        icon={<ShieldCheckIcon />}
        title={t("settings.screener_bypass_title")}
      >
        <SettingToggleRow
          checked={settings.bypass.contacts}
          description={t("settings.screener_bypass_contacts_description")}
          disabled={off}
          label={t("settings.screener_bypass_contacts")}
          on_change={(value) => set_bypass("contacts", value)}
        />
        <SettingToggleRow
          checked={settings.bypass.sent_to}
          disabled={off}
          label={t("settings.screener_bypass_sent_to")}
          on_change={(value) => set_bypass("sent_to", value)}
        />
        <SettingToggleRow
          checked={settings.bypass.replies}
          disabled={off}
          label={t("settings.screener_bypass_replies")}
          on_change={(value) => set_bypass("replies", value)}
        />
        <SettingToggleRow
          checked={settings.bypass.allowlist}
          disabled={off}
          label={t("settings.screener_bypass_allowlist")}
          on_change={(value) => set_bypass("allowlist", value)}
        />
      </IslandSection>

      <IslandSection
        description={t("settings.screener_decisions_description")}
        footer={t("settings.screener_footer")}
        icon={<ClockIcon />}
        padding="md"
        title={t("settings.screener_decisions_title")}
      >
        {decisions.state === "loading" ? (
          <SettingsSkeleton variant="list" />
        ) : decisions.state === "error" ? (
          <p className="py-3 text-[14px] text-txt-secondary">
            {t("settings.screener_decisions_failed")}
          </p>
        ) : decisions.items.length === 0 ? (
          <p className="py-3 text-[14px] text-txt-secondary">
            {t("settings.screener_decisions_empty")}
          </p>
        ) : (
          <>
            <div className="relative mb-2 max-w-xs">
              <MagnifyingGlassIcon className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-txt-muted" />
              <Input
                aria-label={t("settings.screener_decisions_search")}
                className="aster_input_tonal"
                placeholder={t("settings.screener_decisions_search")}
                size="md"
                style={{ paddingInlineStart: "38px" }}
                type="search"
                value={query}
                onChange={(event) => set_query(event.target.value)}
              />
            </div>
            {shown.length === 0 ? (
              <p className="py-3 text-[14px] text-txt-secondary">
                {t("settings.screener_decisions_no_match")}
              </p>
            ) : (
              <ul className="divide-y divide-[color-mix(in_srgb,var(--text-primary)_7%,transparent)]">
                {shown.map((item) => (
                  <li
                    key={item.id}
                    className="flex min-h-14 items-center gap-3 py-2"
                  >
                    <ProfileAvatar
                      plain
                      email={item.is_domain ? undefined : item.email}
                      name={item.email}
                      size="sm"
                    />
                    <div className="min-w-0 flex-1">
                      <p
                        className="truncate text-[15px] font-medium leading-5 text-txt-primary"
                        title={item.email}
                      >
                        {item.is_domain ? `@${item.email}` : item.email}
                      </p>
                      <p className="text-[13px] leading-[18px] text-txt-muted">
                        {format_day(item.decided_at)}
                      </p>
                    </div>
                    <div className="w-44 flex-shrink-0">
                      <Select
                        disabled={changing === item.id}
                        value={decision_status(item)}
                        onValueChange={(value) =>
                          void on_change_decision(item, value)
                        }
                      >
                        <SelectTrigger
                          aria-label={t("settings.screener_decision_label", {
                            email: item.email,
                          })}
                          className="w-full"
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="let_in">
                            {t("settings.screener_decision_let_in")}
                          </SelectItem>
                          <SelectItem value="block">
                            {t("settings.screener_decision_block")}
                          </SelectItem>
                          <SelectItem value="spam">
                            {t("settings.screener_decision_spam")}
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            {decisions.has_more && (
              <div className="pt-2">
                <Button
                  disabled={decisions.loading_more}
                  variant="outline"
                  onClick={() => void decisions.load_more()}
                >
                  {t("settings.screener_decisions_more")}
                </Button>
              </div>
            )}
          </>
        )}
      </IslandSection>
    </IslandSections>
  );
}

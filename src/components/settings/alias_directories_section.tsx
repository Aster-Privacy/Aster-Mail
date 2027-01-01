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
import { useCallback, useEffect, useRef, useState } from "react";
import { FolderIcon, TrashIcon } from "@heroicons/react/24/solid";
import { PlusIcon } from "@heroicons/react/16/solid";
import {
  Button,
  Input,
  Island,
  IslandEmpty,
  IslandRow,
  IslandSection,
  IslandSections,
  Switch,
} from "@aster/ui";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  list_alias_directories,
  create_alias_directory,
  check_directory_availability,
  update_alias_directory,
  delete_alias_directory,
  decrypt_alias_directory,
  DIRECTORY_DOMAINS,
  type DecryptedAliasDirectory,
} from "@/services/api/alias_directories";
import { get_alias_counts } from "@/services/api/aliases";
import { list_domains } from "@/services/api/domains";
import { SettingsSkeleton } from "@/components/settings/settings_skeleton";
import { RecentlyDeletedDirectoriesSection } from "@/components/settings/aliases/recently_deleted_directories_section";
import { show_toast } from "@/components/toast/simple_toast";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { ignore_error } from "@/lib/ignore_error";
import { LoadFailedNotice } from "@/components/settings/load_failed_notice";
import { use_cached_view, use_remember_view } from "@/lib/view_cache";
import { use_i18n } from "@/lib/i18n/context";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import {
  PREMIUM_ALIAS_DOMAINS,
  plan_allows_premium_alias_domains,
} from "@/components/settings/billing/billing_constants";
import { LockedFeature } from "@/components/settings/aliases/feature_lock";
import {
  AddressStatusLine,
  type AddressLineTone,
} from "@/components/settings/aliases/address_status_line";
import { InfoHint } from "@/components/settings/aliases/info_hint";
import {
  TurnstileWidget,
  type TurnstileWidgetRef,
  TURNSTILE_SITE_KEY,
} from "@/components/auth/turnstile_widget";
import { is_composing } from "@/utils/ime";
import { apply_input_transform } from "@/utils/input_transform";
import {
  default_signup_domain,
  limit_to_offered_domains,
} from "@/lib/mail_domains";

const INPUT_CLASS = "w-auto flex-1 min-w-[180px]";

export function AliasDirectoriesSection() {
  const { t } = use_i18n();
  const {
    is_feature_locked,
    is_loading: limits_loading,
    limits,
  } = use_plan_limits();
  const premium_domains_allowed = plan_allows_premium_alias_domains(
    limits?.plan_code,
  );
  const locked = is_feature_locked("max_alias_directories");
  const cached_directories =
    use_cached_view<DecryptedAliasDirectory[]>("alias_directories");
  const [directories, set_directories] = useState<DecryptedAliasDirectory[]>(
    () => cached_directories ?? [],
  );
  const [loading, set_loading] = useState(!cached_directories);
  const [load_error, set_load_error] = useState(false);
  const [directory_key, set_directory_key] = useState("");
  const [domain, set_domain] = useState<string>(DIRECTORY_DOMAINS[0]);
  const [offered_domains, set_offered_domains] = useState<string[]>();
  const [custom_domains, set_custom_domains] = useState<string[]>([]);
  const [busy, set_busy] = useState(false);
  const [checking_availability, set_checking_availability] = useState(false);
  const [is_available, set_is_available] = useState<boolean | null>(null);
  const availability_request_ref = useRef(0);
  const availability_timeout_ref = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  const [captcha_token, set_captcha_token] = useState<string | null>(null);
  const [trash_refresh, set_trash_refresh] = useState(0);
  const [confirm_delete_id, set_confirm_delete_id] = useState<string | null>(
    null,
  );

  const directory_pending_delete = directories.find(
    (d) => d.id === confirm_delete_id,
  );
  const turnstile_ref = useRef<TurnstileWidgetRef>(null);
  const turnstile_required = !!TURNSTILE_SITE_KEY;

  const loaded_once_ref = useRef(!!cached_directories);

  use_remember_view(
    "alias_directories",
    directories,
    loaded_once_ref.current && !loading && !load_error,
  );

  const load = useCallback(async () => {
    if (!loaded_once_ref.current) set_loading(true);
    set_load_error(false);
    try {
      const response = await list_alias_directories();

      if (response.data) {
        const decrypted = await Promise.all(
          (response.data.directories ?? []).map((d) =>
            decrypt_alias_directory(d, t("settings.alias_directory_key_label")),
          ),
        );

        set_directories(decrypted);
      } else {
        set_load_error(true);
      }
    } catch {
      set_load_error(true);
      set_directories([]);
    } finally {
      loaded_once_ref.current = true;
      set_loading(false);
    }
  }, [t]);

  useEffect(() => {
    if (limits_loading || locked) {
      set_loading(false);

      return;
    }
    load();
  }, [load, limits_loading, locked]);

  useEffect(() => {
    if (limits_loading || locked) return;
    (async () => {
      try {
        const response = await list_domains();

        if (response.data) {
          set_custom_domains(
            response.data.domains
              .filter((d) => d.status === "active" && !d.is_shared)
              .map((d) => d.domain_name),
          );
        }
      } catch {
        set_custom_domains([]);
      }
    })();
    (async () => {
      try {
        const response = await get_alias_counts();

        set_offered_domains(response.data?.offered_domains);
      } catch (caught) {
        ignore_error(
          "components/settings/alias_directories_section:offered_domains",
          caught,
        );
      }
    })();
  }, [limits_loading, locked]);

  useEffect(() => {
    if (availability_timeout_ref.current) {
      clearTimeout(availability_timeout_ref.current);
    }

    const key = directory_key.trim();

    if (!key) {
      set_is_available(null);
      set_checking_availability(false);

      return;
    }

    set_checking_availability(true);
    const request_id = ++availability_request_ref.current;

    availability_timeout_ref.current = setTimeout(async () => {
      try {
        const response = await check_directory_availability(key, domain);

        if (request_id !== availability_request_ref.current) return;

        if (response.data) {
          set_is_available(response.data.available);
        } else {
          set_is_available(null);
        }
      } catch {
        if (request_id !== availability_request_ref.current) return;
        set_is_available(null);
      } finally {
        if (request_id === availability_request_ref.current) {
          set_checking_availability(false);
        }
      }
    }, 500);

    return () => {
      if (availability_timeout_ref.current) {
        clearTimeout(availability_timeout_ref.current);
      }
    };
  }, [directory_key, domain]);

  const handle_create = async () => {
    if (locked || busy || !directory_key.trim() || is_available === false) {
      return;
    }
    if (turnstile_required && !captcha_token) return;
    set_busy(true);
    try {
      const response = await create_alias_directory(
        directory_key,
        domain,
        true,
        undefined,
        captcha_token ?? undefined,
      );

      set_captcha_token(null);
      turnstile_ref.current?.reset();

      if (response.error) {
        show_toast(
          response.error || t("settings.alias_directory_create_failed"),
          "error",
        );
      } else {
        set_directory_key("");
        set_is_available(null);
        show_toast(t("settings.alias_directory_created"), "success");
        await load();
      }
    } catch (caught) {
      set_captcha_token(null);
      turnstile_ref.current?.reset();
      ignore_error(
        "components/settings/alias_directories_section:handle_create",
        caught,
      );
      show_toast(t("settings.alias_directory_create_failed"), "error");
    } finally {
      set_busy(false);
    }
  };

  const handle_toggle = async (directory: DecryptedAliasDirectory) => {
    const next = !directory.auto_create_enabled;

    set_directories((prev) =>
      prev.map((d) =>
        d.id === directory.id ? { ...d, auto_create_enabled: next } : d,
      ),
    );
    const response = await update_alias_directory(directory.id, {
      auto_create_enabled: next,
    });

    if (response.error) {
      set_directories((prev) =>
        prev.map((d) =>
          d.id === directory.id
            ? { ...d, auto_create_enabled: directory.auto_create_enabled }
            : d,
        ),
      );
      show_toast(response.error, "error");
    } else {
      show_toast(t("settings.alias_directory_updated"), "success");
    }
  };

  const handle_delete = async (directory_id: string) => {
    const response = await delete_alias_directory(directory_id);

    if (response.error) {
      show_toast(response.error, "error");
    } else {
      show_toast(t("settings.alias_directory_removed"), "success");
      set_directories((prev) => prev.filter((d) => d.id !== directory_id));
      set_trash_refresh((v) => v + 1);
    }
  };

  const has_key = !!directory_key.trim();
  const key_status: { tone: AddressLineTone; text?: string } = !has_key
    ? { tone: "muted" }
    : checking_availability
      ? { tone: "checking", text: t("settings.address_change_checking") }
      : is_available === null
        ? { tone: "muted" }
        : is_available
          ? {
              tone: "available",
              text: t("settings.alias_directory_available"),
            }
          : {
              tone: "refused",
              text: t("settings.alias_directory_not_available"),
            };

  if (limits_loading || loading) {
    return <SettingsSkeleton variant="list" />;
  }

  return (
    <IslandSections>
      <IslandSection
        bare
        description={t("settings.alias_directories_description", {
          domain: default_signup_domain(),
        })}
        icon={<FolderIcon />}
        title={t("settings.alias_directories_title")}
        title_info={
          <InfoHint
            tip={t("settings.alias_directories_info", {
              domain: default_signup_domain(),
            })}
            title={t("settings.alias_directories_title")}
          />
        }
      >
        <LockedFeature
          feature="max_alias_directories"
          locked={locked}
          message={t("settings.alias_feature_locked_directories")}
        >
          <div className="space-y-2">
            <Island padding="md">
              <label
                className="mb-2 block text-sm font-medium text-txt-primary"
                htmlFor="alias-directory-name"
              >
                {t("settings.alias_directory_name_label")}
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <Input
                  aria-describedby="alias-directory-status"
                  autoCapitalize="none"
                  autoComplete="off"
                  autoCorrect="off"
                  className={INPUT_CLASS}
                  id="alias-directory-name"
                  placeholder={t("settings.alias_directory_key_placeholder")}
                  size="md"
                  spellCheck={false}
                  status={key_status.tone === "refused" ? "error" : "default"}
                  value={directory_key}
                  onChange={(e) =>
                    set_directory_key(
                      apply_input_transform(e.target, (v) =>
                        v.toLowerCase().replace(/[^a-z0-9-]/g, ""),
                      ),
                    )
                  }
                  onKeyDown={(e) =>
                    e["key"] === "Enter" && !is_composing(e) && handle_create()
                  }
                />
                <Select value={domain} onValueChange={set_domain}>
                  <SelectTrigger
                    aria-label={t("settings.address_change_domain_label")}
                    className="h-9 w-44 shrink-0"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[
                      ...new Set([
                        ...limit_to_offered_domains(
                          DIRECTORY_DOMAINS,
                          offered_domains,
                        ),
                        ...(premium_domains_allowed
                          ? PREMIUM_ALIAS_DOMAINS
                          : []),
                        ...custom_domains,
                      ]),
                    ].map((d) => (
                      <SelectItem key={d} value={d}>
                        @{d}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  disabled={
                    busy ||
                    !directory_key.trim() ||
                    is_available === false ||
                    (turnstile_required && !captcha_token)
                  }
                  size="lg"
                  variant="depth"
                  onClick={handle_create}
                >
                  <PlusIcon className="w-4 h-4" />
                  {t("settings.alias_directory_create")}
                </Button>
              </div>
              <AddressStatusLine
                id="alias-directory-status"
                tone={key_status.tone}
              >
                {key_status.text}
              </AddressStatusLine>
              {has_key && (
                <p className="mt-1 px-1 text-[13px] leading-5 text-txt-muted [overflow-wrap:anywhere]">
                  <span className="font-medium text-txt-secondary">
                    anything.{directory_key}@{domain}
                  </span>{" "}
                  {t("settings.alias_directory_separator_hint")}
                </p>
              )}
              {turnstile_required && directory_key.trim() && (
                <div className="mt-3">
                  <TurnstileWidget
                    ref={turnstile_ref}
                    on_expire={() => set_captcha_token(null)}
                    on_verify={set_captcha_token}
                  />
                </div>
              )}
            </Island>

            {load_error ? (
              <LoadFailedNotice on_retry={() => load()} />
            ) : directories.length === 0 ? (
              <IslandEmpty
                icon={<FolderIcon className="w-6 h-6" />}
                title={t("settings.alias_directories_empty")}
              />
            ) : (
              <Island divided>
                {directories.map((directory) => (
                  <IslandRow
                    key={directory.id}
                    description={t("settings.alias_directory_pattern_hint", {
                      key: directory.label,
                      domain: directory.domain,
                    })}
                    icon={<FolderIcon />}
                    label={
                      <span className="block truncate">
                        anything.{directory.label}@{directory.domain}
                      </span>
                    }
                    layout="stacked"
                    trailing={
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className="flex items-center gap-1.5 text-xs text-txt-muted">
                          {t("settings.alias_directory_auto_create")}
                          <Switch
                            aria-label={t(
                              "settings.alias_directory_auto_create",
                            )}
                            checked={directory.auto_create_enabled}
                            size="lg"
                            onCheckedChange={() => handle_toggle(directory)}
                          />
                        </span>
                        <Button
                          aria-label={t("common.delete")}
                          className="trash_btn text-txt-secondary hover:text-txt-primary hover:bg-[var(--aster-hover)]"
                          size="icon"
                          variant="ghost"
                          onClick={() => set_confirm_delete_id(directory.id)}
                        >
                          <TrashIcon className="w-4 h-4" />
                        </Button>
                      </div>
                    }
                  />
                ))}
              </Island>
            )}

            <RecentlyDeletedDirectoriesSection
              on_restored={load}
              refresh_signal={trash_refresh}
            />

            <ConfirmationModal
              confirm_text={t("common.delete")}
              is_open={confirm_delete_id !== null}
              message={
                directory_pending_delete
                  ? t("settings.alias_directory_delete_message", {
                      address: `anything.${directory_pending_delete.label}@${directory_pending_delete.domain}`,
                    })
                  : t("common.action_cannot_be_undone")
              }
              on_cancel={() => set_confirm_delete_id(null)}
              on_confirm={() => {
                const target = confirm_delete_id;

                set_confirm_delete_id(null);

                if (target) void handle_delete(target);
              }}
              title={t("settings.alias_directory_delete_title")}
              variant="danger"
            />
          </div>
        </LockedFeature>
      </IslandSection>
    </IslandSections>
  );
}

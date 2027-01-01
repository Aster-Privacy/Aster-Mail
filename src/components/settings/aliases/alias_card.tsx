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

import type { DecryptedEmailAlias } from "@/services/api/aliases";
import type { DecryptedDomainAddress } from "@/services/api/domains";
import type { TranslationKey } from "@/lib/i18n/types";

import { useEffect, useRef, useState } from "react";
import {
  TrashIcon,
  GlobeAltIcon,
  BoltIcon,
  Cog6ToothIcon,
  EyeIcon,
  EyeSlashIcon,
  CameraIcon,
  LockClosedIcon,
  ClockIcon,
} from "@heroicons/react/24/solid";
import { XMarkIcon } from "@heroicons/react/20/solid";
import { Badge, Button, Checkbox, Island, Switch } from "@aster/ui";

import { get_grace_days_remaining } from "./grace_period";
import { format_created_at, format_relative_time } from "./alias_stats_format";

import { copy_text_or_throw } from "@/utils/copy_text";
import { compress_square_avatar } from "@/utils/square_avatar_image";
import { AliasRemovedMark } from "@/components/common/alias_removed_mark";
import { Spinner } from "@/components/ui/spinner";
import { use_i18n } from "@/lib/i18n/context";
import { show_toast } from "@/components/toast/simple_toast";
import { update_alias } from "@/services/api/aliases";
import { update_domain_address } from "@/services/api/domains";
import {
  get_preferred_sender_id,
  set_preferred_sender_id,
  subscribe_preferred_sender,
} from "@/lib/preferred_sender";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import { prompt_upgrade } from "@/components/settings/aliases/feature_lock";
import { PinIcon } from "@/components/common/icons";
import { AliasDisplayNameEditor } from "@/components/settings/aliases/alias_display_name_editor";
import { AliasMetaEditor } from "@/components/settings/aliases/alias_meta_editor";
import { AliasNoteEditor } from "@/components/settings/aliases/alias_note_editor";
import { AliasPictureDialog } from "@/components/settings/aliases/alias_picture_dialog";
import { AliasAtIcon, AliasGlyphAvatar } from "@/components/icons/alias_icons";

export function AliasAvatar({
  address,
  profile_picture,
  icon,
  size = 40,
  is_locked,
  is_read_only = false,
  uploading,
  on_file_select,
  on_remove,
}: {
  address: string;
  profile_picture?: string;
  icon: React.ReactNode;
  size?: number;
  is_locked: boolean;
  is_read_only?: boolean;
  uploading: boolean;
  on_file_select: (file: File) => void | Promise<void>;
  on_remove: () => void;
}) {
  const { t } = use_i18n();
  const file_ref = useRef<HTMLInputElement>(null);
  const [image_failed, set_image_failed] = useState(false);
  const [picker_mounted, set_picker_mounted] = useState(false);
  const [picker_open, set_picker_open] = useState(false);

  useEffect(() => {
    set_image_failed(false);
  }, [profile_picture]);

  const has_picture =
    typeof profile_picture === "string" &&
    profile_picture.trim().length > 0 &&
    !image_failed;

  const handle_file_change = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) on_file_select(file);
    if (file_ref.current) file_ref.current.value = "";
  };

  return (
    <div className="relative group/avatar flex-shrink-0">
      {has_picture ? (
        <div
          className="rounded-full overflow-hidden flex-shrink-0"
          style={{ width: size, height: size }}
        >
          <img
            draggable={false}
            alt=""
            className="w-full h-full object-cover"
            src={profile_picture}
            onError={() => set_image_failed(true)}
          />
        </div>
      ) : (
        <AliasGlyphAvatar size={size}>{icon}</AliasGlyphAvatar>
      )}
      {!is_read_only && (
        <>
          {uploading && (
            <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/55 text-white">
              <Spinner size="xs" />
            </div>
          )}
          <button
            aria-label={
              is_locked
                ? t("common.alias_avatars_locked" as TranslationKey)
                : t("common.change_alias_avatar" as TranslationKey)
            }
            className="absolute inset-0 flex items-center justify-center rounded-full border-0 bg-black/55 text-white opacity-0 transition-opacity duration-200 group-hover/avatar:opacity-100 focus-visible:opacity-100 disabled:invisible disabled:cursor-not-allowed"
            disabled={uploading}
            title={
              is_locked
                ? t("common.alias_avatars_locked" as TranslationKey)
                : t("common.change_alias_avatar" as TranslationKey)
            }
            type="button"
            onClick={() => {
              if (is_locked) {
                prompt_upgrade(
                  t("settings.feature_requires_upgrade"),
                  undefined,
                  "has_alias_avatars",
                );

                return;
              }
              set_picker_mounted(true);
              set_picker_open(true);
            }}
          >
            {is_locked ? (
              <LockClosedIcon className="h-4 w-4" />
            ) : (
              <CameraIcon className="h-4 w-4" />
            )}
          </button>
          {!is_locked && has_picture && (
            <button
              aria-label={t("common.remove_alias_avatar" as TranslationKey)}
              className="absolute -top-1 -end-1 flex h-5 w-5 items-center justify-center rounded-full border-0 bg-black/70 text-white opacity-0 transition hover:bg-black/85 group-hover/avatar:opacity-100 focus-visible:opacity-100 disabled:cursor-not-allowed disabled:opacity-50 [@media(hover:none)]:opacity-100"
              disabled={uploading}
              title={t("common.remove_alias_avatar" as TranslationKey)}
              type="button"
              onClick={on_remove}
            >
              <XMarkIcon className="h-3 w-3" />
            </button>
          )}
          <input
            ref={file_ref}
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            type="file"
            onChange={handle_file_change}
          />
          {picker_mounted && (
            <AliasPictureDialog
              address={address}
              has_saved_picture={!!profile_picture}
              is_open={picker_open}
              on_choose_file={async (file) => {
                await on_file_select(file);
              }}
              on_close={() => set_picker_open(false)}
              on_remove={on_remove}
              on_upload={() => file_ref.current?.click()}
              picture={has_picture ? profile_picture : null}
              uploading={uploading}
            />
          )}
        </>
      )}
    </div>
  );
}

function SidebarVisibilityButton({
  hidden,
  on_toggle,
}: {
  hidden: boolean;
  on_toggle: (hidden: boolean) => void;
}) {
  const { t } = use_i18n();
  const label = hidden
    ? t("common.show_in_sidebar")
    : t("common.hide_from_sidebar");

  return (
    <Button
      aria-label={label}
      aria-pressed={hidden}
      className={
        hidden
          ? "h-8 w-8 text-txt-secondary"
          : "hidden group-hover:inline-flex h-8 w-8"
      }
      data-testid="alias-sidebar-visibility"
      size="icon"
      title={label}
      variant="ghost"
      onClick={() => on_toggle(!hidden)}
    >
      {hidden ? (
        <EyeSlashIcon className="w-[18px] h-[18px]" />
      ) : (
        <EyeIcon className="w-[18px] h-[18px]" />
      )}
    </Button>
  );
}

function SidebarHiddenBadge() {
  const { t } = use_i18n();

  return (
    <Badge className="flex-shrink-0" color="gray">
      {t("common.hidden_from_sidebar")}
    </Badge>
  );
}

interface AliasItemProps {
  alias: DecryptedEmailAlias;
  on_toggle: (id: string, enabled: boolean) => void;
  on_delete: (id: string) => void;
  on_pin_toggle?: (alias_id: string) => void;
  on_sidebar_hidden_toggle?: (hidden: boolean) => void;
  on_open_editor: () => void;
  on_avatar_changed?: () => void;
  toggling: boolean;
  deleting: boolean;
  is_avatar_locked: boolean;
  bulk_mode?: boolean;
  is_selected?: boolean;
  on_select?: (alias_id: string, selected: boolean) => void;
}

export function AliasItem({
  alias,
  on_toggle,
  on_delete,
  on_pin_toggle,
  on_sidebar_hidden_toggle,
  on_open_editor,
  on_avatar_changed,
  toggling,
  deleting,
  is_avatar_locked,
  bulk_mode,
  is_selected,
  on_select,
}: AliasItemProps) {
  const { t, language } = use_i18n();
  const { is_feature_locked } = use_plan_limits();
  const [uploading, set_uploading] = useState(false);
  const [local_picture, set_local_picture] = useState<string | undefined>(
    undefined,
  );

  const last_received_relative = alias.last_received_at
    ? format_relative_time(t, alias.last_received_at)
    : "";
  const last_received_label = last_received_relative
    ? t("settings.alias_last_received", { time: last_received_relative })
    : t("settings.alias_never_received");

  const is_removed = alias.removed_for_safety === true;
  const in_grace_period = !is_removed && !!alias.downgrade_grace_expires_at;
  const grace_days = in_grace_period
    ? get_grace_days_remaining(alias.downgrade_grace_expires_at!)
    : 0;

  useEffect(() => {
    set_local_picture(undefined);
  }, [alias.profile_picture]);

  const displayed_picture =
    local_picture !== undefined
      ? local_picture || undefined
      : alias.profile_picture;

  const handle_file_select = async (file: File) => {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      show_toast(t("common.valid_image_error"), "error");

      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      show_toast(t("common.image_size_error"), "error");

      return;
    }

    set_uploading(true);
    try {
      const compressed = await compress_square_avatar(file);

      set_local_picture(compressed);
      const response = await update_alias(alias.id, {
        profile_picture: compressed,
      });

      if (response.error) {
        set_local_picture(undefined);
        show_toast(
          t("common.failed_update_alias_avatar" as TranslationKey),
          "error",
        );
      } else {
        show_toast(
          t("common.alias_avatar_updated" as TranslationKey),
          "success",
        );
        on_avatar_changed?.();
      }
    } catch {
      set_local_picture(undefined);
      show_toast(
        t("common.failed_update_alias_avatar" as TranslationKey),
        "error",
      );
    } finally {
      set_uploading(false);
    }
  };

  const handle_remove = async () => {
    set_uploading(true);
    try {
      set_local_picture("");
      const response = await update_alias(alias.id, {
        profile_picture: null,
      });

      if (response.error) {
        set_local_picture(undefined);
        show_toast(
          t("common.failed_update_alias_avatar" as TranslationKey),
          "error",
        );
      } else {
        show_toast(
          t("common.alias_avatar_removed" as TranslationKey),
          "success",
        );
        on_avatar_changed?.();
      }
    } catch {
      set_local_picture(undefined);
      show_toast(
        t("common.failed_update_alias_avatar" as TranslationKey),
        "error",
      );
    } finally {
      set_uploading(false);
    }
  };

  const copy_address = async () => {
    try {
      await copy_text_or_throw(alias.full_address);
      show_toast(t("settings.alias_copied"), "success");
    } catch {
      show_toast(t("common.failed_to_copy"), "error");
    }
  };

  return (
    <Island className="group">
      <div className="flex flex-wrap items-center gap-3 p-4">
        {bulk_mode && !is_removed && (
          <Checkbox
            checked={!!is_selected}
            className="shrink-0"
            onCheckedChange={(v) => on_select?.(alias.id, !!v)}
          />
        )}
        <div
          className="flex flex-1 basis-56 min-w-0 items-center gap-3"
          style={{
            opacity:
              is_removed || (alias.is_enabled && !in_grace_period) ? 1 : 0.5,
          }}
        >
          <AliasAvatar
            address={alias.full_address}
            icon={
              alias.is_random ? (
                <BoltIcon className="w-5 h-5" />
              ) : (
                <AliasAtIcon className="w-5 h-5" />
              )
            }
            is_locked={is_avatar_locked}
            is_read_only={is_removed}
            on_file_select={handle_file_select}
            on_remove={handle_remove}
            profile_picture={displayed_picture}
            uploading={uploading}
          />
          <div className="flex-1 min-w-0">
            <div
              className={
                is_removed
                  ? "flex flex-wrap items-center gap-x-2 gap-y-1"
                  : "flex items-center gap-2"
              }
            >
              <button
                className="min-w-0 truncate text-start text-sm font-medium text-txt-primary transition-colors hover:text-txt-secondary"
                title={t("common.copy_address")}
                type="button"
                onClick={copy_address}
              >
                {alias.full_address}
              </button>
              {is_removed && <AliasRemovedMark />}
              {alias.is_random && (
                <Badge className="flex-shrink-0" color="gray">
                  {t("common.random")}
                </Badge>
              )}
              {alias.is_retained_primary && (
                <Badge className="flex-shrink-0" color="gray">
                  {t("settings.alias_original_label")}
                </Badge>
              )}
              {alias.sidebar_hidden && <SidebarHiddenBadge />}
              {in_grace_period && (
                <span
                  className="inline-flex items-center gap-1 text-[12px] font-semibold"
                  style={{ color: "var(--color-warning)" }}
                >
                  <ClockIcon className="h-[15px] w-[15px]" />
                  {t("settings.alias_grace_days" as TranslationKey, {
                    days: grace_days,
                  })}
                </span>
              )}
            </div>
            {is_removed ? (
              <p className="mt-0.5 text-xs text-txt-muted">
                {t("errors.alias_removed_for_safety_body")}
              </p>
            ) : (
              <AliasMetaEditor
                alias_address={alias.full_address}
                display_name={alias.display_name}
                note={alias.note}
                on_open={on_open_editor}
                websites={alias.websites}
              />
            )}
            {alias.is_retained_primary && (
              <p className="mt-0.5 text-xs text-txt-muted">
                {t("settings.alias_original_hint")}
              </p>
            )}
            <p
              className="mt-0.5 truncate text-xs text-txt-muted"
              data-testid="alias_last_received"
              title={
                alias.last_received_at
                  ? format_created_at(alias.last_received_at, language)
                  : undefined
              }
            >
              {last_received_label}
            </p>
            {in_grace_period && (
              <p className="text-xs mt-0.5 text-amber-700 dark:text-[var(--color-warning)]">
                {t("settings.alias_grace_upgrade_hint" as TranslationKey)}
              </p>
            )}
          </div>
        </div>

        {!is_removed && (
          <div className="ms-auto flex items-center gap-2 flex-shrink-0">
            <Button
              className="h-8 w-8"
              size="icon"
              title={t("settings.alias_advanced_show" as TranslationKey)}
              variant="ghost"
              onClick={on_open_editor}
            >
              <Cog6ToothIcon className="w-[18px] h-[18px]" />
            </Button>

            {on_sidebar_hidden_toggle && (
              <SidebarVisibilityButton
                hidden={!!alias.sidebar_hidden}
                on_toggle={on_sidebar_hidden_toggle}
              />
            )}

            {on_pin_toggle && (
              <Button
                className={
                  alias.is_pinned
                    ? "h-8 w-8 text-brand hover:text-brand hover:bg-brand/10"
                    : "hidden group-hover:inline-flex h-8 w-8"
                }
                size="icon"
                title={
                  alias.is_pinned
                    ? t("settings.alias_unpin")
                    : t("settings.alias_pin")
                }
                variant="ghost"
                onClick={() => {
                  if (is_feature_locked("has_advanced_aliases")) {
                    prompt_upgrade(
                      t("settings.feature_requires_upgrade"),
                      undefined,
                      "has_advanced_aliases",
                    );

                    return;
                  }
                  on_pin_toggle(alias.id);
                }}
              >
                <PinIcon
                  className={
                    alias.is_pinned
                      ? "w-[18px] h-[18px] -rotate-[38deg] transition-transform duration-200"
                      : "w-[18px] h-[18px] transition-transform duration-200"
                  }
                  filled={!!alias.is_pinned}
                />
              </Button>
            )}

            <Switch
              aria-label={t("common.toggle_alias")}
              checked={alias.is_enabled}
              disabled={
                toggling || in_grace_period || !!alias.is_retained_primary
              }
              size="lg"
              onCheckedChange={(checked) => on_toggle(alias.id, checked)}
            />

            {!alias.is_retained_primary && (
              <Button
                aria-label={t("common.delete")}
                className="trash_btn h-8 w-8 hover:text-txt-primary hover:bg-[var(--aster-hover)]"
                disabled={deleting}
                size="icon"
                variant="ghost"
                onClick={() => on_delete(alias.id)}
              >
                {deleting ? (
                  <Spinner size="xs" />
                ) : (
                  <TrashIcon className="w-[18px] h-[18px]" />
                )}
              </Button>
            )}
          </div>
        )}
      </div>
    </Island>
  );
}

interface DomainAddressItemProps {
  address: DecryptedDomainAddress & { domain_name: string };
  on_delete: (id: string, domain_id: string) => void;
  on_toggle?: (id: string, domain_id: string, enabled: boolean) => void;
  on_avatar_changed?: () => void;
  on_display_name_saved?: (address_id: string, name: string) => void;
  on_note_saved?: (address_id: string, note: string) => void;
  on_sidebar_hidden_toggle?: (hidden: boolean) => void;
  on_open_editor: () => void;
  deleting: boolean;
  is_avatar_locked: boolean;
}

export function DomainAddressItem({
  address,
  on_delete,
  on_toggle,
  on_avatar_changed,
  on_display_name_saved,
  on_note_saved,
  on_sidebar_hidden_toggle,
  on_open_editor,
  deleting,
  is_avatar_locked,
}: DomainAddressItemProps) {
  const { t } = use_i18n();
  const [uploading, set_uploading] = useState(false);
  const [toggling, set_toggling] = useState(false);
  const [is_enabled, set_is_enabled] = useState(address.is_enabled);

  useEffect(() => {
    set_is_enabled(address.is_enabled);
  }, [address.is_enabled]);
  const [local_picture, set_local_picture] = useState<string | undefined>(
    undefined,
  );
  const sender_option_id = `domain-${address.id}`;
  const [preferred_id, set_preferred_id] = useState<string | null>(() =>
    get_preferred_sender_id(),
  );
  const is_primary = preferred_id === sender_option_id;

  useEffect(() => {
    return subscribe_preferred_sender((id) => set_preferred_id(id));
  }, []);

  useEffect(() => {
    set_local_picture(undefined);
  }, [address.profile_picture]);

  const toggle_primary = () => {
    const next = is_primary ? null : sender_option_id;

    set_preferred_id(next);
    set_preferred_sender_id(next);
    show_toast(
      is_primary
        ? t("settings.primary_address_reset")
        : t("settings.primary_address_set"),
      "success",
    );
  };
  const full_address = `${address.local_part}@${address.domain_name}`;

  const displayed_picture =
    local_picture !== undefined
      ? local_picture || undefined
      : address.profile_picture;

  const handle_file_select = async (file: File) => {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      show_toast(t("common.valid_image_error"), "error");

      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      show_toast(t("common.image_size_error"), "error");

      return;
    }

    set_uploading(true);
    try {
      const compressed = await compress_square_avatar(file);

      set_local_picture(compressed);
      const response = await update_domain_address(
        address.domain_id,
        address.id,
        { profile_picture: compressed },
      );

      if (response.error) {
        set_local_picture(undefined);
        show_toast(
          t("common.failed_update_alias_avatar" as TranslationKey),
          "error",
        );
      } else {
        show_toast(
          t("common.alias_avatar_updated" as TranslationKey),
          "success",
        );
        on_avatar_changed?.();
      }
    } catch {
      set_local_picture(undefined);
      show_toast(
        t("common.failed_update_alias_avatar" as TranslationKey),
        "error",
      );
    } finally {
      set_uploading(false);
    }
  };

  const handle_remove = async () => {
    set_uploading(true);
    try {
      set_local_picture("");
      const response = await update_domain_address(
        address.domain_id,
        address.id,
        { profile_picture: null },
      );

      if (response.error) {
        set_local_picture(undefined);
        show_toast(
          t("common.failed_update_alias_avatar" as TranslationKey),
          "error",
        );
      } else {
        show_toast(
          t("common.alias_avatar_removed" as TranslationKey),
          "success",
        );
        on_avatar_changed?.();
      }
    } catch {
      set_local_picture(undefined);
      show_toast(
        t("common.failed_update_alias_avatar" as TranslationKey),
        "error",
      );
    } finally {
      set_uploading(false);
    }
  };

  const copy_address = async () => {
    try {
      await copy_text_or_throw(full_address);
      show_toast(t("settings.address_copied"), "success");
    } catch {
      show_toast(t("common.failed_to_copy"), "error");
    }
  };

  return (
    <Island className="group">
      <div className="flex flex-wrap items-center gap-3 p-4">
        <AliasAvatar
          address={full_address}
          icon={<GlobeAltIcon className="w-5 h-5" />}
          is_locked={is_avatar_locked}
          on_file_select={handle_file_select}
          on_remove={handle_remove}
          profile_picture={displayed_picture}
          uploading={uploading}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <button
              className="min-w-0 truncate text-start text-sm font-medium text-txt-primary transition-colors hover:text-txt-secondary"
              title={t("common.copy_address")}
              type="button"
              onClick={copy_address}
            >
              {full_address}
            </button>
            <Badge className="flex-shrink-0" color="gray">
              {t("common.custom")}
            </Badge>
            {address.sidebar_hidden && <SidebarHiddenBadge />}
            {is_primary && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-edge-secondary px-2 py-0.5 text-[12px] font-medium text-txt-secondary">
                {t("settings.primary_badge")}
              </span>
            )}
          </div>
          <AliasDisplayNameEditor
            alias_address={full_address}
            display_name={address.display_name}
            is_locked={is_avatar_locked}
            on_save={(name) =>
              update_domain_address(address.domain_id, address.id, {
                display_name: name,
              })
            }
            on_saved={(name) => on_display_name_saved?.(address.id, name)}
          />
          <AliasNoteEditor
            alias_address={full_address}
            note={address.note}
            on_save={(note) =>
              update_domain_address(address.domain_id, address.id, { note })
            }
            on_saved={(note) => on_note_saved?.(address.id, note)}
          />
        </div>

        <div className="ms-auto flex items-center gap-2 flex-shrink-0">
          <Button
            className="h-8 w-8"
            size="icon"
            title={t("settings.alias_advanced_show" as TranslationKey)}
            variant="ghost"
            onClick={on_open_editor}
          >
            <Cog6ToothIcon className="w-[18px] h-[18px]" />
          </Button>

          {on_sidebar_hidden_toggle && (
            <SidebarVisibilityButton
              hidden={!!address.sidebar_hidden}
              on_toggle={on_sidebar_hidden_toggle}
            />
          )}

          <Button
            className={
              is_primary
                ? "h-8 w-8 text-emerald-500 hover:text-emerald-500 hover:bg-emerald-500/10"
                : "h-8 w-8"
            }
            size="icon"
            title={
              is_primary
                ? t("settings.primary_address_reset")
                : t("settings.set_as_primary")
            }
            variant="ghost"
            onClick={toggle_primary}
          >
            <PinIcon
              className={`w-[18px] h-[18px] transition-transform duration-200 ${is_primary ? "-rotate-[38deg]" : ""}`}
              filled={is_primary}
            />
          </Button>

          <Switch
            aria-label={t("common.toggle_alias")}
            checked={is_enabled}
            disabled={toggling}
            size="lg"
            onCheckedChange={async (checked) => {
              set_is_enabled(checked);
              set_toggling(true);
              try {
                const resp = await update_domain_address(
                  address.domain_id,
                  address.id,
                  { is_enabled: checked },
                );

                if (resp.error) {
                  set_is_enabled(!checked);
                  show_toast(
                    resp.error ||
                      t("settings.alias_toggle_failed" as TranslationKey),
                    "error",
                  );
                } else {
                  on_toggle?.(address.id, address.domain_id, checked);
                  show_toast(
                    checked
                      ? t("settings.alias_enabled_toast" as TranslationKey)
                      : t("settings.alias_disabled_toast" as TranslationKey),
                    "success",
                  );
                }
              } catch {
                set_is_enabled(!checked);
                show_toast(
                  t("settings.alias_toggle_failed" as TranslationKey),
                  "error",
                );
              } finally {
                set_toggling(false);
              }
            }}
          />

          <Button
            aria-label={t("common.delete")}
            className="trash_btn h-8 w-8 hover:text-txt-primary hover:bg-[var(--aster-hover)]"
            disabled={deleting}
            size="icon"
            variant="ghost"
            onClick={() => on_delete(address.id, address.domain_id)}
          >
            {deleting ? (
              <Spinner size="xs" />
            ) : (
              <TrashIcon className="w-[18px] h-[18px]" />
            )}
          </Button>
        </div>
      </div>
    </Island>
  );
}

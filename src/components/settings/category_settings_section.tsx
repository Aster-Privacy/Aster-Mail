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
import type { CustomCategoryRule } from "@/data/category_catalog";

import { useState } from "react";
import {
  Button,
  Island,
  IslandRow,
  IslandSection,
  IslandSections,
  UpgradeBtn,
} from "@aster/ui";
import { PlusIcon } from "@heroicons/react/16/solid";
import {
  PencilIcon,
  TrashIcon,
  LockClosedIcon,
  BellIcon,
  BellSlashIcon,
  Squares2X2Icon,
} from "@heroicons/react/24/solid";

import { CustomCategoryModal } from "./custom_category_modal";

import { FeatureLockOverlay } from "@/components/settings/aliases/feature_lock";
import { InfoPopover } from "@/components/ui/info_popover";
import { ConfirmModal } from "@/components/email/inbox/inbox_confirmation_dialog";
import { use_preferences } from "@/contexts/preferences_context";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import { SettingsSkeleton } from "@/components/settings/settings_skeleton";
import { use_delayed_flag } from "@/hooks/use_delayed_flag";
import { show_plan_limit_upgrade } from "@/stores/upgrade_store";
import { Squares2X2Icon as Squares2X2OutlineIcon } from "@heroicons/react/20/solid";
import { HeadingUsage } from "@/components/settings/heading_usage";
import {
  BUILTIN_CATEGORIES,
  allowed_custom_categories,
} from "@/data/category_catalog";
import { category_icon } from "@/data/category_icons";
import { use_i18n } from "@/lib/i18n/context";
import { sanitize_learned_senders } from "@/services/learned_category_senders";

function MuteToggle({
  id,
  label,
  is_enabled,
  is_muted,
  on_toggle,
}: {
  id: string;
  label: string;
  is_enabled: boolean;
  is_muted: boolean;
  on_toggle: (id: string) => void;
}) {
  const { t } = use_i18n();
  const title = `${label} - ${is_muted ? t("common.unmute_notifications") : t("common.mute_notifications")}`;

  return (
    <button
      aria-label={title}
      aria-pressed={is_muted}
      className={`inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full hover:bg-[var(--aster-hover)] disabled:pointer-events-none disabled:opacity-40 ${is_muted ? "text-txt-primary" : "text-txt-muted hover:text-txt-primary"}`}
      disabled={!is_enabled}
      title={title}
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        on_toggle(id);
      }}
    >
      {is_muted ? (
        <BellSlashIcon className="w-4 h-4" />
      ) : (
        <BellIcon className="w-4 h-4" />
      )}
    </button>
  );
}

export function CategorySettingsSection({
  usage_active = true,
}: {
  usage_active?: boolean;
}) {
  const { preferences, update_preference, update_preferences } =
    use_preferences();
  const { t } = use_i18n();
  const {
    limits,
    is_loading: plan_loading,
    load_failed: plan_load_failed,
  } = use_plan_limits();
  const [modal_open, set_modal_open] = useState(false);
  const [editing_rule, set_editing_rule] = useState<CustomCategoryRule | null>(
    null,
  );
  const [deleting_rule, set_deleting_rule] =
    useState<CustomCategoryRule | null>(null);
  const [forget_open, set_forget_open] = useState(false);

  const enabled_ids = new Set(preferences.enabled_categories ?? []);
  const muted_ids = new Set(preferences.muted_notification_categories ?? []);
  const custom_categories = preferences.custom_categories ?? [];
  const learned_count = sanitize_learned_senders(
    preferences.learned_category_senders,
  ).length;
  const learning_enabled = preferences.learn_from_category_moves !== false;

  const category_limit = limits
    ? (limits.limits["max_custom_categories"]?.limit ?? -1)
    : plan_load_failed
      ? -1
      : 0;
  const is_unlimited = category_limit < 0;
  const at_limit = !is_unlimited && custom_categories.length >= category_limit;
  const can_add_custom = is_unlimited || category_limit > 0;

  const permitted_custom_ids = new Set(
    allowed_custom_categories(custom_categories, category_limit).map(
      (r) => r.id,
    ),
  );

  const toggle_builtin = (id: string, currently_enabled: boolean) => {
    const next_ids = new Set(enabled_ids);

    if (currently_enabled) {
      next_ids.delete(id);
    } else {
      next_ids.add(id);
    }

    update_preference("enabled_categories", Array.from(next_ids), true);
  };

  const toggle_muted = (id: string) => {
    const next = muted_ids.has(id)
      ? [...muted_ids].filter((value) => value !== id)
      : [...muted_ids, id];

    update_preference("muted_notification_categories", next, true);
  };

  const toggle_custom = (rule: CustomCategoryRule) => {
    const next = custom_categories.map((r) =>
      r.id === rule.id ? { ...r, enabled: !r.enabled } : r,
    );

    update_preference("custom_categories", next, true);
  };

  const confirm_forget_learned = () => {
    update_preference("learned_category_senders", [], true);
    set_forget_open(false);
  };

  const confirm_delete_custom = () => {
    if (!deleting_rule) return;

    const next = custom_categories.filter((r) => r.id !== deleting_rule.id);

    update_preference("custom_categories", next, true);
    set_deleting_rule(null);
  };

  const handle_add_category = () => {
    if (!can_add_custom || at_limit) {
      show_plan_limit_upgrade({
        resource: "custom categories",
        feature: "max_custom_categories",
      });

      return;
    }

    set_editing_rule(null);
    set_modal_open(true);
  };

  const save_custom = (rule: CustomCategoryRule) => {
    const exists = custom_categories.some((r) => r.id === rule.id);
    const next = exists
      ? custom_categories.map((r) => (r.id === rule.id ? rule : r))
      : [...custom_categories, rule];

    update_preferences({ custom_categories: next }, true);
  };

  const plan_skeleton_visible = use_delayed_flag(plan_loading && !limits);

  if (plan_loading && !limits) {
    return plan_skeleton_visible ? <SettingsSkeleton variant="list" /> : null;
  }

  return (
    <IslandSections>
      {category_limit > 0 && (
        <HeadingUsage
          active={usage_active}
          icon={<Squares2X2OutlineIcon className="size-3.5 text-txt-primary" />}
          limit={category_limit}
          on_upgrade={() => show_plan_limit_upgrade({ resource: "categories" })}
          tip={t("settings.usage_custom_categories")}
          used={custom_categories.length}
        />
      )}
      <IslandSection
        bare
        description={t("settings.categories_description")}
        icon={<Squares2X2Icon />}
        title={t("settings.categories_title")}
      >
        <Island>
          <IslandRow
            description={t("settings.inbox_categories_short")}
            label={
              <span className="inline-flex items-center gap-1.5">
                {t("settings.inbox_categories")}
                <InfoPopover
                  description={t("settings.inbox_categories_description")}
                  title={t("settings.inbox_categories")}
                />
              </span>
            }
            toggle={{
              checked: preferences.inbox_categories_enabled !== false,
              on_change: () =>
                update_preference(
                  "inbox_categories_enabled",
                  preferences.inbox_categories_enabled === false,
                  true,
                ),
              size: "lg",
              aria_label: t("settings.inbox_categories"),
            }}
          />
        </Island>

        <Island>
          {BUILTIN_CATEGORIES.filter((cat) => cat.removable).map((cat) => {
            const Icon = category_icon(cat.icon);
            const is_enabled = enabled_ids.has(cat.id);

            return (
              <IslandRow
                key={cat.id}
                icon={<Icon />}
                label={
                  <span className="inline-flex items-center gap-1.5">
                    {t(cat.label_key)}
                    <InfoPopover
                      description={t(cat.info_key)}
                      title={t(cat.label_key)}
                    />
                  </span>
                }
                toggle={{
                  checked: is_enabled,
                  on_change: () => toggle_builtin(cat.id, is_enabled),
                  aria_label: t(cat.label_key),
                }}
                trailing={
                  <MuteToggle
                    id={cat.id}
                    is_enabled={is_enabled}
                    is_muted={muted_ids.has(cat.id)}
                    label={t(cat.label_key)}
                    on_toggle={toggle_muted}
                  />
                }
              />
            );
          })}
        </Island>

        <Island>
          <IslandRow
            description={t("settings.learn_from_moves_description")}
            label={t("settings.learn_from_moves")}
            toggle={{
              checked: learning_enabled,
              on_change: () =>
                update_preference(
                  "learn_from_category_moves",
                  !learning_enabled,
                  true,
                ),
              aria_label: t("settings.learn_from_moves"),
            }}
          />
        </Island>

        {learned_count > 0 && (
          <div className="flex justify-end px-1">
            <Button variant="outline" onClick={() => set_forget_open(true)}>
              {t("settings.forget_learned_senders", { count: learned_count })}
            </Button>
          </div>
        )}
      </IslandSection>

      <IslandSection
        bare
        description={t("settings.custom_categories_tutorial")}
        title={
          <span className="inline-flex items-center gap-1.5">
            {t("settings.custom_categories_title")}
            <InfoPopover
              description={t("settings.category_tutorial_text")}
              title={t("settings.custom_categories_title")}
            />
          </span>
        }
        trailing={
          !can_add_custom ? undefined : at_limit ? (
            <UpgradeBtn size="sm" onClick={handle_add_category}>
              {t("settings.add_category")}
            </UpgradeBtn>
          ) : (
            <Button variant="outline" onClick={handle_add_category}>
              <PlusIcon className="w-4 h-4" />
              {t("settings.add_category")}
            </Button>
          )
        }
      >
        {!can_add_custom ? (
          <FeatureLockOverlay
            feature="max_custom_categories"
            message={t("settings.custom_categories_locked")}
          />
        ) : (
          <>
            {at_limit && (
              <p className="px-1 text-sm text-txt-muted italic">
                {t("settings.custom_categories_limit_reached")}
              </p>
            )}

            {custom_categories.length === 0 ? (
              <Island className="text-center" padding="lg">
                <p className="text-sm text-txt-muted italic">
                  {t("settings.no_custom_categories")}
                </p>
              </Island>
            ) : (
              <Island className="aster_scrollbar_thin max-h-[320px] overflow-y-auto">
                {custom_categories.map((rule) => {
                  const Icon = category_icon(rule.icon);
                  const is_locked = !permitted_custom_ids.has(rule.id);

                  return (
                    <IslandRow
                      key={rule.id}
                      className={is_locked ? "opacity-60" : undefined}
                      description={[
                        ...rule.match_domains,
                        ...rule.match_keywords,
                      ]
                        .slice(0, 4)
                        .join(", ")}
                      icon={<Icon />}
                      label={
                        <span className="inline-flex flex-wrap items-center gap-1.5">
                          {rule.name}
                          {is_locked && (
                            <span className="text-xs font-normal text-txt-muted italic">
                              {t("settings.custom_category_locked_badge")}
                            </span>
                          )}
                        </span>
                      }
                      toggle={
                        is_locked
                          ? undefined
                          : {
                              checked: rule.enabled,
                              on_change: () => toggle_custom(rule),
                              aria_label: rule.name,
                            }
                      }
                      trailing={
                        <span className="flex items-center gap-1">
                          <MuteToggle
                            id={rule.id}
                            is_enabled={rule.enabled && !is_locked}
                            is_muted={muted_ids.has(rule.id)}
                            label={rule.name}
                            on_toggle={toggle_muted}
                          />
                          <Button
                            size="icon"
                            title={t("common.edit")}
                            variant="ghost"
                            onClick={() => {
                              set_editing_rule(rule);
                              set_modal_open(true);
                            }}
                          >
                            <PencilIcon className="w-4 h-4" />
                          </Button>
                          <Button
                            className="trash_btn text-txt-secondary hover:text-txt-primary hover:bg-[var(--aster-hover)]"
                            size="icon"
                            title={t("common.delete")}
                            variant="ghost"
                            onClick={() => set_deleting_rule(rule)}
                          >
                            <TrashIcon className="w-4 h-4" />
                          </Button>
                          {is_locked && (
                            <Button
                              size="icon"
                              title={t("settings.custom_category_locked_badge")}
                              variant="ghost"
                              onClick={() =>
                                show_plan_limit_upgrade({
                                  resource: "custom categories",
                                  feature: "max_custom_categories",
                                })
                              }
                            >
                              <LockClosedIcon className="w-4 h-4" />
                            </Button>
                          )}
                        </span>
                      }
                    />
                  );
                })}
              </Island>
            )}
          </>
        )}
      </IslandSection>

      <CustomCategoryModal
        existing={editing_rule}
        is_open={modal_open}
        on_close={() => set_modal_open(false)}
        on_save={save_custom}
      />

      <ConfirmModal
        hide_dont_ask
        confirm_text={t("common.delete")}
        confirm_variant="destructive"
        description={t("settings.delete_category_description", {
          name: deleting_rule?.name ?? "",
        })}
        dont_ask={false}
        on_cancel={() => set_deleting_rule(null)}
        on_confirm={confirm_delete_custom}
        on_dont_ask_change={() => {}}
        show={!!deleting_rule}
        title={t("settings.delete_category_title")}
      />

      <ConfirmModal
        hide_dont_ask
        confirm_text={t("settings.forget_learned_senders_confirm")}
        confirm_variant="destructive"
        description={t("settings.forget_learned_senders_description")}
        dont_ask={false}
        on_cancel={() => set_forget_open(false)}
        on_confirm={confirm_forget_learned}
        on_dont_ask_change={() => {}}
        show={forget_open && learned_count > 0}
        title={t("settings.forget_learned_senders_title")}
      />
    </IslandSections>
  );
}

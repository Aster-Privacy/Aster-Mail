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

import { useMemo } from "react";
import {
  ArrowLeftIcon,
  Square2StackIcon,
  ChartBarIcon,
  IdentificationIcon,
  InboxArrowDownIcon,
  NoSymbolIcon,
  ShieldCheckIcon,
  UserGroupIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/solid";
import {
  Island,
  IslandSection,
  IslandIconButton,
  IslandSections,
  Switch,
} from "@aster/ui";

import { format_created_at } from "./alias_stats_format";

import { AliasAvatar } from "@/components/settings/aliases/alias_card";
import { use_alias_avatar_upload } from "@/components/settings/aliases/use_alias_avatar_upload";
import { copy_text_or_throw } from "@/utils/copy_text";
import { Spinner } from "@/components/ui/spinner";
import { use_i18n } from "@/lib/i18n/context";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import { update_alias } from "@/services/api/aliases";
import { update_domain_address } from "@/services/api/domains";
import { show_toast } from "@/components/toast/simple_toast";
import { PlanLockedPanel } from "@/components/common/plan_locked";
import {
  FEATURE_MIN_PLAN,
  PLAN_TIERS,
} from "@/components/settings/billing/billing_constants";
import {
  AliasDetailsPanel,
  ContactsPanel,
  DeliveryLogPanel,
  DeliveryPanel,
  RulesPanel,
  SenderPinningPanel,
  StatsPanel,
  type AliasDeliveryState,
} from "@/components/settings/aliases/alias_advanced_panel";
import { AliasAtIcon } from "@/components/icons/alias_icons";

interface EditorSection {
  key: string;
  label: string;
  icon: typeof IdentificationIcon;
  locked: boolean;
  feature: string;
  render: () => React.ReactNode;
}

interface AliasEditorPageProps {
  alias?: DecryptedEmailAlias;
  domain_address?: DecryptedDomainAddress & { domain_name: string };
  toggling?: boolean;
  on_back: () => void;
  on_avatar_changed?: () => void;
  on_toggle_enabled?: (alias_id: string, enabled: boolean) => void;
  on_display_name_saved?: (alias_id: string, name: string) => void;
  on_note_saved?: (alias_id: string, note: string) => void;
  on_websites_saved?: (alias_id: string, websites: string[]) => void;
  on_delivery_saved?: (alias_id: string, value: AliasDeliveryState) => void;
  on_domain_address_display_name_saved?: (
    address_id: string,
    name: string,
  ) => void;
  on_domain_address_note_saved?: (address_id: string, note: string) => void;
  on_domain_address_websites_saved?: (
    address_id: string,
    websites: string[],
  ) => void;
}

export function AliasEditorPage({
  alias,
  domain_address,
  toggling,
  on_back,
  on_avatar_changed,
  on_toggle_enabled,
  on_display_name_saved,
  on_note_saved,
  on_websites_saved,
  on_delivery_saved,
  on_domain_address_display_name_saved,
  on_domain_address_note_saved,
  on_domain_address_websites_saved,
}: AliasEditorPageProps) {
  const { t, language } = use_i18n();
  const { is_feature_locked, is_loading } = use_plan_limits();

  const sender_locked = is_feature_locked("has_sender_pinning");
  const rules_locked = is_feature_locked("has_alias_rules");
  const advanced_locked = is_feature_locked("has_advanced_aliases");
  const contacts_locked = is_feature_locked("max_reverse_contacts_per_alias");
  const avatar_locked = is_feature_locked("has_alias_avatars");

  const alias_id = alias?.id;
  const domain_address_id = domain_address?.id;
  const heading = alias
    ? alias.full_address
    : `${domain_address?.local_part}@${domain_address?.domain_name}`;
  const picture = alias
    ? alias.profile_picture
    : domain_address?.profile_picture;
  const avatar = use_alias_avatar_upload({
    profile_picture: picture,
    save: async (value) => {
      if (alias) {
        return update_alias(alias.id, { profile_picture: value });
      }

      return update_domain_address(
        domain_address?.domain_id ?? "",
        domain_address?.id ?? "",
        { profile_picture: value },
      );
    },
    on_changed: on_avatar_changed,
  });
  const created_label = alias
    ? format_created_at(alias.created_at, language)
    : "";

  const sections = useMemo<EditorSection[]>(() => {
    const entries: EditorSection[] = [];

    if (alias) {
      entries.push({
        key: "details",
        icon: IdentificationIcon,
        label: t("settings.alias_details_title"),
        locked: false,
        feature: "has_alias_avatars",
        render: () => (
          <AliasDetailsPanel
            alias_address={alias.full_address}
            display_name={alias.display_name}
            is_locked={avatar_locked}
            note={alias.note}
            on_save_display_name={(name) =>
              update_alias(alias.id, { display_name: name })
            }
            on_save_note={(note_value) =>
              update_alias(alias.id, { note: note_value || null })
            }
            on_save_websites={(websites_value) =>
              update_alias(alias.id, {
                websites: websites_value.length > 0 ? websites_value : null,
              })
            }
            on_saved_display_name={(name) =>
              on_display_name_saved?.(alias.id, name)
            }
            on_saved_note={(note_value) =>
              on_note_saved?.(alias.id, note_value)
            }
            on_saved_websites={(websites_value) =>
              on_websites_saved?.(alias.id, websites_value)
            }
            websites={alias.websites}
          />
        ),
      });

      entries.push({
        key: "delivery",
        icon: InboxArrowDownIcon,
        label: t("settings.alias_delivery_title"),
        locked: false,
        feature: "has_advanced_aliases",
        render: () => (
          <DeliveryPanel
            alias_address={alias.full_address}
            alias_id={alias.id}
            delivery_folder_token={alias.delivery_folder_token}
            delivery_label_token={alias.delivery_label_token}
            never_inbox={alias.never_inbox}
            on_save={(value) => update_alias(alias.id, value)}
            on_saved={(value) => on_delivery_saved?.(alias.id, value)}
          />
        ),
      });

      entries.push({
        key: "stats",
        icon: ChartBarIcon,
        label: t("settings.alias_stats_title"),
        locked: advanced_locked,
        feature: "has_advanced_aliases",
        render: () => (
          <StatsPanel
            hide_created
            alias_id={alias.id}
            locked={advanced_locked}
          />
        ),
      });
    } else if (domain_address) {
      entries.push({
        key: "details",
        icon: IdentificationIcon,
        label: t("settings.alias_details_title"),
        locked: false,
        feature: "has_alias_avatars",
        render: () => (
          <AliasDetailsPanel
            alias_address={heading}
            display_name={domain_address.display_name}
            is_locked={avatar_locked}
            note={domain_address.note}
            on_save_display_name={(name) =>
              update_domain_address(
                domain_address.domain_id,
                domain_address.id,
                {
                  display_name: name,
                },
              )
            }
            on_save_note={(note_value) =>
              update_domain_address(
                domain_address.domain_id,
                domain_address.id,
                {
                  note: note_value,
                },
              )
            }
            on_save_websites={(websites_value) =>
              update_domain_address(
                domain_address.domain_id,
                domain_address.id,
                {
                  websites: websites_value.length > 0 ? websites_value : null,
                },
              )
            }
            on_saved_display_name={(name) =>
              on_domain_address_display_name_saved?.(domain_address.id, name)
            }
            on_saved_note={(note_value) =>
              on_domain_address_note_saved?.(domain_address.id, note_value)
            }
            on_saved_websites={(websites_value) =>
              on_domain_address_websites_saved?.(
                domain_address.id,
                websites_value,
              )
            }
            websites={domain_address.websites}
          />
        ),
      });
    }

    entries.push({
      key: "pins",
      icon: ShieldCheckIcon,
      label: t("settings.alias_sender_pinning_title"),
      locked: sender_locked,
      feature: "has_sender_pinning",
      render: () => (
        <SenderPinningPanel
          alias_id={alias_id}
          domain_address_id={domain_address_id}
          locked={sender_locked}
        />
      ),
    });

    entries.push({
      key: "rules",
      icon: WrenchScrewdriverIcon,
      label: t("settings.alias_rules_title"),
      locked: rules_locked,
      feature: "has_alias_rules",
      render: () => (
        <RulesPanel
          alias_id={alias_id}
          domain_address_id={domain_address_id}
          locked={rules_locked}
        />
      ),
    });

    entries.push({
      key: "blocked",
      icon: NoSymbolIcon,
      label: t("settings.alias_delivery_log_title"),
      locked: advanced_locked,
      feature: "has_advanced_aliases",
      render: () => (
        <DeliveryLogPanel
          alias_id={alias_id}
          domain_address_id={domain_address_id}
          locked={advanced_locked}
        />
      ),
    });

    entries.push({
      key: "contacts",
      icon: UserGroupIcon,
      label: t("settings.alias_contacts_title"),
      locked: contacts_locked,
      feature: "max_reverse_contacts_per_alias",
      render: () => (
        <ContactsPanel
          alias_domain={domain_address?.domain_name}
          alias_id={alias_id}
          alias_local_part={domain_address?.local_part}
          domain_address_id={domain_address_id}
          locked={contacts_locked}
        />
      ),
    });

    return entries;
  }, [
    advanced_locked,
    alias,
    alias_id,
    avatar_locked,
    contacts_locked,
    domain_address,
    domain_address_id,
    heading,
    on_delivery_saved,
    on_domain_address_display_name_saved,
    on_domain_address_note_saved,
    on_domain_address_websites_saved,
    on_display_name_saved,
    on_note_saved,
    on_websites_saved,
    rules_locked,
    sender_locked,
    t,
  ]);

  const open_sections = sections.filter((section) => !section.locked);
  const locked_sections = sections.filter((section) => section.locked);
  const locked_feature =
    locked_sections.length > 0
      ? locked_sections
          .map((section) => section.feature)
          .sort(
            (a, b) =>
              PLAN_TIERS.findIndex(
                (tier) => tier.id === (FEATURE_MIN_PLAN[a] ?? a),
              ) -
              PLAN_TIERS.findIndex(
                (tier) => tier.id === (FEATURE_MIN_PLAN[b] ?? b),
              ),
          )[0]
      : undefined;

  const copy_address = async () => {
    try {
      await copy_text_or_throw(heading);
      show_toast(t("common.email_copied"), "success");
    } catch {
      show_toast(t("common.failed_to_copy"), "error");
    }
  };

  if (is_loading) {
    return (
      <div className="flex min-h-[320px] items-center justify-center">
        <Spinner size="md" />
      </div>
    );
  }

  return (
    <IslandSections>
      <div>
        <Island>
          <div
            className="flex items-center gap-3 px-4 py-3.5"
            data-testid="alias_editor_header"
          >
            <IslandIconButton
              className="shrink-0"
              label={t("common.back")}
              onClick={on_back}
            >
              <ArrowLeftIcon className="rtl:-scale-x-100" />
            </IslandIconButton>
            <AliasAvatar
              address={heading}
              icon={<AliasAtIcon className="h-5 w-5" />}
              is_locked={avatar_locked}
              on_file_select={avatar.handle_file_select}
              on_remove={avatar.handle_remove}
              profile_picture={avatar.displayed_picture}
              size={44}
              uploading={avatar.uploading}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1">
                <h3 className="min-w-0 truncate text-base font-semibold text-txt-primary">
                  {heading}
                </h3>
                <IslandIconButton
                  className="shrink-0"
                  label={t("common.copy_address")}
                  onClick={copy_address}
                >
                  <Square2StackIcon />
                </IslandIconButton>
              </div>
              {alias && (
                <p className="truncate text-sm text-txt-muted">
                  {[
                    alias.is_enabled
                      ? t("common.active")
                      : t("common.inactive"),
                    created_label
                      ? t("settings.alias_stats_created", {
                          date: created_label,
                        })
                      : "",
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              )}
            </div>
            {alias && on_toggle_enabled && (
              <Switch
                aria-label={heading}
                checked={alias.is_enabled}
                disabled={toggling}
                size="lg"
                onCheckedChange={(next) => on_toggle_enabled(alias.id, next)}
              />
            )}
          </div>
        </Island>
      </div>

      {open_sections.map((section) => (
        <IslandSection
          key={section.key}
          bare
          icon={<section.icon />}
          title={section.label}
        >
          {section.render()}
        </IslandSection>
      ))}

      {locked_sections.length > 0 && (
        <PlanLockedPanel
          description={locked_sections
            .map((section) => section.label)
            .join(", ")}
          feature={locked_feature}
        />
      )}
    </IslandSections>
  );
}

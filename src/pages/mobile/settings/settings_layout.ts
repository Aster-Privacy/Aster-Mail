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

import type { TranslationKey } from "@/lib/i18n/types";
import type { ElementType } from "react";
import type { SettingsSection } from "@/pages/mobile/settings/shared";

import {
  ArrowDownTrayIcon,
  ArrowUpTrayIcon,
  ArrowUturnRightIcon,
  ArrowsRightLeftIcon,
  BellIcon,
  BoltIcon,
  BookOpenIcon,
  EnvelopeOpenIcon,
  ChatBubbleBottomCenterTextIcon,
  ChatBubbleLeftRightIcon,
  CircleStackIcon,
  CodeBracketIcon,
  Cog6ToothIcon,
  ComputerDesktopIcon,
  CreditCardIcon,
  DocumentTextIcon,
  EyeIcon,
  FolderIcon,
  FunnelIcon,
  GlobeAltIcon,
  HandRaisedIcon,
  HomeModernIcon,
  InformationCircleIcon,
  KeyIcon,
  LanguageIcon,
  LifebuoyIcon,
  LockClosedIcon,
  NoSymbolIcon,
  PaperAirplaneIcon,
  PencilSquareIcon,
  ServerStackIcon,
  ShieldCheckIcon,
  TrashIcon,
  SignalIcon,
  SwatchIcon,
  TagIcon,
  UserGroupIcon,
  UserPlusIcon,
  ViewColumnsIcon,
} from "@heroicons/react/24/solid";

import { AliasAtIcon, GhostMaskIcon } from "@/components/icons/alias_icons";

export interface MobileSettingsRow {
  id: SettingsSection;
  label: TranslationKey;
  icon: ElementType;
  hint?: TranslationKey;
}

export interface MobileSettingsGroup {
  id: string;
  title?: TranslationKey;
  rows: MobileSettingsRow[];
}

export interface MobileLayoutOptions {
  is_family_plan: boolean;
  dev_mode_enabled: boolean;
  screener_available: boolean;
  is_web: boolean;
}

export const SETTINGS_LIST_PAGES = [
  "addresses",
  "plan",
  "organize",
  "spam_and_blocking",
  "import_and_export",
  "help",
] as const;

export type SettingsListPage = (typeof SETTINGS_LIST_PAGES)[number];

export interface SettingsListPageLayout {
  title: TranslationKey;
  groups: MobileSettingsRow[][];
}

function row(
  id: SettingsSection,
  label: TranslationKey,
  icon: ElementType,
  hint?: TranslationKey,
): MobileSettingsRow {
  return { id, label, icon, hint };
}

export const RELATED_SETTINGS_ROWS: Partial<
  Record<SettingsSection, MobileSettingsRow[]>
> = {
  security: [
    row("trusted_devices", "settings.your_devices", ComputerDesktopIcon),
    row("encryption", "settings.encryption", KeyIcon),
  ],
  behavior: [
    row("conversations", "settings.conversations", ChatBubbleLeftRightIcon),
    row("categories", "settings.categories_title", TagIcon),
    row("translation", "settings.translation", LanguageIcon),
    row("swipe_actions", "settings.swipe_actions", HandRaisedIcon),
  ],
  compose: [
    row("signatures", "settings.signature", PencilSquareIcon),
    row("templates", "settings.templates", DocumentTextIcon),
  ],
  appearance: [
    row("layout", "settings_search.layout", ViewColumnsIcon),
    row("accessibility", "settings.accessibility", EyeIcon),
  ],
};

export const MOBILE_SETTINGS_LAYOUT: MobileSettingsGroup[] = [
  {
    id: "app",
    title: "settings.nav_app",
    rows: [
      row(
        "appearance",
        "settings.appearance",
        SwatchIcon,
        "settings.hint_appearance",
      ),
      row(
        "notifications",
        "settings.notifications",
        BellIcon,
        "settings.hint_notifications",
      ),
    ],
  },
  {
    id: "account",
    title: "settings.account",
    rows: [
      row(
        "security",
        "settings.privacy_and_security",
        ShieldCheckIcon,
        "settings.hint_security",
      ),
      row(
        "addresses",
        "settings.addresses",
        AliasAtIcon,
        "settings.hint_addresses",
      ),
      row(
        "plan",
        "settings.plan_and_storage",
        CreditCardIcon,
        "settings.hint_plan",
      ),
      row(
        "referral",
        "settings.invite_friends",
        UserGroupIcon,
        "settings.hint_invite_friends",
      ),
    ],
  },
  {
    id: "mail",
    title: "settings.nav_mail",
    rows: [
      row(
        "behavior",
        "settings.reading_page",
        BookOpenIcon,
        "settings.hint_reading",
      ),
      row(
        "compose",
        "settings.writing_page",
        PencilSquareIcon,
        "settings.hint_writing",
      ),
      row(
        "organize",
        "settings.organize_mail",
        FolderIcon,
        "settings.hint_organize",
      ),
      row(
        "spam_and_blocking",
        "settings.spam_and_blocking",
        NoSymbolIcon,
        "settings.hint_spam",
      ),
      row(
        "import_and_export",
        "settings.import_and_export",
        ArrowDownTrayIcon,
        "settings.hint_import_and_export",
      ),
      row(
        "bridge",
        "settings.other_mail_apps",
        ArrowsRightLeftIcon,
        "settings.hint_other_mail_apps",
      ),
    ],
  },
  {
    id: "help",
    title: "common.more",
    rows: [row("help", "common.help", LifebuoyIcon, "settings.hint_help")],
  },
];

export function build_settings_list_pages({
  is_family_plan,
  dev_mode_enabled,
  screener_available,
  is_web,
}: MobileLayoutOptions): Record<SettingsListPage, SettingsListPageLayout> {
  return {
    addresses: {
      title: "settings.addresses",
      groups: [
        [
          row("aliases", "settings.alias_tab_aliases", AliasAtIcon),
          row("domains", "settings.alias_tab_domains", GlobeAltIcon),
        ],
        [
          row("ghost_aliases", "settings.ghost_aliases", GhostMaskIcon),
          row(
            "alias_directories",
            "settings.alias_directories_title",
            FolderIcon,
          ),
        ],
        [
          row("alias_sending", "settings.alias_tab_sending", PaperAirplaneIcon),
          row(
            "alias_preferences",
            "settings.alias_tab_preferences",
            Cog6ToothIcon,
          ),
        ],
      ],
    },
    plan: {
      title: "settings.plan_and_storage",
      groups: [
        [
          row("billing", "settings.billing", CreditCardIcon),
          row("storage", "settings.storage", CircleStackIcon),
          ...(is_family_plan
            ? [row("family", "settings.family_plan_title", HomeModernIcon)]
            : []),
        ],
      ],
    },
    organize: {
      title: "settings.organize_mail",
      groups: [
        [
          row("mail_rules", "mail_rules.title", BoltIcon),
          row(
            "auto_forward",
            "settings.auto_forward_title",
            ArrowUturnRightIcon,
          ),
          row(
            "vacation_reply",
            "settings.vacation_reply_title",
            EnvelopeOpenIcon,
          ),
        ],
        [
          row(
            "protected_folders",
            "settings.protected_folders",
            LockClosedIcon,
          ),
        ],
      ],
    },
    spam_and_blocking: {
      title: "settings.spam_and_blocking",
      groups: [
        [
          row("spam", "settings.spam_and_trash", TrashIcon),
          row("blocked", "settings.blocked", NoSymbolIcon),
          row("allowlist", "settings.allowlist_title", UserPlusIcon),
          ...(screener_available
            ? [row("screener", "settings.screener_tab", FunnelIcon)]
            : []),
        ],
      ],
    },
    import_and_export: {
      title: "settings.import_and_export",
      groups: [
        [
          row("import", "common.import", ArrowDownTrayIcon),
          row("export", "settings.export_title", ArrowUpTrayIcon),
        ],
        [
          row(
            "external_accounts",
            "settings.external_accounts",
            ServerStackIcon,
          ),
        ],
      ],
    },
    help: {
      title: "common.help",
      groups: [
        [
          row("feedback", "settings.feedback", ChatBubbleBottomCenterTextIcon),
          row("about", "settings.about", InformationCircleIcon),
        ],
        [
          row(
            "connection",
            "settings.connection.title" as TranslationKey,
            SignalIcon,
          ),
          ...(is_web
            ? [row("advanced", "settings.advanced", Cog6ToothIcon)]
            : []),
          ...(dev_mode_enabled
            ? [row("developer", "settings.developer", CodeBracketIcon)]
            : []),
        ],
      ],
    },
  };
}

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
import type { ReactNode } from "react";
import type { SettingsSection } from "./shared";
import type { TranslationKey } from "@/lib/i18n/types";

import { ScreenerPage } from "./screener_page";
import { SwipeActionsSection } from "./swipe_actions_section";

import { AccessibilitySection } from "@/components/settings/accessibility_section";
import { AccountSection } from "@/components/settings/account_section";
import { AliasDirectoriesSection } from "@/components/settings/alias_directories_section";
import { AliasesSection } from "@/components/settings/aliases_section";
import { AllowlistSection } from "@/components/settings/allowlist_section";
import { AppearanceSection } from "@/components/settings/appearance_section";
import { AutoForwardSection } from "@/components/settings/auto_forward_section";
import { BehaviorSection } from "@/components/settings/behavior_section";
import { BlockedSection } from "@/components/settings/blocked_section";
import { CategorySettingsSection } from "@/components/settings/category_settings_section";
import { ComposeSection } from "@/components/settings/compose_section";
import { ConnectionSection } from "@/components/settings/connection_section";
import { DeveloperSection } from "@/components/settings/developer_section";
import { EncryptionSection } from "@/components/settings/encryption_section";
import { ExportSection } from "@/components/settings/export_section";
import { ExternalAccountsSection } from "@/components/settings/external_accounts_section";
import { FeedbackSection } from "@/components/settings/feedback_section";
import { GhostAliasesSection } from "@/components/settings/ghost_aliases_section";
import { ImportSection } from "@/components/settings/import_section";
import { MailRulesSection } from "@/components/settings/mail_rules_section";
import { NotificationsSection } from "@/components/settings/notifications_section";
import { ReferralTab } from "@/components/settings/referral_tab";
import { SecuritySection } from "@/components/settings/security_section";
import { SignatureSection } from "@/components/settings/signature_section";
import { SoundSection } from "@/components/settings/sound_section";
import { TemplatesSection } from "@/components/settings/templates_section";
import { TrustedDevicesPanel } from "@/components/settings/trusted_devices_panel";
import { VacationReplySection } from "@/components/settings/vacation_reply_section";
import { FamilyInvitationCards } from "@/components/family/family_invitation_cards";
import { is_onion_host } from "@/lib/onion_host";
import { lazy_with_retry } from "@/utils/lazy_with_retry";

const BillingSection = lazy_with_retry(() =>
  import("@/components/settings/billing_section").then((m) => ({
    default: m.BillingSection,
  })),
);
const BridgeSection = lazy_with_retry(() =>
  import("@/components/settings/bridge_section").then((m) => ({
    default: m.BridgeSection,
  })),
);
const DomainsSection = lazy_with_retry(() =>
  import("@/components/settings/domains_section").then((m) => ({
    default: m.DomainsSection,
  })),
);
const FamilySection = lazy_with_retry(() =>
  import("@/components/settings/billing/family_section").then((m) => ({
    default: m.FamilySection,
  })),
);
const OnionBillingSection = lazy_with_retry(() =>
  import("@/components/settings/billing/onion_billing_section").then((m) => ({
    default: m.OnionBillingSection,
  })),
);
const StorageSection = lazy_with_retry(() =>
  import("@/components/settings/storage_section").then((m) => ({
    default: m.StorageSection,
  })),
);

interface PhonePageOptions {
  is_family_plan: boolean;
  on_close: () => void;
  on_account_deleted: () => void;
}

interface PhonePage {
  title: TranslationKey;
  render: (options: PhonePageOptions) => ReactNode;
}

export const PHONE_SETTINGS_PAGES: Partial<Record<SettingsSection, PhonePage>> =
  {
    account: {
      title: "common.profile",
      render: (options) => <AccountSection on_go_to_inbox={options.on_close} />,
    },
    appearance: {
      title: "settings.appearance",
      render: () => <AppearanceSection />,
    },
    accessibility: {
      title: "settings.accessibility",
      render: () => <AccessibilitySection />,
    },
    security: {
      title: "settings.privacy_and_security",
      render: (options) => (
        <SecuritySection on_account_deleted={options.on_account_deleted} />
      ),
    },
    encryption: {
      title: "settings.encryption",
      render: () => <EncryptionSection />,
    },
    trusted_devices: {
      title: "settings.your_devices",
      render: () => <TrustedDevicesPanel />,
    },
    aliases: {
      title: "settings.alias_tab_aliases",
      render: () => <AliasesSection page="aliases" />,
    },
    domains: {
      title: "settings.alias_tab_domains",
      render: () => <DomainsSection use_route={false} />,
    },
    ghost_aliases: {
      title: "settings.ghost_aliases",
      render: () => <GhostAliasesSection />,
    },
    alias_directories: {
      title: "settings.alias_directories_title",
      render: () => <AliasDirectoriesSection />,
    },
    alias_sending: {
      title: "settings.alias_tab_sending",
      render: () => <AliasesSection page="sending" />,
    },
    alias_preferences: {
      title: "settings.alias_tab_preferences",
      render: () => <AliasesSection page="preferences" />,
    },
    billing: {
      title: "settings.billing",
      render: () => (
        <>
          <FamilyInvitationCards />
          {is_onion_host() ? <OnionBillingSection /> : <BillingSection />}
        </>
      ),
    },
    storage: { title: "settings.storage", render: () => <StorageSection /> },
    family: {
      title: "settings.family_plan_title",
      render: (options) => (
        <FamilySection is_family_plan={options.is_family_plan} />
      ),
    },
    referral: {
      title: "settings.invite_friends",
      render: () => <ReferralTab />,
    },
    notifications: {
      title: "settings.notifications",
      render: () => (
        <>
          <NotificationsSection />
          <SoundSection />
        </>
      ),
    },
    behavior: {
      title: "settings.reading_page",
      render: () => <BehaviorSection part="inbox" />,
    },
    swipe_actions: {
      title: "settings.swipe_actions",
      render: () => <SwipeActionsSection />,
    },
    conversations: {
      title: "settings.conversations",
      render: () => <BehaviorSection part="conversations" />,
    },
    categories: {
      title: "settings.categories_title",
      render: () => <CategorySettingsSection />,
    },
    translation: {
      title: "settings.translation",
      render: () => <BehaviorSection part="translation" />,
    },
    layout: {
      title: "settings_search.layout",
      render: () => <BehaviorSection part="layout" />,
    },
    protected_folders: {
      title: "settings.protected_folders",
      render: () => <BehaviorSection part="protected_folders" />,
    },
    spam: {
      title: "settings.spam_and_trash",
      render: () => <BehaviorSection part="spam" />,
    },
    advanced: {
      title: "settings.advanced",
      render: () => <BehaviorSection part="advanced" />,
    },
    compose: {
      title: "settings.writing_page",
      render: () => <ComposeSection />,
    },
    signatures: {
      title: "settings.signature",
      render: () => <SignatureSection />,
    },
    templates: {
      title: "settings.templates",
      render: () => <TemplatesSection />,
    },
    import: { title: "common.import", render: () => <ImportSection /> },
    export: { title: "settings.export_title", render: () => <ExportSection /> },
    external_accounts: {
      title: "settings.external_accounts",
      render: () => <ExternalAccountsSection />,
    },
    bridge: {
      title: "settings.other_mail_apps",
      render: () => <BridgeSection />,
    },
    blocked: { title: "settings.blocked", render: () => <BlockedSection /> },
    allowlist: {
      title: "settings.allowlist_title",
      render: () => <AllowlistSection />,
    },
    screener: {
      title: "settings.screener_tab",
      render: () => <ScreenerPage />,
    },
    auto_forward: {
      title: "settings.auto_forward_title",
      render: () => <AutoForwardSection />,
    },
    vacation_reply: {
      title: "settings.vacation_reply_title",
      render: () => <VacationReplySection />,
    },
    mail_rules: {
      title: "mail_rules.title",
      render: () => <MailRulesSection />,
    },
    feedback: { title: "settings.feedback", render: () => <FeedbackSection /> },
    connection: {
      title: "settings.connection.title" as TranslationKey,
      render: () => <ConnectionSection />,
    },
    developer: {
      title: "settings.developer",
      render: () => <DeveloperSection />,
    },
  };

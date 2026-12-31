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
import type { ComponentType, SVGProps } from "react";
import type { FamilyGroupResponse } from "@/services/api/family";
import type { TranslationKey } from "@/lib/i18n/types";

import { Suspense } from "react";
import {
  ArchiveBoxIcon,
  ChartBarIcon,
  FaceSmileIcon,
  FunnelIcon,
  GlobeAltIcon,
  InboxStackIcon,
  ShieldCheckIcon,
  UserGroupIcon,
} from "@heroicons/react/24/solid";

import { SettingsGroup, SettingsRow } from "./shared";

import { Spinner } from "@/components/ui/spinner";
import { use_i18n } from "@/lib/i18n/context";
import { lazy_with_retry } from "@/utils/lazy_with_retry";

const ActivityContent = lazy_with_retry(() =>
  import("@/components/settings/billing/family_section/activity").then((m) => ({
    default: m.ActivityContent,
  })),
);
const DomainsContent = lazy_with_retry(() =>
  import("@/components/settings/billing/family_section/domains").then((m) => ({
    default: m.DomainsContent,
  })),
);
const FiltersContent = lazy_with_retry(() =>
  import("@/components/settings/billing/family_section/filters").then((m) => ({
    default: m.FiltersContent,
  })),
);
const GroupsContent = lazy_with_retry(() =>
  import("@/components/settings/billing/family_section/groups").then((m) => ({
    default: m.GroupsContent,
  })),
);
const KidsContent = lazy_with_retry(() =>
  import("@/components/settings/billing/family_kids_addresses").then((m) => ({
    default: m.KidsContent,
  })),
);
const MemberGroupsContent = lazy_with_retry(() =>
  import("@/components/settings/billing/family_section/member_row").then(
    (m) => ({ default: m.MemberGroupsContent }),
  ),
);
const MemberSecurityView = lazy_with_retry(() =>
  import("@/components/settings/billing/family_section/security").then((m) => ({
    default: m.MemberSecurityView,
  })),
);
const RetentionContent = lazy_with_retry(() =>
  import("@/components/settings/billing/family_section/retention").then(
    (m) => ({ default: m.RetentionContent }),
  ),
);
const SecurityContent = lazy_with_retry(() =>
  import("@/components/settings/billing/family_section/security").then((m) => ({
    default: m.SecurityContent,
  })),
);
const SharedMailboxesTab = lazy_with_retry(() =>
  import("@/components/settings/billing/shared_mailboxes_tab").then((m) => ({
    default: m.SharedMailboxesTab,
  })),
);

export type FamilyPage =
  | "kids"
  | "shared"
  | "groups"
  | "security"
  | "filters"
  | "domains"
  | "retention"
  | "activity";

const PAGE_DETAILS: Record<
  FamilyPage,
  {
    title: TranslationKey;
    description: TranslationKey;
    icon: ComponentType<SVGProps<SVGSVGElement>>;
  }
> = {
  kids: {
    title: "settings.fam_kids_tab",
    description: "settings.fam_org_row_kids_desc",
    icon: FaceSmileIcon,
  },
  shared: {
    title: "shared_mailboxes.tab_label",
    description: "settings.fam_org_row_shared_desc",
    icon: InboxStackIcon,
  },
  groups: {
    title: "settings.fam_org_tab_groups",
    description: "settings.fam_org_row_groups_desc",
    icon: UserGroupIcon,
  },
  security: {
    title: "settings.fam_org_tab_security",
    description: "settings.fam_org_row_security_desc",
    icon: ShieldCheckIcon,
  },
  filters: {
    title: "settings.fam_org_tab_filters",
    description: "settings.fam_org_row_filters_desc",
    icon: FunnelIcon,
  },
  domains: {
    title: "settings.fam_org_tab_domains",
    description: "settings.fam_org_row_domains_desc",
    icon: GlobeAltIcon,
  },
  retention: {
    title: "settings.fam_org_tab_retention",
    description: "settings.fam_org_row_retention_desc",
    icon: ArchiveBoxIcon,
  },
  activity: {
    title: "settings.fam_org_tab_activity",
    description: "settings.fam_org_row_activity_desc",
    icon: ChartBarIcon,
  },
};

const OWNER_PEOPLE_PAGES: FamilyPage[] = ["kids", "shared", "groups"];
const OWNER_CONTROL_PAGES: FamilyPage[] = [
  "domains",
  "security",
  "filters",
  "retention",
  "activity",
];
const MEMBER_PAGES: FamilyPage[] = ["groups", "security"];

export function family_page_title(page: FamilyPage): TranslationKey {
  return PAGE_DETAILS[page].title;
}

export function FamilyPageRows({
  is_owner,
  on_open,
}: {
  is_owner: boolean;
  on_open: (page: FamilyPage) => void;
}) {
  const { t } = use_i18n();

  const rows = (pages: FamilyPage[]) =>
    pages.map((page) => {
      const { title, description, icon: Icon } = PAGE_DETAILS[page];

      return (
        <SettingsRow
          key={page}
          description={t(description)}
          icon={<Icon className="h-5 w-5" />}
          label={t(title)}
          on_press={() => on_open(page)}
        />
      );
    });

  if (!is_owner) {
    return (
      <SettingsGroup title={t("settings.fam_org_section_controls")}>
        {rows(MEMBER_PAGES)}
      </SettingsGroup>
    );
  }

  return (
    <>
      <SettingsGroup title={t("settings.fam_org_section_controls")}>
        {rows(OWNER_CONTROL_PAGES)}
      </SettingsGroup>
      <SettingsGroup title={t("settings.fam_org_section_people")}>
        {rows(OWNER_PEOPLE_PAGES)}
      </SettingsGroup>
    </>
  );
}

function OwnerPage({
  page,
  group,
}: {
  page: FamilyPage;
  group: FamilyGroupResponse;
}) {
  const members = group.members.filter((m) => m.status === "active");
  const other_member_count = members.length - 1;

  switch (page) {
    case "kids":
      return <KidsContent group={group} />;
    case "shared":
      return (
        <SharedMailboxesTab
          group={group}
          my_user_id={
            group.members.find((m) => m.role === "owner")?.user_id ?? ""
          }
        />
      );
    case "groups":
      return <GroupsContent members={members} />;
    case "security":
      return <SecurityContent other_member_count={other_member_count} />;
    case "filters":
      return <FiltersContent other_member_count={other_member_count} />;
    case "domains":
      return <DomainsContent members={members} />;
    case "retention":
      return <RetentionContent other_member_count={other_member_count} />;
    case "activity":
      return <ActivityContent members={members} />;
  }
}

export function FamilyPageContent({
  page,
  group,
}: {
  page: FamilyPage;
  group: FamilyGroupResponse;
}) {
  const is_owner = group.viewer_role === "owner";

  return (
    <Suspense
      fallback={
        <div className="flex justify-center py-10">
          <Spinner />
        </div>
      }
    >
      <div className="flex w-full min-w-0 flex-col gap-4 px-4 pt-4">
        {is_owner && <OwnerPage group={group} page={page} />}
        {!is_owner && page === "groups" && <MemberGroupsContent />}
        {!is_owner && page === "security" && <MemberSecurityView />}
      </div>
    </Suspense>
  );
}

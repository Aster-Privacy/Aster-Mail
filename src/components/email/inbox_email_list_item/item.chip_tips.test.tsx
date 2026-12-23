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
import type { InboxEmail } from "@/types/email";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const alias_row = vi.hoisted(() => ({
  info: { delivery: null, custom_domain_label: null } as {
    delivery: { address: string; label: string } | null;
    custom_domain_label: string | null;
  },
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, string>) =>
      [key, ...Object.values(params ?? {})].join("|"),
  }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {} }),
}));

vi.mock("@/hooks/use_peer_profile", () => ({
  use_peer_profile: () => null,
}));

vi.mock("@/hooks/use_sidebar_aliases", () => ({
  get_alias_hash_by_address: () => null,
  subscribe_aliases: () => () => {},
}));

vi.mock("@/hooks/use_alias_delivery", () => ({
  normalize_alias_candidates: () => "",
  use_alias_row_info: () => alias_row.info,
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => <span />,
}));

vi.mock("@/components/email/official_badge", () => ({
  OfficialBadge: () => null,
}));

vi.mock("@/components/ui/badge_chip", () => ({
  BadgeChip: () => null,
}));

vi.mock("@aster/ui", async (import_original) => ({
  ...(await import_original<typeof import("@aster/ui")>()),
  Tooltip: ({ children, tip }: { children?: ReactNode; tip?: ReactNode }) => (
    <span data-tip={tip}>{children}</span>
  ),
  Checkbox: () => <span />,
}));

const { InboxEmailListItem } =
  await import("@/components/email/inbox_email_list_item/item");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

function make_email(overrides: Partial<InboxEmail>): InboxEmail {
  return {
    id: "email-1",
    sender_name: "Sender",
    sender_email: "sender@example.com",
    subject: "Weekly digest",
    preview: "preview",
    timestamp: "10:00",
    is_read: false,
    is_selected: false,
    ...overrides,
  } as unknown as InboxEmail;
}

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function render(current_view: string, target: InboxEmail): void {
  act(() => {
    root!.render(
      <InboxEmailListItem
        current_view={current_view}
        density="comfortable"
        email={target}
        on_email_click={() => {}}
        on_toggle_select={() => {}}
        show_email_preview={true}
        show_profile_pictures={true}
      />,
    );
  });
}

function tip_of(label: string): string | null {
  const chip = Array.from(container!.querySelectorAll(".mail_label_chip")).find(
    (node) => node.textContent === label,
  );

  if (!chip) throw new Error(`chip ${label} not found`);

  return chip.closest("[data-tip]")?.getAttribute("data-tip") ?? null;
}

beforeEach(() => {
  alias_row.info = { delivery: null, custom_domain_label: null };
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
});

describe("InboxEmailListItem chip tips", () => {
  it("calls a folder a folder", () => {
    render(
      "all",
      make_email({
        folders: [{ folder_token: "f1", name: "Alerts" }],
      } as Partial<InboxEmail>),
    );

    expect(tip_of("Alerts")).toBe("common.chip_folder_tip|Alerts");
  });

  it("calls a label a label", () => {
    render(
      "inbox",
      make_email({
        tags: [{ id: "t1", name: "Receipts" }],
      } as Partial<InboxEmail>),
    );

    expect(tip_of("Receipts")).toBe("common.chip_label_tip|Receipts");
  });

  it.each([
    ["archive", { is_archived: true }, "mail.archived_label"],
    ["trash", { is_trashed: true }, "mail.trashed_label"],
    ["spam", { is_spam: true }, "mail.spam_label"],
  ])("names the %s folder in search results", (folder, flags, label) => {
    render("search", make_email(flags));

    expect(tip_of(label)).toBe(`common.chip_folder_tip|mail.${folder}`);
  });

  it("claims only the folder that holds the message", () => {
    render("search", make_email({ is_trashed: true, is_spam: true }));

    expect(tip_of("mail.trashed_label")).toBe(
      "common.chip_folder_tip|mail.trash",
    );
    expect(tip_of("mail.spam_label")).toBeNull();
  });

  it("explains a custom domain chip", () => {
    alias_row.info = { delivery: null, custom_domain_label: "example.com" };
    render("inbox", make_email({}));

    expect(tip_of("example.com")).toBe("common.chip_domain_tip|example.com");
  });

  it("names the alias that received the message", () => {
    alias_row.info = {
      delivery: { address: "shop@example.com", label: "shop" },
      custom_domain_label: null,
    };
    render("inbox", make_email({}));

    expect(
      container!
        .querySelector("[data-testid='alias-delivery-tag']")
        ?.getAttribute("title"),
    ).toBe("mail.received_via_alias|shop@example.com");
  });
});

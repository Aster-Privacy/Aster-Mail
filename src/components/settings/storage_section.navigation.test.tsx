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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter, useLocation } from "react-router-dom";

import { StorageSection } from "./storage_section";

import { take_requested_inbox_filter } from "@/components/email/inbox/inbox_view_helpers";
import { get_storage_overview } from "@/services/api/storage";
import { get_family_group } from "@/services/api/family";

vi.mock("@/services/api/mail", () => ({
  empty_spam: vi.fn(),
  empty_trash: vi.fn(),
}));

vi.mock("@/services/api/storage", () => ({
  get_storage_overview: vi.fn(),
}));

vi.mock("@/services/api/family", () => ({
  get_family_group: vi.fn(),
  update_member_storage: vi.fn(),
}));

vi.mock("@/services/api/billing", () => ({
  cancel_storage_addon: vi.fn(),
  get_credits: vi.fn(async () => ({ data: null })),
  get_storage_addons: vi.fn(async () => ({ data: null })),
  purchase_storage_addon: vi.fn(),
  format_price: (cents: number) => `$${(cents / 100).toFixed(2)}`,
}));

vi.mock("@/services/api/request_cache", () => ({
  request_cache: { invalidate: vi.fn() },
}));

vi.mock("@/hooks/use_mail_stats", () => ({
  invalidate_mail_stats: vi.fn(),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
  use_translation: () => ({ t: (key: string) => key }),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
}));

vi.mock("@/components/settings/billing/storage_addons_section", () => ({
  StorageAddonsSection: () => null,
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: { id: "owner", email: "owner@aster.me" } }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: { profile_color: "" } }),
}));

vi.mock("@/components/settings/hooks/use_storage_format", () => ({
  use_storage_format: () => ({
    storage_format: "aster",
    handle_storage_format_change: vi.fn(),
  }),
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const GIB = 1024 ** 3;

const OVERVIEW = {
  total_used_bytes: 1000,
  total_limit_bytes: 974 * GIB,
  percentage_used: 0,
  plan_limit_bytes: 1024 * GIB,
  addon_bytes: 0,
  family_allocation_bytes: 974 * GIB,
  categories: [{ name: "attachments", bytes_used: 500, item_count: 2 }],
};

const member = (user_id: string, role: string, gib: number) => ({
  user_id,
  username: user_id,
  email_domain: "aster.me",
  role,
  status: "active",
  allocated_storage_bytes: gib * GIB,
  storage_used_bytes: 0,
  joined_at: "2026-01-01T00:00:00Z",
});

let location_path = "";

function LocationProbe() {
  location_path = useLocation().pathname;

  return null;
}

describe("StorageSection", () => {
  let container: HTMLDivElement;
  let root: Root;

  const button = (text: string) =>
    Array.from(container.querySelectorAll("button")).find(
      (candidate) => candidate.textContent === text,
    );

  beforeEach(async () => {
    vi.clearAllMocks();
    vi.mocked(get_storage_overview).mockResolvedValue({
      data: OVERVIEW,
    } as never);
    vi.mocked(get_family_group).mockResolvedValue({
      data: {
        storage_pool_bytes: 1024 * GIB,
        pending_invites: [],
        members: [
          member("owner", "owner", 974),
          member("child", "member", 50),
        ],
      },
    } as never);
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    await act(async () => {
      root.render(
        <MemoryRouter initialEntries={["/settings/storage"]}>
          <StorageSection />
          <LocationProbe />
        </MemoryRouter>,
      );
    });
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
  });

  it("opens all mail filtered to attachments from the breakdown row", async () => {
    await act(async () => {
      button("mail.attachments")?.click();
    });

    expect(location_path).toBe("/all");
    expect(take_requested_inbox_filter("all")).toBe("attachments");
  });

  it("opens the trash from its row", async () => {
    await act(async () => {
      button("mail.trash")?.click();
    });

    expect(location_path).toBe("/trash");
  });

  it("does not list the family plan size as part of the capacity", () => {
    expect(container.textContent).toContain(
      "settings.storage_family_allocation",
    );
    expect(container.textContent).not.toContain(
      "settings.storage_included_with_plan",
    );
    expect(container.textContent).toContain(
      "settings.storage_family_plan_shared",
    );
  });

  it("lets the owner edit each member allocation", () => {
    expect(container.textContent).toContain("child@aster.me");
    expect(
      container.querySelectorAll(
        '[aria-label="settings.family_storage_edit"]',
      ),
    ).toHaveLength(2);
  });
});

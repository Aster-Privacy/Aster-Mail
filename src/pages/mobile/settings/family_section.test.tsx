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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

import type { FamilyGroupResponse } from "@/services/api/family";

const get_family_group = vi.fn();

vi.mock("@/services/api/family", () => ({
  get_family_group: () => get_family_group(),
  invite_member: vi.fn(),
  create_invite_link: vi.fn(),
  revoke_invite: vi.fn(),
  remove_family_member: vi.fn(),
  transfer_family_admin: vi.fn(),
  leave_family: vi.fn(),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string) => key,
  }),
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: { username: "mrjarvishere" } }),
}));

vi.mock("@/lib/utils", () => ({
  format_bytes: (n: number) => `${n}B`,
}));

vi.mock("@/components/ui/alert_dialog", () => ({
  AlertDialog: ({ children }: { children?: React.ReactNode }) => (
    <div>{children}</div>
  ),
  AlertDialogAction: ({ children }: { children?: React.ReactNode }) => (
    <div>{children}</div>
  ),
  AlertDialogCancel: ({ children }: { children?: React.ReactNode }) => (
    <div>{children}</div>
  ),
  AlertDialogContent: ({ children }: { children?: React.ReactNode }) => (
    <div>{children}</div>
  ),
  AlertDialogDescription: ({ children }: { children?: React.ReactNode }) => (
    <div>{children}</div>
  ),
  AlertDialogFooter: ({ children }: { children?: React.ReactNode }) => (
    <div>{children}</div>
  ),
  AlertDialogHeader: ({ children }: { children?: React.ReactNode }) => (
    <div>{children}</div>
  ),
  AlertDialogTitle: ({ children }: { children?: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

vi.mock("@/components/auth/turnstile_widget", () => ({
  TurnstileWidget: () => null,
  TURNSTILE_SITE_KEY: "",
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));

vi.mock("@/components/ui/spinner", () => ({
  Spinner: () => null,
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
}));

vi.mock("@/components/family/family_invitation_cards", () => ({
  FamilyInvitationCards: () => null,
}));

vi.mock(
  "@/components/settings/billing/family_section/member_consent_panel",
  () => ({
    MemberConsentPanel: () => <div data-testid="member-consent-panel" />,
  }),
);

vi.mock("./shared", () => ({
  SettingsHeader: () => null,
  SettingsGroup: ({ children }: { children?: React.ReactNode }) => (
    <div>{children}</div>
  ),
  SettingsRow: ({
    label,
    on_press,
  }: {
    label: string;
    on_press?: () => void;
  }) => (
    <button type="button" onClick={on_press}>
      {label}
    </button>
  ),
}));

vi.mock("@/components/settings/billing/family_section/domains", () => ({
  DomainsContent: ({ members }: { members: unknown[] }) => (
    <div data-testid="family-domains">{members.length}</div>
  ),
}));

import { FamilySection } from "./family_section";

const owner = {
  user_id: "owner-1",
  username: "mrjarvishere",
  email_domain: "aster.cx",
  role: "owner" as const,
  allocated_storage_bytes: 3 * 1024 * 1073741824,
  storage_used_bytes: 2202009,
  status: "active" as const,
  joined_at: "2026-01-01T00:00:00Z",
};

const removed_member = {
  user_id: "removed-1",
  username: "ex_friend",
  email_domain: "aster.cx",
  role: "member" as const,
  allocated_storage_bytes: 500 * 1073741824,
  storage_used_bytes: 100,
  status: "grace" as const,
  joined_at: "2026-06-01T00:00:00Z",
};

const group: FamilyGroupResponse = {
  id: "group-1",
  plan_code: "family",
  plan_name: "Family",
  storage_pool_bytes: 3 * 1024 * 1073741824 * 6,
  storage_used_bytes: 2202109,
  status: "active",
  grace_period_end: null,
  members: [owner, removed_member],
  pending_invites: [],
  max_members: 6,
  viewer_role: "owner",
};

let host: HTMLDivElement;
let root: Root;

function render(node: React.ReactElement) {
  act(() => {
    root.render(node);
  });
}

beforeEach(() => {
  get_family_group.mockReset();
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
});

function button(label: string) {
  return Array.from(host.querySelectorAll("button")).find(
    (b) => b.textContent?.trim() === label,
  );
}

describe("mobile FamilySection excludes grace-period (removed) members", () => {
  it("counts only active members, not grace-status ones, in the header ratio", async () => {
    get_family_group.mockResolvedValue({ data: group, error: null });

    render(<FamilySection on_back={() => {}} on_close={() => {}} />);
    await act(async () => {});

    expect(host.textContent).toContain("1/6");
    expect(host.textContent).not.toContain("2/6");
  });

  it("does not render the removed (grace-status) member in the roster", async () => {
    get_family_group.mockResolvedValue({ data: group, error: null });

    render(<FamilySection on_back={() => {}} on_close={() => {}} />);
    await act(async () => {});

    expect(host.textContent).toContain("mrjarvishere");
    expect(host.textContent).not.toContain("ex_friend");
  });

  it("still renders both members if both are active (control case)", async () => {
    const both_active: FamilyGroupResponse = {
      ...group,
      members: [owner, { ...removed_member, status: "active" }],
    };

    get_family_group.mockResolvedValue({ data: both_active, error: null });

    render(<FamilySection on_back={() => {}} on_close={() => {}} />);
    await act(async () => {});

    expect(host.textContent).toContain("2/6");
    expect(host.textContent).toContain("ex_friend");
  });
});

describe("mobile FamilySection load failure", () => {
  it("offers a retry instead of pretending the family does not exist", async () => {
    get_family_group.mockResolvedValue({ data: null, error: "network" });

    render(<FamilySection on_back={() => {}} on_close={() => {}} />);
    await act(async () => {});

    expect(host.textContent).toContain("common.something_went_wrong_try_again");
    expect(host.textContent).toContain("common.retry");
    expect(host.textContent).not.toContain("settings.family_plan_subtitle");
  });

  it("reloads the family when the retry is pressed", async () => {
    get_family_group.mockResolvedValue({ data: null, error: "network" });

    render(<FamilySection on_back={() => {}} on_close={() => {}} />);
    await act(async () => {});

    get_family_group.mockResolvedValue({ data: group, error: null });

    const retry = Array.from(host.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("common.retry"),
    );

    await act(async () => {
      retry?.click();
    });
    await act(async () => {});

    expect(host.textContent).toContain("1/6");
  });

  it("keeps the upsell copy when the account simply has no family", async () => {
    get_family_group.mockResolvedValue({ data: null, error: null });

    render(<FamilySection on_back={() => {}} on_close={() => {}} />);
    await act(async () => {});

    expect(host.textContent).toContain("settings.family_plan_subtitle");
    expect(host.textContent).not.toContain("common.retry");
  });
});

describe("mobile FamilySection invite link copy", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("starts the clipboard write inside the tap, before the link arrives", async () => {
    const { create_invite_link } = await import("@/services/api/family");
    let resolve_link!: (value: unknown) => void;

    vi.mocked(create_invite_link).mockReturnValue(
      new Promise((done) => {
        resolve_link = done as (value: unknown) => void;
      }) as ReturnType<typeof create_invite_link>,
    );

    let written: string | null = null;
    const write = vi.fn(
      async (items: { items: Record<string, Promise<Blob>> }[]) => {
        written = await (await items[0].items["text/plain"]).text();
      },
    );

    vi.stubGlobal(
      "ClipboardItem",
      class {
        constructor(readonly items: Record<string, Promise<Blob>>) {}
      },
    );
    vi.stubGlobal("navigator", {
      ...navigator,
      clipboard: { write, writeText: vi.fn() },
    });
    get_family_group.mockResolvedValue({ data: group, error: null });

    render(<FamilySection on_back={() => {}} on_close={() => {}} />);
    await act(async () => {});

    act(() => {
      button("settings.family_invite_link")?.click();
    });

    const copy = Array.from(host.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("settings.family_invite_copy_link"),
    );

    expect(copy).toBeDefined();
    act(() => {
      copy?.click();
    });

    expect(write).toHaveBeenCalledTimes(1);

    await act(async () => {
      resolve_link({
        data: { invite_id: "inv-1", join_url: "https://example.test/join/x" },
        error: null,
      });
    });
    await act(async () => {});

    expect(written).toBe("https://example.test/join/x");
  });
});

describe("mobile FamilySection shows requested changes to members", () => {
  function panel() {
    return host.querySelector('[data-testid="member-consent-panel"]');
  }

  it("shows the requests to a member", async () => {
    get_family_group.mockResolvedValue({
      data: { ...group, viewer_role: "member" },
      error: null,
    });

    render(<FamilySection on_back={() => {}} on_close={() => {}} />);
    await act(async () => {});

    expect(panel()).not.toBeNull();
  });

  it("does not show them to the owner", async () => {
    get_family_group.mockResolvedValue({ data: group, error: null });

    render(<FamilySection on_back={() => {}} on_close={() => {}} />);
    await act(async () => {});

    expect(panel()).toBeNull();
  });
});

describe("mobile FamilySection pages", () => {
  async function open_family(viewer_role: "owner" | "member") {
    get_family_group.mockResolvedValue({
      data: { ...group, viewer_role },
      error: null,
    });
    render(<FamilySection on_back={() => {}} on_close={() => {}} />);
    await act(async () => {});
  }

  it("lets an owner open the family domains", async () => {
    await open_family("owner");

    expect(button("settings.fam_org_tab_domains")).toBeDefined();
    act(() => {
      button("settings.fam_org_tab_domains")?.click();
    });
    await vi.waitFor(async () => {
      await act(async () => {});
      expect(
        host.querySelector('[data-testid="family-domains"]')?.textContent,
      ).toBe("1");
    });
  });

  it("offers an owner every page the wide layout has", async () => {
    await open_family("owner");

    for (const label of [
      "settings.fam_kids_tab",
      "shared_mailboxes.tab_label",
      "settings.fam_org_tab_groups",
      "settings.fam_org_tab_domains",
      "settings.fam_org_tab_security",
      "settings.fam_org_tab_filters",
      "settings.fam_org_tab_retention",
      "settings.fam_org_tab_activity",
    ]) {
      expect(button(label), label).toBeDefined();
    }
  });

  it("shows a member only the pages a member can use", async () => {
    await open_family("member");

    expect(button("settings.fam_org_tab_groups")).toBeDefined();
    expect(button("settings.fam_org_tab_security")).toBeDefined();
    expect(button("settings.fam_org_tab_domains")).toBeUndefined();
    expect(button("settings.fam_org_tab_filters")).toBeUndefined();
  });

  it("shows one invite form at a time", async () => {
    await open_family("owner");

    const storage_fields = () =>
      host.querySelectorAll('input[type="number"]').length;

    expect(storage_fields()).toBe(0);
    act(() => {
      button("settings.family_invite_by_email")?.click();
    });
    expect(storage_fields()).toBe(1);
    expect(host.querySelector('input[type="email"]')).not.toBeNull();
    act(() => {
      button("settings.family_invite_link")?.click();
    });
    expect(storage_fields()).toBe(1);
    expect(host.querySelector('input[type="email"]')).toBeNull();
  });
});

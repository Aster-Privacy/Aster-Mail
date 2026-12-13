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
import type { SharedMailboxInfo } from "@/services/api/shared_mailboxes";
import type { FamilyGroupResponse } from "@/services/api/family";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";

const h = vi.hoisted(() => ({
  switch_to_account: vi.fn(async () => undefined),
  ensure_access: vi.fn(async () => "ready"),
  sync: vi.fn(async () => [] as unknown[]),
  accounts: [] as { id: string }[],
}));

const OWNER_ID = "owner-1";
const MEMBER_ID = "bob-1";

const listed: { mailboxes: SharedMailboxInfo[] } = { mailboxes: [] };

vi.mock("@aster/ui", async () => {
  const react = await import("react");
  const pass = ({ children }: { children?: ReactNode }) =>
    react.createElement("div", null, children);

  return {
    Island: pass,
    IslandDivider: () => null,
    IslandEmpty: ({ title }: { title?: ReactNode }) =>
      react.createElement("div", null, title),
    IslandRow: ({
      label,
      on_press,
    }: {
      label?: ReactNode;
      on_press?: () => void;
    }) =>
      react.createElement(
        "button",
        { "data-row": "true", type: "button", onClick: on_press },
        label,
      ),
    PillButton: ({
      children,
      onClick,
      disabled,
    }: {
      children?: ReactNode;
      onClick?: () => void;
      disabled?: boolean;
    }) =>
      react.createElement(
        "button",
        { type: "button", onClick, disabled },
        children,
      ),
  };
});

vi.mock("./family_section/family_ui", async () => {
  const react = await import("react");

  return {
    FamilyCreateBar: ({ children }: { children?: ReactNode }) =>
      react.createElement("div", null, children),
    FamilySkeletonRows: () => null,
    family_row_icon: () => null,
  };
});

vi.mock("@/components/ui/input", () => ({ Input: () => null }));
vi.mock("@/components/ui/spinner", () => ({ ButtonSpinner: () => null }));
vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));
vi.mock("@/components/modals/confirmation_modal", () => ({
  ConfirmationModal: () => null,
}));
vi.mock("@/components/ui/select", () => ({
  Select: () => null,
  SelectContent: () => null,
  SelectItem: () => null,
  SelectTrigger: () => null,
  SelectValue: () => null,
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ switch_to_account: h.switch_to_account }),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("@/services/api/family", () => ({
  check_address_availability: vi.fn(async () => ({ data: null })),
}));

vi.mock("@/services/api/shared_mailboxes", () => ({
  list_shared_mailboxes: vi.fn(async () => ({
    data: {
      mailboxes: listed.mailboxes,
      max_shared_mailboxes: 5,
      viewer_is_owner: false,
    },
  })),
  create_shared_mailbox: vi.fn(),
  add_shared_mailbox_grant: vi.fn(),
  revoke_shared_mailbox_grant: vi.fn(),
  rotate_shared_mailbox: vi.fn(),
  delete_shared_mailbox: vi.fn(),
}));

vi.mock("@/services/account_manager", async (import_original) => ({
  ...(await import_original<typeof import("@/services/account_manager")>()),
  reload_accounts_from_storage: vi.fn(async () => undefined),
  get_all_accounts: vi.fn(async () => h.accounts),
}));

vi.mock("@/services/shared_mailbox_session", () => ({
  sync_shared_mailbox_grants: h.sync,
  clear_shared_mailbox_session: vi.fn(async () => undefined),
  cache_shared_mailbox_secret: vi.fn(async () => undefined),
  ensure_shared_grant_access: h.ensure_access,
}));

const { SharedMailboxesTab } = await import("./shared_mailboxes_tab");
const { show_toast } = await import("@/components/toast/simple_toast");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function group(): FamilyGroupResponse {
  return {
    id: "group-1",
    plan_code: "family",
    plan_name: "Family",
    storage_pool_bytes: 100 * 1024 ** 3,
    storage_used_bytes: 0,
    status: "active",
    grace_period_end: null,
    members: [],
    pending_invites: [],
    max_members: 6,
    viewer_role: "member",
  };
}

function shared_mailbox(): SharedMailboxInfo {
  return {
    id: "mailbox-1",
    mailbox_user_id: "mailbox-user-1",
    username: "team",
    email_domain: "astermail.org",
    encrypted_display_name: null,
    display_name_nonce: null,
    status: "active",
    credential_epoch: 1,
    rotation_required: false,
    key_published: true,
    allocated_storage_bytes: 1024,
    storage_used_bytes: 0,
    created_at: "2026-11-01T00:00:00Z",
    my_grant: {
      wrapped_grant: "wrapped",
      credential_epoch: 1,
      encrypted_vault: "",
      vault_nonce: "",
      vault_updated_at: "2026-11-01T00:00:00Z",
      granted_by: OWNER_ID,
      granted_by_username: "alice",
      granted_by_email_domain: "astermail.org",
    },
    grants: [],
  };
}

function button_with(text: string): HTMLButtonElement {
  const button = Array.from(
    container!.querySelectorAll<HTMLButtonElement>("button"),
  ).find((candidate) => candidate.textContent?.includes(text));

  if (!button) throw new Error(`no button for ${text}`);

  return button;
}

async function press_open() {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(<SharedMailboxesTab group={group()} my_user_id={MEMBER_ID} />);
  });

  await vi.waitFor(() => button_with("team@astermail.org"));
  await act(async () => {
    button_with("team@astermail.org").click();
  });
  await vi.waitFor(() => button_with("shared_mailboxes.open"));
  await act(async () => {
    button_with("shared_mailboxes.open").click();
  });
  await vi.waitFor(() => expect(h.ensure_access).toHaveBeenCalled());
  await act(async () => {
    await Promise.resolve();
  });
}

describe("opening a shared mailbox from Settings", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    listed.mailboxes = [shared_mailbox()];
    h.sync.mockResolvedValue(listed.mailboxes);
    h.accounts = [{ id: "mailbox-user-1" }];
  });

  afterEach(() => {
    act(() => {
      root?.unmount();
    });
    container?.remove();
    root = null;
    container = null;
    listed.mailboxes = [];
  });

  it("asks about the granter before switching and switches once accepted", async () => {
    h.ensure_access.mockResolvedValue("ready");

    await press_open();

    await vi.waitFor(() =>
      expect(h.switch_to_account).toHaveBeenCalledWith("mailbox-user-1"),
    );
    expect(h.ensure_access).toHaveBeenCalledWith("mailbox-user-1");
    expect(h.ensure_access.mock.invocationCallOrder[0]).toBeLessThan(
      h.switch_to_account.mock.invocationCallOrder[0]!,
    );
  }, 30000);

  it("stays on the current account and says so when the granter is declined", async () => {
    h.ensure_access.mockResolvedValue("declined");

    await press_open();

    await vi.waitFor(() =>
      expect(show_toast).toHaveBeenCalledWith(
        "shared_mailboxes.granter_declined",
        "info",
      ),
    );
    expect(h.switch_to_account).not.toHaveBeenCalled();
  }, 30000);

  it("stays on the current account and explains when the granter is still unconfirmed", async () => {
    h.ensure_access.mockResolvedValue("unconfirmed");

    await press_open();

    await vi.waitFor(() =>
      expect(show_toast).toHaveBeenCalledWith(
        "shared_mailboxes.granter_key_unconfirmed",
        "error",
      ),
    );
    expect(h.switch_to_account).not.toHaveBeenCalled();
  }, 30000);

  it("treats a failed confirmation check as unconfirmed", async () => {
    h.ensure_access.mockRejectedValue(new Error("offline"));

    await press_open();

    await vi.waitFor(() =>
      expect(show_toast).toHaveBeenCalledWith(
        "shared_mailboxes.granter_key_unconfirmed",
        "error",
      ),
    );
    expect(h.switch_to_account).not.toHaveBeenCalled();
  }, 30000);
});

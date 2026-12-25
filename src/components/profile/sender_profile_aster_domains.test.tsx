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

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const check_allowed_senders = vi.hoisted(() => vi.fn(async () => new Set()));
const check_blocked_senders = vi.hoisted(() => vi.fn(async () => new Set()));

vi.mock("@aster/ui", async (import_original) => ({
  ...(await import_original<typeof import("@aster/ui")>()),
  SenderProfileModalView: ({ is_aster_user }: { is_aster_user: boolean }) => (
    <div data-aster={String(is_aster_user)} data-testid="modal_view" />
  ),
}));
vi.mock("@/components/ui/dropdown_menu", () => ({
  DropdownMenu: ({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ),
  DropdownMenuTrigger: ({
    children,
    onFocus,
  }: {
    children: ReactNode;
    onFocus?: () => void;
  }) => <div onFocus={onFocus}>{children}</div>,
  DropdownMenuContent: ({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ),
  DropdownMenuSeparator: () => <hr />,
  DropdownMenuItem: ({
    children,
    ...rest
  }: {
    children: ReactNode;
    "data-testid"?: string;
  }) => <div data-testid={rest["data-testid"]}>{children}</div>,
}));
vi.mock("react-router-dom", () => ({ useNavigate: () => () => {} }));
vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));
vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ has_keys: true }),
}));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));
vi.mock("@/components/profile/system_sender_card", () => ({
  SystemSenderCard: () => null,
}));
vi.mock("@/components/profile/profile_notes_inline", () => ({
  ProfileNotesInline: () => null,
}));
vi.mock("@/components/profile/profile_notes_box", () => ({
  ProfileNotesBox: () => null,
}));
vi.mock("@/components/profile/sender_address_copy_row", () => ({
  SenderAddressCopyRow: () => null,
}));
vi.mock("@/components/modals/block_sender_dialog_host", () => ({
  open_block_sender_dialog: vi.fn(),
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: () => {} }));
vi.mock("@/services/api/contacts", () => ({ delete_contact: vi.fn() }));
vi.mock("@/components/profile/add_sender_contact", () => ({
  add_sender_contact: vi.fn(),
}));
vi.mock("@/services/contact_email_index", () => ({
  ensure_contact_email_index: () => Promise.resolve(),
  get_cached_contact_id: () => null,
}));
vi.mock("@/services/api/blocked_senders", () => ({
  unblock_sender: vi.fn(),
  check_blocked_senders,
}));
vi.mock("@/services/api/allowed_senders", () => ({
  allow_sender: vi.fn(),
  remove_allowed_sender: vi.fn(),
  check_allowed_senders,
}));

const { SenderProfileTrigger } = await import("./sender_profile_trigger");
const { SenderProfileModal } = await import("./sender_profile_modal");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

beforeEach(() => {
  check_allowed_senders.mockClear();
  check_blocked_senders.mockClear();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  root = null;
  container = null;
});

function find(test_id: string): Element | null {
  return container!.querySelector(`[data-testid="${test_id}"]`);
}

async function open_card(email: string) {
  await act(async () => {
    root!.render(
      <SenderProfileTrigger email={email}>
        <span>sender</span>
      </SenderProfileTrigger>,
    );
  });
  await act(async () => {
    container!
      .querySelector("button")!
      .dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
  });
}

async function open_modal(email: string) {
  await act(async () => {
    root!.render(
      <SenderProfileModal is_open email={email} on_close={() => {}} />,
    );
  });
}

const ASTER_SENDERS = [
  "alice@aster.me",
  "alice@ASTER.ME",
  "alice@astermail.org",
];

describe("sender card allow and block controls", () => {
  it.each(ASTER_SENDERS)("leaves them out for %s", async (email) => {
    await open_card(email);

    expect(find("sender_card_contact")).not.toBeNull();
    expect(find("sender_card_allowlist")).toBeNull();
    expect(find("sender_card_block")).toBeNull();
    expect(check_allowed_senders).not.toHaveBeenCalled();
    expect(check_blocked_senders).not.toHaveBeenCalled();
  });

  it("shows them for an external sender", async () => {
    await open_card("alice@example.com");

    expect(find("sender_card_allowlist")).not.toBeNull();
    expect(find("sender_card_block")).not.toBeNull();
    expect(check_allowed_senders).toHaveBeenCalledWith(["alice@example.com"]);
    expect(check_blocked_senders).toHaveBeenCalledWith(["alice@example.com"]);
  });
});

describe("sender profile modal", () => {
  it.each(ASTER_SENDERS)("treats %s as an Aster sender", async (email) => {
    await open_modal(email);

    expect(find("modal_view")!.getAttribute("data-aster")).toBe("true");
    expect(check_allowed_senders).not.toHaveBeenCalled();
  });

  it("treats an external sender as external", async () => {
    await open_modal("alice@example.com");

    expect(find("modal_view")!.getAttribute("data-aster")).toBe("false");
    expect(check_allowed_senders).toHaveBeenCalledWith(["alice@example.com"]);
  });
});

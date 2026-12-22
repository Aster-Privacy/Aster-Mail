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
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, type ReactElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter, Route, Routes } from "react-router-dom";

const h = vi.hoisted(() => ({
  auth: {
    is_authenticated: false,
    is_loading: false,
    user: null,
    accounts: [{ id: "a", user: { id: "a", email: "a@example.test" } }],
  },
}));

vi.mock("@/lib/i18n/context", () => {
  const t = (key: string) => key;

  return { use_i18n: () => ({ t }) };
});

vi.mock("@/contexts/auth/use_auth_hook", () => ({
  use_auth: () => h.auth,
  use_auth_safe: () => h.auth,
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => h.auth,
  use_auth_safe: () => h.auth,
}));

vi.mock("@/services/api/invite", () => ({
  get_invite_info: () => Promise.resolve({ data: { valid: false } }),
}));

vi.mock("@/services/api/family", () => ({
  preview_invite: () => Promise.resolve({ data: { valid: false } }),
  get_family_invitation: () =>
    Promise.resolve({ code: "UNAUTHORIZED", status: 401 }),
  list_family_invitations: () => Promise.resolve({ data: { invitations: [] } }),
  accept_family_invitation: vi.fn(),
  decline_family_invitation: vi.fn(),
  join_family: vi.fn(),
}));

vi.mock("@/services/api/gifts", () => ({
  preview_gift: vi.fn(),
  redeem_gift: vi.fn(),
  gift_error_code: () => undefined,
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

vi.mock("@/components/auth/auth_styles", () => ({
  Logo: () => <span data-testid="logo" />,
}));

vi.mock("@/components/ui/spinner", () => ({
  Spinner: () => <span data-testid="spinner" />,
  ButtonSpinner: () => <span />,
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));

vi.mock("@/lib/hard_redirect", () => ({ hard_redirect: vi.fn() }));

const { default: InvitePage } = await import("./invite");
const { default: JoinFamilyPage } = await import("./join_family");
const { default: NotFoundPage } = await import("./not_found");
const { default: GiftRedeemPage } = await import("./gift_redeem");
const { AccountChooser } = await import("@/components/auth/account_chooser");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

async function render_at(path: string, pattern: string, page: ReactElement) {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route element={page} path={pattern} />
        </Routes>
      </MemoryRouter>,
    );
  });
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
  });

  return container.firstElementChild as HTMLElement;
}

function class_list(element: Element | null): string[] {
  return (element?.getAttribute("class") ?? "").split(/\s+/);
}

function expect_scroll_container(page_root: HTMLElement) {
  const outer = class_list(page_root);
  const inner = class_list(page_root.firstElementChild);

  expect(outer).toEqual(
    expect.arrayContaining(["fixed", "inset-0", "overflow-y-auto"]),
  );
  expect(outer).not.toContain("items-center");
  expect(outer).not.toContain("min-h-screen");
  expect(inner).toEqual(
    expect.arrayContaining([
      "min-h-full",
      "flex",
      "items-center",
      "justify-center",
    ]),
  );
}

describe("standalone pages scroll on short screens", () => {
  afterEach(() => {
    act(() => root?.unmount());
    container?.remove();
    root = null;
    container = null;
  });

  it("wraps the invite page in a scroll container", async () => {
    const page_root = await render_at(
      "/invite/abc",
      "/invite/:code",
      <InvitePage />,
    );

    expect(page_root.querySelector('[data-testid="logo"]')).not.toBeNull();
    expect_scroll_container(page_root);
  });

  it("wraps the family invite page in a scroll container", async () => {
    const page_root = await render_at(
      `/join/family?token=${"c".repeat(64)}`,
      "/join/family",
      <JoinFamilyPage />,
    );

    expect_scroll_container(page_root);
  });

  it("wraps the not found page in a scroll container", async () => {
    const page_root = await render_at("/missing", "*", <NotFoundPage />);

    expect_scroll_container(page_root);
  });

  it("wraps the gift redeem page in a scroll container", async () => {
    const page_root = await render_at(
      "/gift/bad",
      "/gift/:code",
      <GiftRedeemPage />,
    );

    expect_scroll_container(page_root);
  });

  it("wraps the account chooser in a scroll container", async () => {
    const page_root = await render_at("/", "/", <AccountChooser />);

    expect(page_root.tagName).toBe("MAIN");
    expect_scroll_container(page_root);
  });
});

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
import {
  MemoryRouter,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";

const h = vi.hoisted(() => ({
  is_authenticated: true,
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({
    login: vi.fn(),
    add_account: vi.fn(),
    switch_to_account: vi.fn(),
    is_adding_account: false,
    set_is_adding_account: vi.fn(),
    is_authenticated: h.is_authenticated,
    is_loading: false,
    current_account_id: h.is_authenticated ? "acct-1" : null,
    accounts: h.is_authenticated ? [{ id: "acct-1" }] : [],
  }),
}));

vi.mock("@/contexts/theme_context", () => ({
  useTheme: () => ({ theme: "light" }),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("@/services/api/client", () => ({
  api_client: { clear_session_cookies: vi.fn(async () => undefined) },
}));

vi.mock("@/services/api/auth", () => ({
  login_user: vi.fn(async () => ({ error: "stop here", data: null })),
  get_user_salt: vi.fn(async () => ({ error: null, data: { salt: "" } })),
  get_user_info: vi.fn(async () => ({ data: null })),
}));

vi.mock("@/services/account_hub_link", () => ({
  HubAccountError: Error,
  on_hub_accounts_changed: () => () => undefined,
  read_hub_accounts: async () => [],
  uses_account_hub: () => false,
}));

vi.mock("@/services/hub_linked_login", () => ({
  sign_in_with_hub_account: vi.fn(async () => null),
}));

vi.mock("@/native/desktop_device_auth", () => ({
  is_tauri: () => false,
}));

const { use_sign_in_page } = await import("./use_sign_in_page");
const { consume_safe_next_path } = await import("./sign_in_helpers");

let root: Root | null = null;
let container: HTMLDivElement | null = null;
let current_path = "";
let page: ReturnType<typeof use_sign_in_page> | null = null;
let go_to: ReturnType<typeof useNavigate> | null = null;

function SignInProbe() {
  page = use_sign_in_page();

  return null;
}

function PathProbe() {
  const location = useLocation();

  current_path = location.pathname;
  go_to = useNavigate();

  return null;
}

async function mount_after_guard_redirect() {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);

  await act(async () => {
    root!.render(
      <MemoryRouter
        initialEntries={[
          {
            pathname: "/sign-in",
            search: "?next=%2Finbox",
            state: { from: { pathname: "/inbox" } },
          },
        ]}
      >
        <PathProbe />
        <Routes>
          <Route element={<SignInProbe />} path="/sign-in" />
          <Route element={null} path="*" />
        </Routes>
      </MemoryRouter>,
    );
  });
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

function sign_in_tree(search: string) {
  return (
    <MemoryRouter initialEntries={[{ pathname: "/sign-in", search }]}>
      <PathProbe />
      <Routes>
        <Route element={<SignInProbe />} path="/sign-in" />
        <Route element={null} path="*" />
      </Routes>
    </MemoryRouter>
  );
}

describe("sign-in page with a restored session", () => {
  beforeEach(() => {
    window.history.replaceState({}, "", "/sign-in?next=%2Finbox");
  });

  afterEach(() => {
    act(() => root?.unmount());
    container?.remove();
    root = null;
    container = null;
    current_path = "";
    h.is_authenticated = true;
    window.history.replaceState({}, "", "/");
  });

  it("leaves the sign-in page when the session is valid after a guard redirect", async () => {
    await mount_after_guard_redirect();

    expect(current_path).toBe("/inbox");
  });

  it("stays on the sign-in page without a session", async () => {
    h.is_authenticated = false;
    await mount_after_guard_redirect();

    expect(current_path).toBe("/sign-in");
  });

  it("keeps the requested page when the session arrives after the sign-in handler left", async () => {
    h.is_authenticated = false;
    window.history.replaceState({}, "", "/u/0/sign-in?next=%2Flink-device");
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);

    await act(async () => {
      root!.render(sign_in_tree("?next=%2Flink-device"));
    });

    expect(consume_safe_next_path()).toBe("/link-device");

    window.history.replaceState({}, "", "/u/0/link-device");
    h.is_authenticated = true;

    await act(async () => {
      root!.render(sign_in_tree("?next=%2Flink-device"));
    });
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(current_path).toBe("/link-device");
  });

  async function render_signed_out(search: string) {
    h.is_authenticated = false;
    window.history.replaceState({}, "", `/sign-in${search}`);
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);

    await act(async () => {
      root!.render(sign_in_tree(search));
    });
  }

  it.each([
    ["session_expired", "common.session_expired_sign_in"],
    ["inactivity", "common.signed_out_inactivity"],
    ["device_revoked", "common.device_revoked"],
  ])("explains a sign-out caused by %s", async (reason, message) => {
    await render_signed_out(`?reason=${reason}`);

    expect(page?.error).toBe(message);
  });

  it("explains the sign-out when the reason arrives after the page opened", async () => {
    await render_signed_out("?next=%2F");

    expect(page?.error).toBe("");

    await act(async () => {
      go_to!("/sign-in?reason=inactivity");
    });

    expect(page?.error).toBe("common.signed_out_inactivity");
  });

  it.each(["astermail.org", "aster.me"])(
    "shows the ending of the %s address that was signed in",
    async (domain) => {
      await render_signed_out(`?u=ken%40${domain}&reason=session_expired`);

      expect(page?.username).toBe("ken");
      expect(page?.email_domain).toBe(domain);
    },
  );
});

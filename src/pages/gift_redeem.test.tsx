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
import { MemoryRouter, Route, Routes } from "react-router-dom";

const h = vi.hoisted(() => ({
  auth: {} as Record<string, unknown>,
  preview_gift: vi.fn(),
  redeem_gift: vi.fn(),
  navigate: vi.fn(),
  show_toast: vi.fn(),
}));

vi.mock("@/contexts/auth_context", () => ({ use_auth_safe: () => h.auth }));

vi.mock("@/lib/i18n/context", () => {
  const t = (key: string, params?: Record<string, unknown>) =>
    params ? `${key}(${Object.values(params).join("|")})` : key;

  return { use_i18n: () => ({ t }) };
});

vi.mock("@/services/api/gifts", async (load_original) => ({
  ...(await load_original<typeof import("@/services/api/gifts")>()),
  preview_gift: h.preview_gift,
  redeem_gift: h.redeem_gift,
}));

vi.mock("react-router-dom", async (load_original) => ({
  ...(await load_original<typeof import("react-router-dom")>()),
  useNavigate: () => h.navigate,
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: h.show_toast,
}));

vi.mock("@/components/auth/auth_styles", () => ({
  Logo: () => <span data-testid="logo" />,
}));

vi.mock("@/components/ui/spinner", () => ({
  Spinner: () => <span data-testid="spinner" />,
  ButtonSpinner: () => <span />,
}));

const { default: GiftRedeemPage } = await import("./gift_redeem");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const CODE = "GIFT-AAAA-BBBB-CCCC";
const UNAVAILABLE = "settings.gift_redeem_unavailable_title";
const OPEN_MAIL = "settings.gift_open_mail";
const REDEEM = "settings.gift_redeem_cta";
const USE_ANOTHER = "settings.family_invitation_use_another";

let root: Root;
let container: HTMLDivElement;

function stored_account(id: string, kind = "personal") {
  return { id, kind, user: { id, email: `${id}@example.test` }, added_at: 0 };
}

async function open_page(): Promise<void> {
  await act(async () => {
    root.render(
      <MemoryRouter initialEntries={[`/gift/${CODE}`]}>
        <Routes>
          <Route element={<GiftRedeemPage />} path="/gift/:code" />
        </Routes>
      </MemoryRouter>,
    );
  });
}

function button(label: string): HTMLButtonElement | undefined {
  return Array.from(container.querySelectorAll("button")).find((item) =>
    item.textContent?.includes(label),
  );
}

async function press(label: string): Promise<void> {
  expect(button(label), label).toBeDefined();
  await act(async () => button(label)!.click());
}

describe("GiftRedeemPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    h.auth = {
      is_authenticated: true,
      is_loading: false,
      user: { id: "kim", email: "kim@example.test" },
      accounts: [stored_account("kim"), stored_account("team", "shared")],
      max_account_limit: 2,
      set_is_adding_account: vi.fn(),
    };
    h.preview_gift.mockResolvedValue({
      data: { plan_code: "star", status: "ready", term_months: 12 },
    });
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it("shows the logo and the account that gets the gift", async () => {
    await open_page();

    expect(container.querySelector('[data-testid="logo"]')).not.toBeNull();
    expect(container.textContent).toContain(
      "settings.family_join_signed_in_as(kim@example.test)",
    );
  });

  it.each([
    ["redeemed", "settings.gift_error_already_redeemed"],
    ["void", "settings.gift_error_void"],
  ])("offers a way out of a %s gift", async (status, message) => {
    h.preview_gift.mockResolvedValue({
      data: { plan_code: "star", status, term_months: 12 },
    });
    await open_page();

    expect(container.querySelector("h1")!.textContent).toBe(UNAVAILABLE);
    expect(container.textContent).toContain(message);
    expect(button(REDEEM)).toBeUndefined();

    await press(OPEN_MAIL);

    expect(h.navigate).toHaveBeenCalledWith("/", { replace: true });
  });

  it("offers a way out of an unknown code", async () => {
    h.preview_gift.mockResolvedValue({ error: "missing", code: "NOT_FOUND" });
    await open_page();

    expect(container.querySelector("h1")!.textContent).toBe(UNAVAILABLE);

    await press(OPEN_MAIL);

    expect(h.navigate).toHaveBeenCalledWith("/", { replace: true });
  });

  it("opens sign-in for another account and comes back to the gift", async () => {
    await open_page();
    await press(USE_ANOTHER);

    expect(h.auth.set_is_adding_account).toHaveBeenCalledWith(true);
    expect(h.navigate).toHaveBeenCalledWith(
      `/sign-in?next=${encodeURIComponent(`/gift/${CODE}`)}`,
    );
  });

  it("explains the account limit instead of opening sign-in", async () => {
    h.auth.max_account_limit = 1;
    await open_page();
    await press(USE_ANOTHER);

    expect(h.show_toast).toHaveBeenCalledWith(
      "auth.account_limit_for_plan(1)",
      "info",
    );
    expect(h.navigate).not.toHaveBeenCalled();
  });

  it("keeps a failed redeem on the page until the next try", async () => {
    h.redeem_gift.mockResolvedValueOnce({ error: "failed", code: "ERROR" });
    await open_page();
    await press(REDEEM);

    const alert = container.querySelector('[role="alert"]');

    expect(alert?.textContent).toMatch(/^settings\.gift_/);
    expect(h.show_toast).not.toHaveBeenCalled();

    h.redeem_gift.mockResolvedValueOnce({
      data: { plan_code: "star", term_months: 12 },
    });
    await press(REDEEM);

    expect(container.querySelector('[role="alert"]')).toBeNull();
    expect(container.querySelector("h1")!.textContent).toContain(
      "settings.gift_redeemed_title",
    );
  });
});

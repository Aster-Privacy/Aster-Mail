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
import type { RetentionRule } from "@/services/api/family";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

interface ClaimOptions {
  accepted_rule_version?: number;
  on_rule_changed: () => void;
}

const h = vi.hoisted(() => ({
  preview_claim: vi.fn(),
  show_toast: vi.fn(),
  options: null as unknown,
  navigate: vi.fn(),
  is_authenticated: false,
}));

vi.mock("react-router-dom", () => ({
  useNavigate: () => h.navigate,
  useParams: () => ({ token: "claim-token" }),
}));

vi.mock("@/components/auth/auth_styles", () => ({
  Logo: () => <img alt="Aster" />,
}));

vi.mock("framer-motion", () => ({
  AnimatePresence: ({ children }: { children?: React.ReactNode }) => (
    <>{children}</>
  ),
  motion: {
    div: ({ children }: { children?: React.ReactNode }) => (
      <div>{children}</div>
    ),
  },
}));

vi.mock("@/components/register/hooks/use_registration", () => ({
  use_registration: (options: unknown) => {
    h.options = options;

    return { step: "email" };
  },
}));

vi.mock("@/components/register/register_step_password", () => ({
  RegisterStepPassword: () => <div data-testid="password" />,
}));

vi.mock("@/components/register/register_step_keys", () => ({
  RegisterStepKeys: () => null,
}));

vi.mock("@/components/register/register_step_install_limit", () => ({
  RegisterStepInstallLimit: () => null,
}));

vi.mock("@/components/register/register_step_recovery", () => ({
  RegisterStepRecoveryCodes: () => null,
  RegisterStepRecoveryEmail: () => null,
  RegisterStepRecoveryEmailVerification: () => null,
  RegisterStepRecoveryEmailGate: () => null,
}));

vi.mock("@/components/settings/load_failed_notice", () => ({
  LoadFailedNotice: () => <div data-testid="load-failed" />,
}));

vi.mock("@/components/ui/spinner", () => ({ Spinner: () => null }));

vi.mock("@/services/api/family", () => ({ preview_claim: h.preview_claim }));

vi.mock("@/lib/i18n/context", () => {
  const t = (key: string, params?: Record<string, unknown>) =>
    params ? `${key}(${Object.values(params).join("|")})` : key;

  return { use_i18n: () => ({ t }) };
});

vi.mock("@/contexts/auth_context", () => ({
  use_auth_safe: () => ({
    is_loading: false,
    is_authenticated: h.is_authenticated,
  }),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: h.show_toast,
}));

vi.mock("@/pages/desktop_sign_up_handoff", () => ({
  DesktopSignUpHandoff: () => null,
}));

vi.mock("@/native/desktop_device_auth", () => ({ is_tauri: () => false }));

const { default: FamilyClaimPage } = await import("./family_claim");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const TITLE = "settings.family_rule_claim_title";
const TRASH = "settings.family_rule_line(settings.fam_org_ret_trash|";

let root: Root;
let container: HTMLDivElement;

function answer(retention_rule?: RetentionRule | null) {
  h.preview_claim.mockResolvedValue({
    data: {
      username: "kim",
      email_domain: "astermail.org",
      allocated_storage_bytes: 0,
      ...(retention_rule === undefined ? {} : { retention_rule }),
    },
  });
}

function options() {
  return h.options as ClaimOptions;
}

function text() {
  return container.textContent ?? "";
}

function password_step() {
  return container.querySelector('[data-testid="password"]');
}

async function open_page() {
  await act(async () => {
    root.render(<FamilyClaimPage />);
  });
}

function find_button(label: string) {
  return Array.from(container.querySelectorAll("button")).find(
    (item) => item.textContent?.trim() === label,
  );
}

async function press(label: string) {
  const button = find_button(label);

  expect(button).toBeDefined();
  await act(async () => button!.click());
}

async function accept() {
  await press("settings.family_rule_claim_accept");
}

beforeEach(() => {
  vi.clearAllMocks();
  h.options = null;
  h.is_authenticated = false;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("claiming a reserved address", () => {
  it.each([
    ["missing", undefined],
    ["null", null],
  ])("starts with the password when the rule is %s", async (_name, rule) => {
    answer(rule);
    await open_page();

    expect(password_step()).not.toBeNull();
    expect(text()).not.toContain(TITLE);
    expect(options().accepted_rule_version).toBeUndefined();
  });

  it("shows the rule before the password and passes its version", async () => {
    answer({ version: 4, trash_days: 30, spam_days: 7 });
    await open_page();

    expect(password_step()).toBeNull();
    expect(text()).toContain(TITLE);
    expect(text()).toContain(`${TRASH}settings.days(30))`);
    expect(options().accepted_rule_version).toBeUndefined();

    await accept();
    expect(password_step()).not.toBeNull();
    expect(options().accepted_rule_version).toBe(4);
  });

  it("asks again when the rule changes during sign-up", async () => {
    answer({ version: 4, trash_days: 30, spam_days: 7 });
    await open_page();
    await accept();
    answer({ version: 5, trash_days: 14, spam_days: 7 });
    await act(async () => options().on_rule_changed());

    expect(h.show_toast).toHaveBeenCalledWith(
      "settings.family_rule_changed",
      "info",
    );
    expect(password_step()).toBeNull();
    expect(text()).toContain(`${TRASH}settings.days(14))`);
    expect(options().accepted_rule_version).toBeUndefined();

    await accept();
    expect(options().accepted_rule_version).toBe(5);
  });

  it.each([
    ["the inbox when you are signed in", true, "common.go_to_inbox", "/"],
    ["sign-in when you are signed out", false, "auth.sign_in", "/sign-in"],
  ])(
    "leads from a used link to %s",
    async (_name, is_authenticated, label, path) => {
      h.is_authenticated = is_authenticated;
      h.preview_claim.mockResolvedValue({ code: "NOT_FOUND" });
      await open_page();

      expect(text()).toContain("settings.fam_kids_claim_invalid_title");
      expect(container.querySelector('img[alt="Aster"]')).not.toBeNull();

      await press(label);
      expect(h.navigate).toHaveBeenCalledWith(path, { replace: true });
    },
  );

  it("offers the link and the way back to mail when you are signed in", async () => {
    h.is_authenticated = true;
    answer();
    await open_page();

    expect(container.querySelector('img[alt="Aster"]')).not.toBeNull();
    expect(find_button("settings.fam_kids_copy_link")).toBeDefined();

    await press("common.go_to_inbox");
    expect(h.navigate).toHaveBeenCalledWith("/", { replace: true });
  });
});

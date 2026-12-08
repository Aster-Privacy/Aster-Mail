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
import type { StoredAccount } from "@/services/account_manager";

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

import { beforeEach, describe, expect, it, vi } from "vitest";

const spies = vi.hoisted(() => ({
  shared_login: vi.fn(),
  clear_dev_token: vi.fn(),
  clear_auth_data: vi.fn(),
  log_error: vi.fn(),
}));

vi.mock("@/services/shared_mailbox_session", () => ({
  perform_shared_mailbox_login: spies.shared_login,
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    clear_dev_token: spies.clear_dev_token,
    clear_auth_data: spies.clear_auth_data,
  },
}));

vi.mock("./auth_helpers", () => ({
  safe_log_error: spies.log_error,
}));

import {
  needs_shared_mailbox_sign_in,
  sign_in_to_shared_mailbox,
} from "./shared_mailbox_startup";

const MAILBOX_ID = "mailbox-user";

const shared_account: StoredAccount = {
  id: MAILBOX_ID,
  user: {
    id: MAILBOX_ID,
    username: "team",
    email: "team@example.com",
    display_name: "Team",
    profile_color: "#123456",
  },
  added_at: 1,
  kind: "shared",
};

const here = dirname(fileURLToPath(import.meta.url));

function read(name: string): string {
  return readFileSync(resolve(here, name), "utf8").replace(/\r\n/g, "\n");
}

function login_result(user_id: string) {
  return {
    user: { id: user_id, username: "team", email: "team@example.com" },
    vault: { identity_key: "identity" },
    login_secret: "grant-secret",
    encrypted_vault: "sealed",
    vault_nonce: "nonce",
  };
}

beforeEach(() => {
  Object.values(spies).forEach((spy) => spy.mockReset());
});

describe("shared mailbox startup sign-in", () => {
  it("signs in a shared mailbox tab that has no session of its own", () => {
    expect(needs_shared_mailbox_sign_in(true, false, false, false)).toBe(true);
    expect(needs_shared_mailbox_sign_in(true, true, false, false)).toBe(true);
    expect(needs_shared_mailbox_sign_in(true, false, true, false)).toBe(true);
  });

  it("keeps the normal restore for a signed-in tab, a personal account or a locked app", () => {
    expect(needs_shared_mailbox_sign_in(true, true, true, false)).toBe(false);
    expect(needs_shared_mailbox_sign_in(false, false, false, false)).toBe(
      false,
    );
    expect(needs_shared_mailbox_sign_in(true, false, false, true)).toBe(false);
  });

  it("opens the mailbox with the cached grant secret and keeps its profile", async () => {
    spies.shared_login.mockResolvedValue(login_result(MAILBOX_ID));
    const sign_in_with = vi.fn(async () => undefined);

    expect(await sign_in_to_shared_mailbox(shared_account, sign_in_with)).toBe(
      true,
    );
    expect(spies.clear_dev_token).toHaveBeenCalledTimes(1);
    expect(spies.shared_login).toHaveBeenCalledWith(
      MAILBOX_ID,
      "team@example.com",
      "team",
    );
    expect(sign_in_with).toHaveBeenCalledWith(
      {
        id: MAILBOX_ID,
        username: "team",
        email: "team@example.com",
        display_name: "Team",
        profile_color: "#123456",
      },
      { identity_key: "identity" },
      "grant-secret",
      "sealed",
      "nonce",
    );
  });

  it("refuses a session that belongs to a different account", async () => {
    spies.shared_login.mockResolvedValue(login_result("someone-else"));
    const sign_in_with = vi.fn(async () => undefined);

    expect(await sign_in_to_shared_mailbox(shared_account, sign_in_with)).toBe(
      false,
    );
    expect(sign_in_with).not.toHaveBeenCalled();
    expect(spies.clear_auth_data).toHaveBeenCalledTimes(1);
  });

  it("reports failure when the grant secret is missing", async () => {
    spies.shared_login.mockRejectedValue(
      new Error("shared mailbox access unavailable"),
    );
    const sign_in_with = vi.fn(async () => undefined);

    expect(await sign_in_to_shared_mailbox(shared_account, sign_in_with)).toBe(
      false,
    );
    expect(sign_in_with).not.toHaveBeenCalled();
  });
});

describe("shared mailbox wiring in the account restore", () => {
  const source = read("use_auth_account_state.ts");

  it("signs a shared mailbox in before the stored session check runs", () => {
    const sign_in_at = source.indexOf("needs_shared_mailbox_sign_in(");
    const verify_at = source.indexOf("verify_auth_status().catch");

    expect(sign_in_at).toBeGreaterThan(-1);
    expect(verify_at).toBeGreaterThan(sign_in_at);
  });

  it("tries the shared sign-in before a rejected session clears the grant secret", () => {
    const reject = source.slice(
      source.indexOf("const reject_session = async () => {"),
    );
    const retry_at = reject.indexOf("await sign_in_shared_mailbox()");
    const clear_at = reject.indexOf("clear_session_passphrase(current.id)");

    expect(retry_at).toBeGreaterThan(-1);
    expect(clear_at).toBeGreaterThan(retry_at);
  });

  it("tries the shared sign-in before leaving a shared mailbox without keys", () => {
    const no_keys = source.slice(source.indexOf("if (!has_keys) {"));

    expect(no_keys.indexOf("await sign_in_shared_mailbox()")).toBeLessThan(
      no_keys.indexOf("await leave_shared_mailbox()"),
    );
    expect(no_keys.indexOf("await sign_in_shared_mailbox()")).toBeGreaterThan(
      -1,
    );
  });

  it("finds a newly added shared mailbox when opening it in its own tab", () => {
    const provider = read("use_auth_provider_state.ts");
    const routed = provider.slice(
      provider.indexOf("if (account_index_routing_enabled()) {"),
      provider.indexOf("open_account_by_index(index);"),
    );

    expect(routed).toContain("await get_all_accounts()");
  });
});

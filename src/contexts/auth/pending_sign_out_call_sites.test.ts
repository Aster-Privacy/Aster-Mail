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
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

import { describe, expect, it } from "vitest";

const here = dirname(fileURLToPath(import.meta.url));

function read(name: string): string {
  return readFileSync(resolve(here, name), "utf8").replace(/\r\n/g, "\n");
}

function body_of(source: string, start: string, end: string): string {
  const from = source.indexOf(start);
  const to = source.indexOf(end, from + start.length);

  expect(from).toBeGreaterThanOrEqual(0);
  expect(to).toBeGreaterThan(from);

  return source.slice(from, to);
}

describe("sign-out marker call sites", () => {
  const provider = read("use_auth_provider_state.ts");

  it("marks a sign-out pending before anything is awaited", () => {
    for (const [start, end] of [
      ["const logout = useCallback(", "const logout_all_handler"],
      ["const logout_all_handler = useCallback(", "useEffect("],
    ]) {
      const body = body_of(provider, start, end);
      const mark = body.indexOf("mark_sign_out_pending(");

      expect(mark).toBeGreaterThan(0);
      expect(mark).toBeLessThan(body.indexOf("await "));
      expect(mark).toBeLessThan(body.indexOf("window.setTimeout("));
    }
  });

  it("keeps the vault open floor when an account signs out", () => {
    const logout = body_of(
      provider,
      "const logout = useCallback(",
      "const logout_all_handler",
    );

    expect(logout).not.toContain("clear_vault_open_floor");
    expect(provider).not.toContain("clear_vault_open_floor");
  });

  it("wipes before the session is released by the browser redirect", () => {
    const logout = body_of(
      provider,
      "const logout = useCallback(",
      "const logout_all_handler",
    );

    expect(logout.indexOf("run_pending_sign_out(")).toBeGreaterThan(0);
    expect(logout.indexOf("clear_local_auth_data({")).toBeGreaterThan(0);
    expect(logout).toContain("SIGN_OUT_FALLBACK_MS");
    expect(logout).not.toContain("}, 6000);");
  });

  it("clears the marker once a full wipe completes", () => {
    const clear = body_of(
      provider,
      "const clear_local_auth_data = useCallback(",
      "const logout_in_flight",
    );

    expect(clear.indexOf("clear_pending_sign_out()")).toBeGreaterThan(
      clear.indexOf("await purge_all_local_data("),
    );
  });

  it("notes the attempt before a full wipe starts", () => {
    const clear = body_of(
      provider,
      "const clear_local_auth_data = useCallback(",
      "const logout_in_flight",
    );
    const note = clear.indexOf("note_sign_out_attempt()");

    expect(note).toBeGreaterThan(0);
    expect(note).toBeLessThan(clear.indexOf("await purge_all_local_data("));
  });

  it("finishes a pending sign-out before restoring any session", () => {
    const account_state = read("use_auth_account_state.ts");
    const init = body_of(account_state, "const init = async", "init().finally(");
    const finish = init.indexOf("await finish_pending_sign_out()");

    expect(finish).toBeGreaterThan(0);
    expect(finish).toBeLessThan(init.indexOf("initialize_accounts()"));
    expect(finish).toBeLessThan(init.indexOf("load_tokens_for_account("));
  });

  it("finishes the server sign-out before anything is restored", () => {
    const account_state = read("use_auth_account_state.ts");
    const init = body_of(account_state, "const init = async", "init().finally(");
    const finish = init.indexOf("await finish_sign_out()");

    expect(finish).toBeGreaterThan(0);
    for (const later of [
      "await finish_pending_sign_out()",
      "initialize_accounts()",
      "try_sibling_handoff(",
      "load_tokens_for_account(",
    ]) {
      expect(finish, later).toBeLessThan(init.indexOf(later));
    }
  });

  it("records the server answer of every sign-out", () => {
    for (const [start, end] of [
      ["const logout = useCallback(", "const logout_all_handler"],
      ["const logout_all_handler = useCallback(", "useEffect("],
    ]) {
      const body = body_of(provider, start, end);
      const begin = body.indexOf("begin_sign_out()");

      expect(begin).toBeGreaterThan(0);
      expect(begin).toBeLessThan(body.indexOf("await "));
      expect(body).toMatch(
        /\.post\("\/core\/v1\/auth\/logout(-all)?", \{\}\)\s*\.then\(note_sign_out_response\)/,
      );
    }
  });

  it("bounds the server sign-out inside the local wipe", () => {
    const purge = read("purge_local_data.ts");
    const local = body_of(
      purge,
      "async function sign_out_locally(",
      "function runs_in_desktop_shell",
    );

    expect(local).toMatch(
      /settle_within\(\s*Promise\.resolve\(\)\.then\(logout_user\)/,
    );
    expect(local).not.toMatch(/await logout_user\(\)/);
  });
});

describe("contact key call sites", () => {
  const provider = read("use_auth_provider_state.ts");
  const account_state = read("use_auth_account_state.ts");
  const pending = read("pending_sign_out.ts");
  const bridge = read("../../bridge/account_bridge.ts");
  const erases = "erase_contact_keys: true";

  function count_in(source: string): number {
    return source.split(erases).length - 1;
  }

  it("erases them when the user signs out or removes an account", () => {
    for (const [source, start, end, expected] of [
      [
        provider,
        "const logout = useCallback(",
        "const logout_all_handler = useCallback(",
        1,
      ],
      [
        provider,
        "const logout_all_handler = useCallback(",
        "const sign_out_keeping_other_accounts = async (",
        1,
      ],
      [
        pending,
        "export async function run_pending_sign_out(",
        "export async function finish_pending_sign_out(",
        1,
      ],
    ] as const) {
      expect(count_in(body_of(source, start, end)), start).toBe(expected);
    }

    expect(pending).toContain("erase_contact_keys: boolean = true,");
    expect(
      body_of(
        pending,
        "export async function wipe_signed_out_account(",
        "export async function run_pending_sign_out(",
      ),
    ).toContain(
      "clear_signed_out_account_caches(account_id, { erase_contact_keys })",
    );
    expect(bridge).toContain("await remove_account(account.id);");
    expect(bridge).toContain(
      "await purge_all_local_data({ erase_contact_keys: true })",
    );
    expect(account_state).toContain(
      "await storage_remove_account(account_id, {",
    );
  });

  it("keeps them everywhere else", () => {
    expect(count_in(provider)).toBe(2);
    expect(count_in(pending)).toBe(1);
    expect(count_in(bridge)).toBe(1);
    expect(count_in(account_state)).toBe(0);
    expect(
      account_state.split("erase_contact_keys: !keeps_keys").length - 1,
    ).toBe(2);
  });

  it("keeps them when an account only leaves the shared list", () => {
    expect(provider).toContain(
      "await remove_account_handler(id, { keeps_keys: true })",
    );
    expect(provider).toContain("await logout({ keeps_keys: true });");
  });
});

describe("saved account list call sites", () => {
  const provider = read("use_auth_provider_state.ts");
  const account_state = read("use_auth_account_state.ts");

  it("shows an error instead of switching while the list cannot be read", () => {
    const body = body_of(
      provider,
      "const switch_to_account = useCallback(",
      "await storage_switch_account(",
    );

    expect(body).toContain("if (accounts_storage_unreadable()) {");
    expect(body).toContain('t("errors.saved_accounts_unavailable")');
  });

  it("keeps the stored list when the only readable account signs out", () => {
    const logout = body_of(
      provider,
      "const logout = useCallback(",
      "const logout_all_handler",
    );

    expect(logout).toContain("keeps_saved_list");
    expect(logout).toContain("survivor_id: other?.id ?? null");
    expect(logout).toContain(
      "if (!keeps_survivor && !keeps_saved_list) mark_explicit_sign_out();",
    );
  });

  it("asks for an account choice when the next account cannot resume", () => {
    const logout = body_of(
      provider,
      "const logout = useCallback(",
      "const logout_all_handler",
    );
    const resume = logout.indexOf("await resume_surviving_account(other)");
    const request = logout.indexOf("request_account_choice();");

    expect(logout).toContain(
      "pick_sign_out_survivor(state.accounts, current_id)",
    );
    expect(resume).toBeGreaterThan(0);
    expect(request).toBeGreaterThan(resume);
    expect(request).toBeLessThan(
      logout.indexOf("is_authenticated: false", resume),
    );
  });

  it("does not erase local data on a mismatch while the list cannot be read", () => {
    expect(
      account_state.indexOf("if (accounts_storage_unreadable()) {"),
    ).toBeGreaterThan(0);
    expect(
      account_state.indexOf("if (accounts_storage_unreadable()) {"),
    ).toBeLessThan(
      account_state.indexOf(
        "await purge_all_local_data({ keep_device_recovery: true })",
      ),
    );
  });
});

describe("account memory clearers", () => {
  it("drop the cached image proxy grant", () => {
    const stores = read("account_memory_stores.ts");

    expect(stores).toContain("() => reset_image_proxy_grant_state(),");
    expect(read("purge_local_data.ts")).toContain(
      "clear_account_memory_stores();",
    );
    expect(read("auth_helpers.ts")).toContain("clear_account_memory_stores();");
  });
});

describe("account session call sites", () => {
  const account_state = read("use_auth_account_state.ts");

  it("clears the stored data of the account whose session ended", () => {
    expect(account_state).not.toContain("clear_signed_out_account_caches()");
    expect(account_state).toContain(
      "await clear_signed_out_account_caches(affected.id);",
    );
    expect(account_state).toContain(
      "await clear_signed_out_account_caches(affected?.id ?? null);",
    );
  });

  it("finishes contact cleanup left from an earlier start", () => {
    const pending = account_state.indexOf("await finish_pending_sign_out()");
    const retry = account_state.indexOf(
      "await retry_pending_contact_cleanup()",
    );

    expect(pending).toBeGreaterThan(0);
    expect(retry).toBeGreaterThan(pending);
    expect(retry).toBeLessThan(
      account_state.indexOf("await initialize_accounts()", pending),
    );
  });

  it("finishes contact cleanup before each sign-in opens the vault", () => {
    const sign_ins = account_state.split(
      "await store_vault_in_memory(vault, passphrase, user.id)",
    );

    expect(sign_ins).toHaveLength(3);
    for (const before of sign_ins.slice(0, -1)) {
      expect(before.trimEnd()).toMatch(
        /await finish_contact_cleanup_before_sign_in\(user\.id\);\s*refuse_rolled_back_vault_with_notice\([^;]*\);\s*(?:key_step = prepare_sign_in_key_step\(user\.id, passphrase\);|const key_step = prepare_sign_in_key_step\(user\.id, passphrase\);\s*try \{)$/,
      );
    }
  });

  it("passes the reported recovery count with a session handed over", () => {
    expect(account_state).toContain(
      "await fetch_handoff_recovery_count(\n            handoff.user.id,\n            handoff.encrypted_vault,\n          )",
    );
  });
});

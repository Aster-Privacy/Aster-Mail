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

function read_source(name: string): string {
  return readFileSync(resolve(here, name), "utf8").replace(/\r\n/g, "\n");
}

function login_body(): string {
  const source = read_source("use_auth_account_state.ts");
  const start = source.indexOf("const login = useCallback(");
  const end = source.indexOf("const add_account = useCallback(", start);

  return source.slice(start, end > start ? end : undefined);
}

describe("shared mailbox sign-in on this device", () => {
  it("claims the shared sign-in before any await and hands it to the account list", () => {
    const body = login_body();
    const claim = body.indexOf(
      "const shared_sign_in = take_shared_sign_in(user.id);",
    );

    expect(claim).toBeGreaterThan(-1);
    expect(claim).toBeLessThan(body.indexOf("await "));
    expect(body).toContain("storage_add_account(user, shared_sign_in)");
  });

  it("fails closed when saving the shared account times out or errors", () => {
    const body = login_body();

    expect(body).toMatch(
      /if \(add_result\?\.withdrawn === true \|\| \(shared_sign_in && !persisted\)\) \{\n\s*await fail_shared_sign_in\(\);\n\s*throw new Error/,
    );
  });

  it("drops the vault, the session and the shared secret when it fails closed", () => {
    const body = login_body();
    const helper = body.slice(
      body.indexOf("const fail_shared_sign_in"),
      body.indexOf("resume_sibling_auto_sign_in();"),
    );

    expect(helper).toContain("clear_vault_from_memory();");
    expect(helper).toContain("api_client.clear_auth_data();");
    expect(helper).toMatch(
      /clear_shared_mailbox_session\(user\.id, \{\n\s*signed_in_as_shared: true,/,
    );
  });

  it("fails closed when a shared sign-in errors before the account is saved", () => {
    const body = login_body();
    const guarded = body.slice(
      body.indexOf("end_session_confirmation();"),
      body.indexOf("const add_result = await with_timeout("),
    );

    expect(guarded.indexOf("try {")).toBeLessThan(
      guarded.indexOf("store_vault_in_memory("),
    );
    expect(guarded).toMatch(
      /\} catch \(caught\) \{\n\s*if \(shared_sign_in\) await fail_shared_sign_in\(\);\n\n\s*throw caught;\n\s*\}\s*$/,
    );
  });

  it("never takes on a withdrawal for a mailbox this tab is signing into", () => {
    const source = read_source("use_auth_account_state.ts");
    const start = source.indexOf("const leave_withdrawn_session =");
    const listener = source.slice(
      start,
      source.indexOf("window.addEventListener(", start),
    );
    const skip = listener.indexOf(
      "if (is_signing_in_shared(account_id)) return;",
    );

    expect(skip).toBeGreaterThan(-1);
    expect(skip).toBeLessThan(
      listener.indexOf("adopt_shared_session(account_id)"),
    );
  });

  it("checks the withdrawal again before it opens the shared mailbox", () => {
    const body = login_body();
    const claim = body.indexOf(
      "if (shared_sign_in) begin_shared_sign_in(user.id, shared_sign_in.mark);",
    );
    const open = body.indexOf("set_state((prev) => {\n          const known");
    const recheck = body.indexOf(
      "if (withdrawn_since(user.id, shared_sign_in.mark)) {",
    );
    const handed_over = body.indexOf("open_account_ref.current = user.id;");
    const ended = body.indexOf("close_shared_sign_in();\n        }");

    expect(claim).toBeGreaterThan(-1);
    expect(recheck).toBeGreaterThan(
      body.indexOf("const add_result = await with_timeout("),
    );
    expect(recheck).toBeLessThan(handed_over);
    expect(handed_over).toBeLessThan(ended);
    expect(ended).toBeLessThan(open);
  });

  it("ends the sign-in before it withdraws its own shared session", () => {
    const body = login_body();
    const helper = body.slice(
      body.indexOf("const fail_shared_sign_in"),
      body.indexOf("resume_sibling_auto_sign_in();"),
    );

    expect(helper.indexOf("close_shared_sign_in();")).toBeGreaterThan(-1);
    expect(helper.indexOf("close_shared_sign_in();")).toBeLessThan(
      helper.indexOf("clear_shared_mailbox_session("),
    );
  });

  it("stops switching into a shared mailbox the account list refused", () => {
    const source = read_source("use_auth_provider_state.ts");

    expect(source).toContain(
      "switched = await storage_switch_account(target.id);",
    );
    expect(source).toMatch(
      /if \(shared_switch\) \{\n\s*try \{\n\s*if \(!switched\) throw new Error/,
    );
  });

  it("drops the queued token write of a shared sign-in that fails", () => {
    const body = login_body();
    const helper = body.slice(
      body.indexOf("const fail_shared_sign_in"),
      body.indexOf("resume_sibling_auto_sign_in();"),
    );

    expect(helper).toContain(
      "api_client.discard_account_token_writes(user.id);",
    );
  });

  it("ends the shared sign-in on every way out of the sign-in", () => {
    const body = login_body();
    const claim = body.indexOf(
      "if (shared_sign_in) begin_shared_sign_in(user.id, shared_sign_in.mark);",
    );
    const guarded = body.indexOf("try {", claim);

    expect(claim).toBeGreaterThan(-1);
    expect(guarded).toBeLessThan(body.indexOf("await ", claim));
    expect(body).toMatch(
      /\} finally \{\n\s*key_step\?\.release\(\);\n\s*close_shared_sign_in\(\);\n\s*\}\n\s*\},\n\s*\[t, backfill_user_profile\],/,
    );
  });
});

describe("switching into a shared mailbox", () => {
  function switch_flow(): string {
    const source = read_source("use_auth_provider_state.ts");
    const start = source.indexOf(
      'const shared_switch = target_kind === "shared";',
    );

    return source.slice(
      start,
      source.indexOf(
        "if ((stored_passphrase || target_pin_locked) && stored_vault) {",
        start,
      ),
    );
  }

  it("marks the mailbox as signing in before any network call", () => {
    const flow = switch_flow();
    const claim = flow.indexOf("? begin_shared_sign_in(target.id)");

    expect(claim).toBeGreaterThan(-1);
    expect(claim).toBeLessThan(flow.indexOf("await "));
    expect(claim).toBeLessThan(flow.indexOf("prepare_for_account_switch"));
    expect(claim).toBeLessThan(flow.indexOf("perform_shared_mailbox_login("));
  });

  it("ends the mark when the switch stops before or after the sign-in", () => {
    const flow = switch_flow();

    expect(flow).toMatch(
      /\} catch \(e\) \{\n\s*if \(shared_switch\) end_shared_sign_in\(target\.id, switch_mark\);\n\s*throw e;/,
    );
    expect(flow).toMatch(
      /\} finally \{\n\s*end_shared_sign_in\(target\.id, switch_mark\);\n\s*\}\n\s*\}\s*$/,
    );
  });

  it("drops the mailbox session and its queued tokens when the switch fails", () => {
    const flow = switch_flow();
    const login = flow.indexOf("await perform_shared_mailbox_login(");
    const handler = flow.indexOf("} catch (e) {", login);

    expect(login).toBeGreaterThan(-1);
    expect(handler).toBeGreaterThan(login);

    const failed = flow.slice(handler);
    const clear = failed.indexOf("api_client.clear_auth_data();");
    const discard = failed.indexOf(
      "api_client.discard_account_token_writes(target.id);",
    );
    const resume = failed.indexOf("set_is_adding_account(false);");
    const cookies = failed.indexOf("api_client.clear_session_cookies()");
    const leave = failed.indexOf("navigate(");

    expect(clear).toBeGreaterThan(-1);
    expect(discard).toBeGreaterThan(clear);
    expect(resume).toBeGreaterThan(discard);
    expect(cookies).toBeGreaterThan(-1);
    expect(cookies).toBeLessThan(leave);
  });
});

describe("signing in to a shared mailbox", () => {
  it("marks the mailbox as signing in before any network call and ends it in all cases", () => {
    const source = read_source("../../services/shared_mailbox_session.ts");
    const perform = source.slice(
      source.indexOf("export async function perform_shared_mailbox_login("),
      source.indexOf("export async function clear_shared_mailbox_session("),
    );
    const claim = perform.indexOf("begin_shared_sign_in(account_id, mark);");

    expect(claim).toBeGreaterThan(perform.indexOf("read_shared_session_mark("));
    expect(claim).toBeLessThan(perform.indexOf("await "));
    expect(claim).toBeLessThan(perform.indexOf("try {"));
    expect(perform).toMatch(
      /\} finally \{\n\s*end_shared_sign_in\(account_id, mark\);\n\s*\}\n\}/,
    );
  });
});

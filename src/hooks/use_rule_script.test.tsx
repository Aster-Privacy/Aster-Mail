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
import type { CreateRuleRequest, Rule } from "@/services/api/mail_rules";

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const api = vi.hoisted(() => ({
  get_rule_script: vi.fn(),
  save_rule_script: vi.fn(),
  delete_rule_script: vi.fn(),
  open_rule_script: vi.fn(),
  seal_rule_script: vi.fn(),
}));
const load_rules = vi.hoisted(() => vi.fn(async () => undefined));

vi.mock("@/services/api/mail_rule_script", () => ({
  ...api,
  RuleScriptTooLarge: class RuleScriptTooLarge extends Error {},
}));
vi.mock("@/stores/mail_rules_store", () => ({ load_rules }));

import { use_rule_script, type UseRuleScriptReturn } from "./use_rule_script";

import { RuleScriptTooLarge } from "@/services/api/mail_rule_script";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const STORED = {
  revision: "r1",
  encrypted_source: "sealed",
  source_nonce: "nonce",
  enabled: true,
  updated_at: "",
};
const TEXT = { source: "keep;", folders: {} };
const RULE = {
  name: "n",
  color: "indigo",
  enabled: true,
  match_mode: "all",
  conditions: [],
  actions: [{ type: "star" }],
} as unknown as CreateRuleRequest;

let root: Root;
let current: UseRuleScriptReturn;

function Probe() {
  current = use_rule_script();

  return null;
}

async function mount() {
  await act(async () => {
    root.render(<Probe />);
  });
}

describe("use_rule_script", () => {
  beforeEach(() => {
    Object.values(api).forEach((mock) => mock.mockReset());
    load_rules.mockClear();
    api.get_rule_script.mockResolvedValue({ data: { script: STORED } });
    api.open_rule_script.mockResolvedValue(TEXT);
    api.seal_rule_script.mockResolvedValue({
      encrypted_source: "new",
      source_nonce: "new nonce",
    });
    api.save_rule_script.mockResolvedValue({ data: { revision: "r2" } });
    root = createRoot(document.createElement("div"));
  });

  afterEach(() => {
    act(() => root.unmount());
  });

  it("loads the script with its text", async () => {
    await mount();
    expect(current.state).toEqual({
      status: "ready",
      script: { ...STORED, text: TEXT },
    });
  });

  it.each([
    [{ error: "x", code: "NOT_FOUND" }, "unavailable"],
    [{ error: "x", code: "UNKNOWN_ERROR", status: 405 }, "unavailable"],
    [{ error: "x", code: "UNKNOWN_ERROR", status: 400 }, "failed"],
    [{ error: "x", code: "NETWORK_ERROR" }, "failed"],
  ])("maps %o to %s", async (response, status) => {
    api.get_rule_script.mockResolvedValue(response);
    await mount();
    expect(current.state.status).toBe(status);
  });

  it("keeps the loaded script when a reload fails", async () => {
    await mount();
    api.get_rule_script.mockRejectedValue(new Error("offline"));
    await act(() => current.reload());
    expect(current.state.status).toBe("ready");
  });

  it("saves against the loaded revision and reloads", async () => {
    await mount();
    let outcome;

    await act(async () => {
      outcome = await current.save(TEXT, true, [RULE]);
    });
    expect(outcome).toBe("saved");
    expect(api.save_rule_script).toHaveBeenCalledWith({
      encrypted_source: "new",
      source_nonce: "new nonce",
      base_revision: "r1",
      enabled: true,
      rules: [RULE],
    });
    expect(load_rules).toHaveBeenCalledTimes(1);
    expect(api.get_rule_script).toHaveBeenCalledTimes(2);
  });

  it.each([
    [{ held: { hold_id: "h" }, data: {} }, "held", 2],
    [{ error: "x", server_code: "SCRIPT_CHANGED" }, "changed", 2],
    [{ error: "x", server_code: "PLAN_LIMIT_EXCEEDED" }, "plan_limit", 1],
    [{ error: "x", code: "RATE_LIMIT_EXCEEDED" }, "too_many_saves", 1],
    [{ error: "x" }, "failed", 1],
  ])("maps the answer %o to %s", async (response, expected, loads) => {
    api.save_rule_script.mockResolvedValue(response);
    await mount();
    let outcome;

    await act(async () => {
      outcome = await current.save(TEXT, true, [RULE]);
    });
    expect(outcome).toBe(expected);
    expect(api.get_rule_script).toHaveBeenCalledTimes(loads);
  });

  it("reports text that is too large", async () => {
    api.seal_rule_script.mockRejectedValue(new RuleScriptTooLarge());
    await mount();
    await act(async () => {
      expect(await current.save(TEXT, true, [RULE])).toBe("too_large");
    });
    expect(api.save_rule_script).not.toHaveBeenCalled();
  });

  it("turns off without opening the text and drops emptied rules", async () => {
    api.open_rule_script.mockResolvedValue(null);
    await mount();
    await act(async () => {
      await current.turn_off([
        { ...RULE, id: "a", from_script: true },
        { ...RULE, id: "b", actions: [], from_script: true },
      ] as unknown as Rule[]);
    });
    expect(api.save_rule_script).toHaveBeenCalledWith({
      encrypted_source: "sealed",
      source_nonce: "nonce",
      base_revision: "r1",
      enabled: false,
      rules: [{ ...RULE, enabled: false }],
    });
  });

  it("treats an already deleted script as deleted", async () => {
    api.delete_rule_script.mockResolvedValue({ error: "x", code: "NOT_FOUND" });
    await mount();
    api.get_rule_script.mockResolvedValue({ data: { script: null } });
    await act(async () => {
      expect(await current.remove()).toBe("saved");
    });
    expect(api.delete_rule_script).toHaveBeenCalledWith("r1");
    expect(current.state).toEqual({ status: "ready", script: null });
  });
});

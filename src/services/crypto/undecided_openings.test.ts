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

const h = vi.hoisted(() => ({
  undecided: false,
  vault: { identity_key: "first" } as Record<string, unknown> | null,
}));

vi.mock("./ratchet_plaintext_cache", () => ({
  read_cached_opening: vi.fn(async () => {
    return { undecided: h.undecided };
  }),
}));

vi.mock("./memory_key_store", () => ({
  get_vault_from_memory: () => h.vault,
  get_vault_owner_id: () => "tab_owner",
}));

const BINDING = { sender: "sender@example.com" } as never;

type Claims = typeof import("./opening_claims");

async function open_tab(): Promise<Claims> {
  vi.resetModules();

  return import("./opening_claims");
}

function stored_keys(): string[] {
  return Object.keys(localStorage).filter((key) =>
    key.startsWith("astermail_undecided_openings"),
  );
}

describe("undecided openings", () => {
  beforeEach(async () => {
    h.undecided = false;
    h.vault = { identity_key: "first" };
    localStorage.clear();
    vi.resetModules();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("keeps a replayed opening held after a reload", async () => {
    const first = await open_tab();

    await first.note_opening_claim("m1:dh:0", "replayed");

    expect(first.is_undecided_opening("m1:dh:0")).toBe(true);

    vi.resetModules();

    const reloaded = await import("./undecided_openings");

    expect(await reloaded.opening_undecided("m1:dh:0", BINDING)).toBe(true);
    expect(await reloaded.opening_undecided("m2:dh:0", BINDING)).toBe(false);
  });

  it("stores only digests of the opening keys", async () => {
    await (await open_tab()).note_opening_claim("m1:dh:0", "unknown", "s:e");

    const stored = stored_keys()
      .map((key) => localStorage.getItem(key) ?? "")
      .join("");

    expect(stored).not.toContain("m1:dh:0");
    expect(stored).not.toContain("s:e");
    expect(stored.length).toBeGreaterThan(0);
  });

  it("releases a settled opening", async () => {
    const { opening_undecided } = await import("./undecided_openings");

    expect(await opening_undecided("m4:dh:0", BINDING)).toBe(false);

    h.undecided = true;

    expect(await opening_undecided("m4:dh:0", BINDING)).toBe(true);
  });

  it("keeps at most the newest distinct openings", { timeout: 60000 }, async () => {
    const claims = await open_tab();

    for (let index = 0; index <= 2048; index++) {
      await claims.note_opening_claim(`k${index}`, "disputed");
    }

    expect(claims.is_undecided_opening("k0")).toBe(false);
    expect(claims.is_undecided_opening("k2048")).toBe(true);

    const reloaded = await open_tab();

    expect(reloaded.is_undecided_opening("k0")).toBe(false);
    expect(reloaded.is_undecided_opening("k1")).toBe(true);
  });

  it("merges openings that two tabs note", async () => {
    const tab_a = await open_tab();
    const tab_b = await open_tab();

    expect(tab_a.is_undecided_opening("x")).toBe(false);
    expect(tab_b.is_undecided_opening("x")).toBe(false);

    await tab_a.note_opening_claim("x", "replayed");
    await tab_b.note_opening_claim("y", "unknown");

    const reloaded = await open_tab();

    expect(reloaded.is_undecided_opening("x")).toBe(true);
    expect(reloaded.is_undecided_opening("y")).toBe(true);
  });

  it("merges two tabs under a shared lock", async () => {
    let chain: Promise<unknown> = Promise.resolve();
    const names: string[] = [];

    vi.stubGlobal("navigator", {
      locks: {
        request: (name: string, run: () => unknown) => {
          names.push(name);

          const next = chain.then(run);

          chain = next.catch(() => undefined);

          return next;
        },
      },
    });

    const tab_a = await open_tab();
    const tab_b = await open_tab();

    tab_b.is_undecided_opening("x");

    await Promise.all([
      tab_a.note_opening_claim("x", "replayed"),
      tab_b.note_opening_claim("y", "disputed"),
    ]);

    const reloaded = await open_tab();

    expect(names.length).toBe(2);
    expect(new Set(names).size).toBe(1);
    expect(reloaded.is_undecided_opening("x")).toBe(true);
    expect(reloaded.is_undecided_opening("y")).toBe(true);
  });

  it("picks up another tab's openings from a storage event", async () => {
    const tab_a = await open_tab();
    const tab_b = await open_tab();

    tab_b.is_undecided_opening("x");
    await tab_a.note_opening_claim("x", "replayed");

    const [key] = stored_keys();

    tab_b.absorb_undecided_store(key);

    expect(tab_b.is_undecided_opening("x")).toBe(true);
  });

  it(
    "keeps other openings when one opening is replayed many times",
    { timeout: 60000 },
    async () => {
    const claims = await open_tab();

    await claims.note_opening_claim("target", "replayed", "other:e1");
    await claims.note_opening_claim("first_copy", "replayed", "sender:e2");

    for (let index = 0; index < 2100; index++) {
      await claims.note_opening_claim(`copy${index}`, "replayed", "sender:e2");
    }

    const reloaded = await open_tab();

    expect(reloaded.is_undecided_opening("target")).toBe(true);
    expect(reloaded.is_undecided_opening("first_copy")).toBe(true);
    expect(reloaded.is_undecided_opening("copy2099")).toBe(true);
  });

  it("keeps each account's openings apart", async () => {
    const claims = await open_tab();

    await claims.note_opening_claim("x", "replayed");

    h.vault = { identity_key: "second" };

    expect(claims.is_undecided_opening("x")).toBe(false);

    h.vault = { identity_key: "first" };

    expect(claims.is_undecided_opening("x")).toBe(true);
    expect(localStorage.getItem("astermail_undecided_openings")).toBeNull();
  });

  it("carries the shared pre-upgrade openings into every account", async () => {
    h.vault = { identity_key: "earlier" };
    const seeding = await open_tab();

    await seeding.note_opening_claim("old", "replayed");

    const scoped = stored_keys();

    expect(scoped).toHaveLength(1);
    localStorage.setItem(
      "astermail_undecided_openings",
      localStorage.getItem(scoped[0])!,
    );
    localStorage.removeItem(scoped[0]);

    h.vault = { identity_key: "first" };
    const claims = await open_tab();

    expect(claims.is_undecided_opening("old")).toBe(true);

    h.vault = { identity_key: "second" };

    expect(claims.is_undecided_opening("old")).toBe(true);
  });

  it("clears the current account's openings", async () => {
    const claims = await open_tab();

    await claims.note_opening_claim("x", "replayed");
    claims.clear_undecided_openings();

    expect(claims.is_undecided_opening("x")).toBe(false);
    expect(stored_keys()).toEqual([]);
  });

  it("clears every account's openings", async () => {
    const claims = await open_tab();

    await claims.note_opening_claim("x", "replayed");
    h.vault = { identity_key: "second" };
    await claims.note_opening_claim("y", "replayed");
    localStorage.setItem("astermail_undecided_openings", "[]");

    claims.clear_all_undecided_openings();

    expect(stored_keys()).toEqual([]);
    expect(claims.is_undecided_opening("y")).toBe(false);
  });
});

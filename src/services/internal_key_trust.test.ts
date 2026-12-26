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
import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  coverage: [] as Array<{
    missing: string[];
    downgraded: string[];
    untrusted: string[];
    unverified: string[];
    unreadable: string[];
  }>,
  check_calls: 0,
  trusted: [] as string[],
  shown: [] as unknown[],
  fingerprints: [] as Array<{
    kind: "account" | "identity";
    prior_fingerprint: string;
    new_fingerprint: string;
  }>,
  fail_describe: false,
  fail_trust: false,
  prompts: [] as unknown[][],
  answer: true,
  pq_prompts: [] as string[][],
  retired: new Set<string>(),
  undated: new Set<string>(),
  refused: new Set<string>(),
  unsaved: new Set<string>(),
}));

vi.mock("@/services/send_queue_encryption", () => ({
  check_post_quantum_status: vi.fn(async () => {
    const next = h.coverage[Math.min(h.check_calls, h.coverage.length - 1)];

    h.check_calls += 1;

    return next;
  }),
}));

function shown_keys(email: string) {
  return {
    pin_id: email,
    binding: null,
    scoped: false,
    owner_public_key: `owner-of-${email}`,
  };
}

vi.mock("@/services/crypto/recipient_identity_check", () => ({
  describe_recipient_identity_change: vi.fn(async (email: string) => {
    if (h.fail_describe) throw new Error("lookup failed");

    return {
      email,
      prior_fingerprint: "aaaa",
      new_fingerprint: "bbbb",
      fingerprints: h.fingerprints,
      keys: shown_keys(email),
      ...(h.retired.has(email) ? { retired: true } : {}),
      ...(h.undated.has(email) ? { undated: true } : {}),
    };
  }),
  trust_recipient_identity: vi.fn(async (email: string, shown?: unknown) => {
    if (h.fail_trust) throw new Error("store unavailable");

    if (h.refused.has(email)) return "retired";
    if (h.unsaved.has(email)) return null;

    h.trusted.push(email);
    h.shown.push(shown);

    return "trusted";
  }),
}));

vi.mock("@/services/api/keys", () => ({
  acknowledge_external_key_fingerprint_change: vi.fn(),
  discover_external_keys_batch: vi.fn(),
  is_internal_email: () => true,
}));

vi.mock("@/services/crypto/ratchet_identity_pin", () => ({
  accept_missing_recipient_key: vi.fn(),
  check_owner_key_pin: vi.fn(),
  find_saved_recipient_key: vi.fn(),
  lookup_saved_key: vi.fn(),
  owner_key_fingerprint: vi.fn(),
  replace_owner_key_pin: vi.fn(),
  restore_missing_key_check: vi.fn(),
}));

import {
  confirm_internal_key_trust,
  confirm_unconfirmed_keys,
  set_key_trust_prompt_handler,
} from "@/services/key_trust_consent";
import {
  ensure_post_quantum_consent,
  set_post_quantum_prompt_handler,
} from "@/services/post_quantum_consent";

function coverage(
  partial: Partial<(typeof h.coverage)[number]> = {},
): (typeof h.coverage)[number] {
  return {
    missing: [],
    downgraded: [],
    untrusted: [],
    unverified: [],
    unreadable: [],
    ...partial,
  };
}

beforeEach(() => {
  h.coverage = [];
  h.check_calls = 0;
  h.trusted = [];
  h.shown = [];
  h.fingerprints = [];
  h.fail_describe = false;
  h.fail_trust = false;
  h.prompts = [];
  h.answer = true;
  h.pq_prompts = [];
  h.retired = new Set();
  h.undated = new Set();
  h.refused = new Set();
  h.unsaved = new Set();
  set_key_trust_prompt_handler(async (changes) => {
    h.prompts.push(changes);

    return h.answer;
  });
  set_post_quantum_prompt_handler(async (recipients) => {
    h.pq_prompts.push(recipients);

    return true;
  });
});

describe("ensure_post_quantum_consent", () => {
  it("asks to trust a changed key and sends once the user trusts it", async () => {
    h.coverage = [
      coverage({ untrusted: ["bob@astermail.org"] }),
      coverage(),
    ];

    await expect(
      ensure_post_quantum_consent(["bob@astermail.org"], "me@astermail.org"),
    ).resolves.toEqual({ proceed: true, post_quantum_grant: undefined });
    expect(h.prompts).toHaveLength(1);
    expect(h.prompts[0]).toEqual([
      expect.objectContaining({
        email: "bob@astermail.org",
        prior_fingerprint: "aaaa",
        new_fingerprint: "bbbb",
      }),
    ]);
    expect(h.trusted).toEqual(["bob@astermail.org"]);
  });

  it("asks about a key that can't be read on this device", async () => {
    h.coverage = [
      coverage({ unreadable: ["bob@astermail.org"] }),
      coverage(),
    ];

    const consent = await ensure_post_quantum_consent(
      ["bob@astermail.org"],
      "me@astermail.org",
    );

    expect(consent.proceed).toBe(true);
    expect(h.prompts[0]).toEqual([
      expect.objectContaining({ unreadable: true }),
    ]);
  });

  it("marks the sender's own address so the prompt explains it", async () => {
    h.coverage = [
      coverage({ untrusted: ["me@astermail.org"] }),
      coverage(),
    ];

    await ensure_post_quantum_consent(["bob@astermail.org"], "m.e@astermail.org");

    expect(h.prompts[0]).toEqual([expect.objectContaining({ own: true })]);
  });

  it("does not call a dotted address on another domain the sender's own", async () => {
    h.coverage = [
      coverage({ untrusted: ["j.doe@custom.example"] }),
      coverage(),
    ];

    await ensure_post_quantum_consent(
      ["bob@astermail.org"],
      "jdoe@custom.example",
    );

    expect(h.prompts[0]).toEqual([
      expect.not.objectContaining({ own: true }),
    ]);
  });

  it("stops quietly when the user cancels", async () => {
    h.answer = false;
    h.coverage = [coverage({ untrusted: ["bob@astermail.org"] })];

    await expect(
      ensure_post_quantum_consent(["bob@astermail.org"], "me@astermail.org"),
    ).resolves.toEqual({
      proceed: false,
      declined_block: "errors.recipient_key_untrusted",
    });
    expect(h.trusted).toEqual([]);
  });

  it("blocks with the key message when no prompt can be shown", async () => {
    set_key_trust_prompt_handler(null);
    h.coverage = [coverage({ untrusted: ["bob@astermail.org"] })];

    await expect(
      ensure_post_quantum_consent(["bob@astermail.org"], "me@astermail.org"),
    ).resolves.toEqual({
      proceed: false,
      post_quantum_grant: undefined,
      blocked_by: "errors.recipient_key_untrusted",
    });
  });

  it("blocks when the key is still untrusted after the user trusts it", async () => {
    h.coverage = [coverage({ untrusted: ["bob@astermail.org"] })];

    const consent = await ensure_post_quantum_consent(
      ["bob@astermail.org"],
      "me@astermail.org",
    );

    expect(consent).toEqual({
      proceed: false,
      post_quantum_grant: undefined,
      blocked_by: "errors.recipient_key_untrusted",
    });
    expect(h.prompts).toHaveLength(1);
  });

  it("reports a failed check when the new key can't be saved", async () => {
    h.fail_trust = true;
    h.coverage = [coverage({ untrusted: ["bob@astermail.org"] })];

    await expect(
      ensure_post_quantum_consent(["bob@astermail.org"], "me@astermail.org"),
    ).resolves.toEqual({
      proceed: false,
      post_quantum_grant: undefined,
      blocked_by: "errors.key_trust_check_failed",
    });
  });

  it("still asks about post-quantum coverage after the key is trusted", async () => {
    h.coverage = [
      coverage({ untrusted: ["bob@astermail.org"] }),
      coverage({ missing: ["bob@astermail.org"] }),
    ];

    const consent = await ensure_post_quantum_consent(
      ["bob@astermail.org"],
      "me@astermail.org",
    );

    expect(consent).toEqual({
      proceed: true,
      post_quantum_grant: expect.objectContaining({
        recipients: ["bob@astermail.org"],
      }),
    });
    expect(h.pq_prompts).toEqual([["bob@astermail.org"]]);
  });
});

describe("confirm_internal_key_trust", () => {
  it("never offers or trusts a key that was already replaced", async () => {
    h.retired.add("bob@astermail.org");

    await expect(
      confirm_internal_key_trust([], ["bob@astermail.org"]),
    ).resolves.toBe("declined");
    expect(h.prompts).toHaveLength(0);
    expect(h.trusted).toEqual([]);
  });

  it("offers only the keys that were never replaced and still blocks", async () => {
    h.retired.add("bob@astermail.org");

    await expect(
      confirm_internal_key_trust(["bob@astermail.org", "carol@astermail.org"]),
    ).resolves.toBe("declined");
    expect(h.prompts).toHaveLength(1);
    expect(h.prompts[0]).toEqual([
      expect.objectContaining({ email: "carol@astermail.org" }),
    ]);
    expect(h.trusted).toEqual(["carol@astermail.org"]);
  });

  it("blocks when saving the key is refused as replaced", async () => {
    h.refused.add("bob@astermail.org");

    await expect(
      confirm_internal_key_trust(["bob@astermail.org"]),
    ).resolves.toBe("declined");
    expect(h.trusted).toEqual([]);
  });

  it("tells the prompt when a key has no signing time and still trusts it", async () => {
    h.undated.add("bob@astermail.org");

    await expect(
      confirm_internal_key_trust(["bob@astermail.org"]),
    ).resolves.toBe("trusted");
    expect(h.prompts[0]).toEqual([
      expect.objectContaining({ email: "bob@astermail.org", undated: true }),
    ]);
    expect(h.trusted).toEqual(["bob@astermail.org"]);
  });

  it("asks once for every address and trusts each", async () => {
    await expect(
      confirm_internal_key_trust(
        ["Bob@astermail.org", "bob@astermail.org"],
        ["carol@astermail.org"],
      ),
    ).resolves.toBe("trusted");
    expect(h.prompts).toHaveLength(1);
    expect(h.trusted).toEqual(["bob@astermail.org", "carol@astermail.org"]);
  });

  it("saves exactly the keys the prompt showed", async () => {
    await expect(
      confirm_internal_key_trust(["bob@astermail.org"]),
    ).resolves.toBe("trusted");
    expect(h.prompts[0]).toEqual([
      expect.objectContaining({ keys: shown_keys("bob@astermail.org") }),
    ]);
    expect(h.shown).toEqual([shown_keys("bob@astermail.org")]);
  });

  it("shows both fingerprints when both keys changed", async () => {
    h.fingerprints = [
      { kind: "account", prior_fingerprint: "aaaa", new_fingerprint: "bbbb" },
      { kind: "identity", prior_fingerprint: "cccc", new_fingerprint: "dddd" },
    ];

    await confirm_internal_key_trust(["bob@astermail.org"]);

    expect(h.prompts[0]).toEqual([
      expect.objectContaining({ fingerprints: h.fingerprints }),
    ]);
  });

  it("trusts nothing when the shown keys could not be read", async () => {
    h.fail_describe = true;

    await expect(
      confirm_internal_key_trust(["bob@astermail.org"]),
    ).rejects.toThrow();
    expect(h.prompts).toHaveLength(1);
    expect(h.trusted).toEqual([]);
  });

  it("blocks when the key could not be saved", async () => {
    h.unsaved.add("bob@astermail.org");

    await expect(
      confirm_internal_key_trust(["bob@astermail.org"]),
    ).rejects.toThrow();
    await expect(confirm_unconfirmed_keys(["bob@astermail.org"])).rejects.toThrow();
  });

  it("does nothing when there is nothing to confirm", async () => {
    await expect(confirm_internal_key_trust([], [])).resolves.toBe("trusted");
    expect(h.prompts).toEqual([]);
  });
});

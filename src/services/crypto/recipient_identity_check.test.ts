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
import { describe, it, expect, beforeEach, vi } from "vitest";

const h = vi.hoisted(() => ({
  change: null as unknown,
  pinned: null as string | null,
  pinned_owner: null as string | null,
  identity_unreviewed: false,
  owner_unreviewed: false,
  flagged: false,
  pin_health: "settled" as "settled" | "conflict" | "unreadable",
  identity: null as {
    kem_identity_key: string;
    signed_prekey?: string;
    signed_prekey_signature?: string;
    pq_kem_public_key?: string | null;
  } | null,
  owner_key: null as string | null,
  owner_miss: {} as Record<string, unknown>,
  fetch_calls: [] as Array<[string, string | undefined]>,
  owner_calls: [] as Array<[string, string]>,
  trusted: [] as Array<[string, string | null, string | null, unknown]>,
  bundle: null as Record<string, unknown> | null,
  fail_bundle_fetch: false,
  verdict: "verified" as string,
  verify_calls: [] as unknown[][],
  accepted: false,
  retired: [] as string[],
}));

vi.mock("@/services/crypto/key_manager_pgp", () => ({
  verify_ratchet_prekey_bundle_detailed: vi.fn(async (...args: unknown[]) => {
    h.verify_calls.push(args);

    return {
      verdict: h.verdict,
      format: "v2",
      strict: h.verdict === "verified",
    };
  }),
}));

vi.mock("@/services/crypto/key_manager_core", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/key_manager_core")
  >()),
  base64_to_array: (value: string) => new TextEncoder().encode(value),
  compute_hash: async (bytes: Uint8Array) => new TextDecoder().decode(bytes),
}));

vi.mock("@/services/crypto/ratchet_prekey_bundle", () => ({
  fetch_ratchet_identity: vi.fn(async (username: string, email?: string) => {
    h.fetch_calls.push([username, email]);

    return h.identity;
  }),
  fetch_prekey_bundle: vi.fn(async () => {
    if (h.fail_bundle_fetch) throw new Error("network unavailable");

    return h.bundle;
  }),
}));

vi.mock("@/services/api/keys", () => ({
  get_recipient_public_key: vi.fn(async (username: string, email: string) => {
    h.owner_calls.push([username, email]);

    return h.owner_key
      ? { data: { public_key: h.owner_key } }
      : { error: "x", ...h.owner_miss };
  }),
}));

vi.mock("@/services/crypto/ratchet_identity_pin", () => ({
  read_recipient_pins: vi.fn(async () => ({
    health: h.pin_health,
    identity_fingerprint: h.pinned,
    owner_fingerprint: h.pinned_owner,
    identity_unreviewed: h.identity_unreviewed,
    owner_unreviewed: h.owner_unreviewed,
    flagged: h.flagged,
    change: h.change,
    retired: h.retired,
  })),
  is_recipient_bundle_accepted: vi.fn(async () => h.accepted),
  owner_key_fingerprint: vi.fn(async (armored: string) => `fp:${armored}`),
  trust_recipient_keys: vi.fn(
    async (
      pin_id: string,
      kem: string | null,
      owner: string | null,
      accepted_bundle: unknown = null,
    ) => {
      h.trusted.push([pin_id, kem, owner, accepted_bundle]);
    },
  ),
}));

import {
  describe_recipient_identity_change,
  get_recipient_identity_status,
  RecipientKeysChangedError,
  trust_recipient_identity,
} from "@/services/crypto/recipient_identity_check";
import { KeyPinUnavailableError } from "@/services/crypto/ratchet_types";

function published_identity(kem_identity_key: string) {
  return {
    kem_identity_key,
    signed_prekey: "spk",
    signed_prekey_signature: "sig",
    pq_kem_public_key: "pq",
  };
}

describe("get_recipient_identity_status", () => {
  beforeEach(() => {
    h.change = null;
    h.pinned = null;
    h.pinned_owner = null;
    h.identity_unreviewed = false;
    h.owner_unreviewed = false;
    h.flagged = false;
    h.pin_health = "settled";
    h.identity = null;
    h.owner_key = null;
    h.owner_miss = { code: "NOT_FOUND", status: 404 };
    h.fetch_calls = [];
    h.owner_calls = [];
    h.trusted = [];
    h.bundle = null;
    h.fail_bundle_fetch = false;
    h.verdict = "verified";
    h.verify_calls = [];
    h.accepted = false;
    h.retired = [];
  });

  it("reports a published key that was already replaced as retired", async () => {
    h.pinned = "key-two";
    h.retired = ["key-one"];
    h.flagged = true;
    h.identity = { kem_identity_key: "key-one" };

    expect(await get_recipient_identity_status("Alice@astermail.org")).toBe(
      "retired",
    );
  });

  it("does not call a never-replaced new key retired", async () => {
    h.pinned = "key-two";
    h.retired = ["key-one"];
    h.identity = { kem_identity_key: "key-three" };

    expect(await get_recipient_identity_status("Alice@astermail.org")).toBe(
      "rotated",
    );
  });

  it("reports a recorded key change as rotated without a network request", async () => {
    h.change = { previous_fingerprint: "a", fingerprint: "b", changed_at: 1 };

    expect(await get_recipient_identity_status("Alice@astermail.org")).toBe(
      "rotated",
    );
    expect(h.fetch_calls).toHaveLength(0);
    expect(h.owner_calls).toHaveLength(0);
  });

  it("skips recipients you have never exchanged keys with", async () => {
    expect(await get_recipient_identity_status("bob@astermail.org")).toBe(
      "unchanged",
    );
    expect(h.fetch_calls).toHaveLength(0);
  });

  it("reports a rotation when the published key differs from the pin", async () => {
    h.pinned = "key-one";
    h.identity = { kem_identity_key: "key-two" };

    expect(await get_recipient_identity_status("Alice@astermail.org")).toBe(
      "rotated",
    );
    expect(h.fetch_calls).toEqual([["alice", "alice@astermail.org"]]);
  });

  it("stays quiet when the published key matches the pin", async () => {
    h.pinned = "key-one";
    h.identity = { kem_identity_key: "key-one" };

    expect(await get_recipient_identity_status("alice@astermail.org")).toBe(
      "unchanged",
    );
  });

  it("stays quiet when the published key cannot be fetched", async () => {
    h.pinned = "key-one";

    expect(await get_recipient_identity_status("alice@astermail.org")).toBe(
      "unchanged",
    );
  });

  it("reports untrusted when the owner key differs from its pin", async () => {
    h.pinned_owner = "fp:old";
    h.owner_key = "new";

    expect(await get_recipient_identity_status("alice@astermail.org")).toBe(
      "untrusted",
    );
    expect(h.owner_calls).toEqual([["alice", "alice@astermail.org"]]);
  });

  it("reports untrusted when a stored pin cannot be read", async () => {
    h.pin_health = "unreadable";
    h.owner_key = "new";

    expect(await get_recipient_identity_status("alice@astermail.org")).toBe(
      "untrusted",
    );
  });

  it("reports untrusted when address variants hold different pins", async () => {
    h.pin_health = "conflict";

    expect(await get_recipient_identity_status("alice@astermail.org")).toBe(
      "untrusted",
    );
  });

  it("trusts the current keys over a pin that cannot be read", async () => {
    h.pin_health = "unreadable";
    h.owner_key = "new";

    await trust_recipient_identity(
      "alice@astermail.org",
      (await describe_recipient_identity_change("alice@astermail.org")).keys,
    );

    expect(h.trusted).toHaveLength(1);
    expect(h.trusted[0][2]).toBe("new");
  });

  it("reports untrusted when a send refused the recipient's key", async () => {
    h.flagged = true;

    expect(await get_recipient_identity_status("alice@astermail.org")).toBe(
      "untrusted",
    );
  });

  it("re-pins the current keys only for an untrusted recipient", async () => {
    h.pinned = "key-one";
    h.identity = published_identity("key-two");
    h.pinned_owner = "fp:old";
    h.owner_key = "new";

    await trust_recipient_identity(
      "Alice@astermail.org",
      (await describe_recipient_identity_change("Alice@astermail.org")).keys,
    );

    expect(h.trusted).toEqual([
      ["alice@astermail.org", "key-two", "new", published_identity("key-two")],
    ]);
  });

  it("records the published bundle the user accepted", async () => {
    h.flagged = true;
    h.pinned_owner = "fp:new";
    h.owner_key = "new";
    h.bundle = {
      kem_identity_key: "key-two",
      signed_prekey: "spk",
      signed_prekey_signature: "sig",
    };

    await trust_recipient_identity(
      "alice@astermail.org",
      (await describe_recipient_identity_change("alice@astermail.org")).keys,
    );

    expect(h.trusted).toEqual([
      ["alice@astermail.org", "key-two", "new", h.bundle],
    ]);
  });

  it("still re-pins when the published bundle cannot be fetched", async () => {
    h.flagged = true;
    h.pinned_owner = "fp:new";
    h.owner_key = "new";
    h.fail_bundle_fetch = true;

    await trust_recipient_identity(
      "alice@astermail.org",
      (await describe_recipient_identity_change("alice@astermail.org")).keys,
    );

    expect(h.trusted).toEqual([["alice@astermail.org", null, "new", null]]);
  });

  it("re-pins the published keys whenever the user chooses to trust them", async () => {
    h.pinned = "key-one";
    h.identity = published_identity("key-one");

    await trust_recipient_identity(
      "alice@astermail.org",
      (await describe_recipient_identity_change("alice@astermail.org")).keys,
    );

    expect(h.trusted).toEqual([
      ["alice@astermail.org", "key-one", null, published_identity("key-one")],
    ]);
  });

  it("fails instead of silently doing nothing when no key can be fetched", async () => {
    h.flagged = true;

    await expect(
      trust_recipient_identity(
        "alice@astermail.org",
        (await describe_recipient_identity_change("alice@astermail.org")).keys,
      ),
    ).rejects.toBeInstanceOf(KeyPinUnavailableError);
    expect(h.trusted).toEqual([]);
  });
  it("reports untrusted when the published bundle does not verify against the owner key", async () => {
    h.pinned_owner = "fp:owner";
    h.owner_key = "owner";
    h.identity = published_identity("key-one");
    h.verdict = "tampered";

    expect(await get_recipient_identity_status("alice@astermail.org")).toBe(
      "untrusted",
    );
    expect(h.verify_calls).toEqual([["sig", "key-one", "spk", "owner", "pq"]]);
  });

  it("stays quiet for an unverifiable bundle the user already accepted", async () => {
    h.pinned_owner = "fp:owner";
    h.owner_key = "owner";
    h.identity = published_identity("key-one");
    h.verdict = "tampered";
    h.accepted = true;

    expect(await get_recipient_identity_status("alice@astermail.org")).toBe(
      "unchanged",
    );
  });

  it("treats a bundle the owner key did not sign as untrusted", async () => {
    h.pinned_owner = "fp:owner";
    h.owner_key = "owner";
    h.identity = published_identity("key-one");
    h.verdict = "legacy";
    h.accepted = false;

    expect(await get_recipient_identity_status("alice@astermail.org")).toBe(
      "untrusted",
    );
  });

  it("does not treat an unknown signer as untrusted", async () => {
    h.pinned = "key-one";
    h.identity = published_identity("key-one");
    h.verdict = "unknown";

    expect(await get_recipient_identity_status("alice@astermail.org")).toBe(
      "unchanged",
    );
  });

  it("reports untrusted when a pinned owner key is no longer served", async () => {
    h.pinned = "key-one";
    h.pinned_owner = "fp:owner";
    h.identity = published_identity("key-one");
    h.verdict = "unknown";

    expect(await get_recipient_identity_status("alice@astermail.org")).toBe(
      "untrusted",
    );
  });

  it("reports untrusted when a pinned owner key is withheld and the bundle is gone", async () => {
    h.pinned_owner = "fp:owner";

    expect(await get_recipient_identity_status("alice@astermail.org")).toBe(
      "untrusted",
    );
  });

  it.each([
    ["a server error", { status: 503 }],
    ["a timeout", { code: "TIMEOUT_ERROR" }],
    ["a dropped connection", { code: "NETWORK_ERROR" }],
  ])(
    "does not report untrusted when the owner key lookup fails with %s",
    async (_label, miss) => {
      h.pinned = "key-one";
      h.pinned_owner = "fp:owner";
      h.identity = published_identity("key-one");
      h.verdict = "unknown";
      h.owner_miss = miss;

      expect(await get_recipient_identity_status("alice@astermail.org")).toBe(
        "unchanged",
      );
    },
  );

  it.each([
    ["a server error", { status: 503 }],
    ["a timeout", { code: "TIMEOUT_ERROR" }],
    ["rate limiting", { status: 429 }],
  ])(
    "never calls a swapped key rotated when the owner key lookup fails with %s",
    async (_label, miss) => {
      h.pinned = "key-one";
      h.pinned_owner = "fp:owner";
      h.identity = published_identity("key-two");
      h.verdict = "unknown";
      h.owner_miss = miss;

      expect(await get_recipient_identity_status("alice@astermail.org")).toBe(
        "untrusted",
      );
    },
  );

  it("does not look up the bundle of a recipient you never sent to", async () => {
    h.identity = published_identity("key-one");
    h.verdict = "tampered";

    expect(await get_recipient_identity_status("alice@astermail.org")).toBe(
      "unchanged",
    );
    expect(h.fetch_calls).toHaveLength(0);
    expect(h.verify_calls).toHaveLength(0);
  });

  it("offers and records trust for an alias recipient whose bundle does not verify", async () => {
    h.pinned_owner = "fp:owner";
    h.owner_key = "owner";
    h.identity = published_identity("key-one");
    h.verdict = "tampered";
    h.bundle = { ...published_identity("key-one"), one_time_prekey: "otk" };

    expect(
      await get_recipient_identity_status(" Tej-Berlin@astermail.org "),
    ).toBe("untrusted");
    expect(h.fetch_calls).toEqual([["tej-berlin", "tej-berlin@astermail.org"]]);
    expect(h.owner_calls).toEqual([["tej-berlin", "tej-berlin@astermail.org"]]);

    await trust_recipient_identity(
      "Tej-Berlin@astermail.org",
      (await describe_recipient_identity_change("Tej-Berlin@astermail.org"))
        .keys,
    );

    expect(h.trusted).toEqual([
      ["tej-berlin@astermail.org", "key-one", "owner", h.bundle],
    ]);
  });

  it("records the published identity when the bundle cannot be fetched", async () => {
    h.pinned_owner = "fp:owner";
    h.owner_key = "owner";
    h.identity = published_identity("key-one");
    h.verdict = "tampered";
    h.fail_bundle_fetch = true;

    await trust_recipient_identity(
      "alice@astermail.org",
      (await describe_recipient_identity_change("alice@astermail.org")).keys,
    );

    expect(h.trusted).toEqual([
      [
        "alice@astermail.org",
        "key-one",
        "owner",
        published_identity("key-one"),
      ],
    ]);
  });
});

describe("describe_recipient_identity_change", () => {
  beforeEach(() => {
    h.pinned = null;
    h.pinned_owner = null;
    h.identity = null;
    h.owner_key = null;
    h.owner_miss = { code: "NOT_FOUND", status: 404 };
    h.flagged = false;
    h.pin_health = "settled";
    h.bundle = null;
    h.fail_bundle_fetch = false;
    h.trusted = [];
    h.retired = [];
    h.identity_unreviewed = false;
    h.owner_unreviewed = false;
  });

  it("marks a change back to a replaced key as retired", async () => {
    h.pinned = "cd";
    h.retired = ["ab"];
    h.identity = published_identity("ab");

    await expect(
      describe_recipient_identity_change("alice@astermail.org"),
    ).resolves.toMatchObject({ retired: true });
  });

  it("does not mark a change to a never-replaced key as retired", async () => {
    h.pinned = "cd";
    h.retired = ["ab"];
    h.identity = published_identity("ef");

    const change = await describe_recipient_identity_change(
      "alice@astermail.org",
    );

    expect(change.retired).toBeUndefined();
  });

  it("reports the old and new owner key fingerprints", async () => {
    h.pinned_owner = "fp:old";
    h.owner_key = "new";

    await expect(
      describe_recipient_identity_change("Alice@astermail.org"),
    ).resolves.toEqual({
      email: "alice@astermail.org",
      prior_fingerprint: "fp:old",
      new_fingerprint: "fp:new",
      fingerprints: [
        {
          kind: "account",
          prior_fingerprint: "fp:old",
          new_fingerprint: "fp:new",
        },
      ],
      keys: {
        pin_id: "alice@astermail.org",
        binding: null,
        scoped: false,
        owner_public_key: "new",
        signature: "missing",
        unsigned: true,
      },
      unsigned: true,
    });
  });

  it("reports both fingerprints when both keys changed", async () => {
    h.pinned_owner = "fp:old";
    h.owner_key = "new";
    h.pinned = "ab";
    h.identity = published_identity("cd");

    const change = await describe_recipient_identity_change(
      "alice@astermail.org",
    );

    expect(change.fingerprints).toEqual([
      {
        kind: "account",
        prior_fingerprint: "fp:old",
        new_fingerprint: "fp:new",
      },
      { kind: "identity", prior_fingerprint: "6162", new_fingerprint: "6364" },
    ]);
  });

  it("saves exactly the keys the prompt showed", async () => {
    h.pinned_owner = "fp:old";
    h.owner_key = "new";
    h.pinned = "ab";
    h.identity = published_identity("cd");

    const change = await describe_recipient_identity_change(
      "alice@astermail.org",
    );

    await trust_recipient_identity("alice@astermail.org", change.keys);

    expect(h.trusted).toEqual([
      ["alice@astermail.org", "cd", "new", published_identity("cd")],
    ]);
    expect(h.trusted[0]?.[1]).toBe(change.keys.binding?.kem_identity_key);
    expect(h.trusted[0]?.[2]).toBe(change.keys.owner_public_key);
  });

  it("refuses to trust when the keys changed after the prompt", async () => {
    h.pinned_owner = "fp:old";
    h.owner_key = "new";
    h.pinned = "ab";
    h.identity = published_identity("cd");

    const change = await describe_recipient_identity_change(
      "alice@astermail.org",
    );

    h.identity = published_identity("ef");

    await expect(
      trust_recipient_identity("alice@astermail.org", change.keys),
    ).rejects.toBeInstanceOf(RecipientKeysChangedError);

    h.identity = published_identity("cd");
    h.owner_key = "other";

    await expect(
      trust_recipient_identity("alice@astermail.org", change.keys),
    ).rejects.toBeInstanceOf(RecipientKeysChangedError);
    expect(h.trusted).toEqual([]);
  });

  it("refuses keys that were shown for another address", async () => {
    h.owner_key = "new";

    const change = await describe_recipient_identity_change(
      "alice@astermail.org",
    );

    await expect(
      trust_recipient_identity("bob@astermail.org", change.keys),
    ).rejects.toBeInstanceOf(RecipientKeysChangedError);
    expect(h.trusted).toEqual([]);
  });

  it("refuses to trust when the signed prekey or post-quantum key changed after the prompt", async () => {
    h.pinned_owner = "fp:old";
    h.owner_key = "new";
    h.pinned = "ab";
    h.identity = published_identity("cd");

    const change = await describe_recipient_identity_change(
      "alice@astermail.org",
    );

    h.identity = { ...published_identity("cd"), signed_prekey: "spk-two" };

    await expect(
      trust_recipient_identity("alice@astermail.org", change.keys),
    ).rejects.toBeInstanceOf(RecipientKeysChangedError);

    h.identity = { ...published_identity("cd"), pq_kem_public_key: "pq-two" };

    await expect(
      trust_recipient_identity("alice@astermail.org", change.keys),
    ).rejects.toBeInstanceOf(RecipientKeysChangedError);
    expect(h.trusted).toEqual([]);
  });

  it("refuses to trust when only the prekey signature changed after the prompt", async () => {
    h.pinned_owner = "fp:old";
    h.owner_key = "new";
    h.pinned = "ab";
    h.identity = published_identity("cd");

    const change = await describe_recipient_identity_change(
      "alice@astermail.org",
    );

    h.identity = {
      ...published_identity("cd"),
      signed_prekey_signature: "sig-two",
    };

    await expect(
      trust_recipient_identity("alice@astermail.org", change.keys),
    ).rejects.toBeInstanceOf(RecipientKeysChangedError);
    expect(h.trusted).toEqual([]);
  });

  it("looks up a plus-tagged recipient by the base username", async () => {
    h.pinned_owner = "fp:owner";
    h.owner_key = "owner";
    h.identity = published_identity("key-one");
    h.fetch_calls = [];
    h.owner_calls = [];

    await get_recipient_identity_status("Alice+News@astermail.org");

    expect(h.fetch_calls).toEqual([["alice", "alice+news@astermail.org"]]);
    expect(h.owner_calls).toEqual([["alice", "alice+news@astermail.org"]]);
  });

  it("refuses to trust without the keys the prompt showed", async () => {
    h.owner_key = "new";
    h.identity = published_identity("cd");

    await expect(
      trust_recipient_identity("alice@astermail.org", null),
    ).rejects.toBeInstanceOf(RecipientKeysChangedError);
    expect(h.trusted).toEqual([]);
  });

  it("reports the identity key change when the owner key is unchanged", async () => {
    h.pinned_owner = "fp:same";
    h.owner_key = "same";
    h.pinned = "ab";
    h.identity = published_identity("cd");

    const change = await describe_recipient_identity_change(
      "alice@astermail.org",
    );

    expect(change.prior_fingerprint).toBe("6162");
    expect(change.new_fingerprint).toBe("6364");
  });

  it("reports only the current key when nothing was pinned before", async () => {
    h.owner_key = "now";

    await expect(
      describe_recipient_identity_change("alice@astermail.org"),
    ).resolves.toMatchObject({
      email: "alice@astermail.org",
      prior_fingerprint: "",
      new_fingerprint: "fp:now",
      fingerprints: [
        {
          kind: "account",
          prior_fingerprint: "",
          new_fingerprint: "fp:now",
        },
      ],
    });
  });

  it("lists an account key that was never saved next to a changed identity key", async () => {
    h.owner_key = "now";
    h.pinned = "ab";
    h.identity = published_identity("cd");

    await expect(
      describe_recipient_identity_change("alice@astermail.org"),
    ).resolves.toMatchObject({
      prior_fingerprint: "6162",
      new_fingerprint: "6364",
      fingerprints: [
        {
          kind: "account",
          prior_fingerprint: "",
          new_fingerprint: "fp:now",
        },
        {
          kind: "identity",
          prior_fingerprint: "6162",
          new_fingerprint: "6364",
        },
      ],
    });
  });

  it("lists an account key that was saved without being confirmed", async () => {
    h.owner_key = "now";
    h.pinned_owner = "fp:now";
    h.owner_unreviewed = true;
    h.pinned = "ab";
    h.identity = published_identity("cd");

    const change = await describe_recipient_identity_change(
      "alice@astermail.org",
    );

    expect(change.fingerprints).toEqual([
      { kind: "account", prior_fingerprint: "", new_fingerprint: "fp:now" },
      {
        kind: "identity",
        prior_fingerprint: "6162",
        new_fingerprint: "6364",
      },
    ]);
  });

  it("lists an identity key that was never saved next to a changed account key", async () => {
    h.owner_key = "new";
    h.pinned_owner = "fp:old";
    h.identity = published_identity("cd");

    const change = await describe_recipient_identity_change(
      "alice@astermail.org",
    );

    expect(change).toMatchObject({
      prior_fingerprint: "fp:old",
      new_fingerprint: "fp:new",
    });
    expect(change.fingerprints).toEqual([
      {
        kind: "account",
        prior_fingerprint: "fp:old",
        new_fingerprint: "fp:new",
      },
      { kind: "identity", prior_fingerprint: "", new_fingerprint: "6364" },
    ]);
  });

  it("lists an unchanged identity key that was not confirmed next to a changed account key", async () => {
    h.owner_key = "new";
    h.pinned_owner = "fp:old";
    h.pinned = "cd";
    h.identity_unreviewed = true;
    h.identity = published_identity("cd");

    const change = await describe_recipient_identity_change(
      "alice@astermail.org",
    );

    expect(change).toMatchObject({
      prior_fingerprint: "fp:old",
      new_fingerprint: "fp:new",
    });
    expect(change.fingerprints).toEqual([
      {
        kind: "account",
        prior_fingerprint: "fp:old",
        new_fingerprint: "fp:new",
      },
      { kind: "identity", prior_fingerprint: "", new_fingerprint: "6364" },
    ]);
  });

  it("leaves out an unchanged key that the user confirmed", async () => {
    h.owner_key = "new";
    h.pinned_owner = "fp:old";
    h.pinned = "cd";
    h.identity = published_identity("cd");

    const change = await describe_recipient_identity_change(
      "alice@astermail.org",
    );

    expect(change.fingerprints).toEqual([
      {
        kind: "account",
        prior_fingerprint: "fp:old",
        new_fingerprint: "fp:new",
      },
    ]);
  });
});

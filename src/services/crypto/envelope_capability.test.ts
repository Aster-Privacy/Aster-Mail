import { describe, expect, it, vi } from "vitest";

import {
  ENVELOPE_CAPABILITY_BOUND_VERSION,
  ENVELOPE_CAPABILITY_MAX_MARKER,
  ENVELOPE_CAPABILITY_PGP_EXTERNAL_VERSION,
  ENVELOPE_CAPABILITY_REPORT_INTERVAL_MS,
  report_envelope_capability_if_due,
  type EnvelopeCapabilityDeps,
  type EnvelopeCapabilityResult,
} from "./envelope_capability";

const user_id = "11111111-2222-3333-4444-555555555555";

function make_deps(overrides: Partial<EnvelopeCapabilityDeps> = {}) {
  const store = new Map<string, string>();
  const posts: Array<{
    client_id: string;
    max_envelope_marker: number;
    platform: string;
    identity_fingerprint: string | null;
    pq_identity_fingerprint: string | null;
    pgp_external_version: number;
    address_identity_version: number;
    bound_envelope_version: number;
    stored_key_version: number;
  }> = [];

  let clock = 1_000;
  let fingerprint: string | null = "fixed-fingerprint";
  let pq_fingerprint: string | null = "fixed-pq-fingerprint";

  const deps: EnvelopeCapabilityDeps = {
    now: () => clock,
    new_client_id: () => "fixed-client-id",
    read: (key) => store.get(key) ?? null,
    write: (key, value) => {
      store.set(key, value);
    },
    post: async (
      client_id,
      max_envelope_marker,
      platform,
      identity_fingerprint,
      pq_identity_fingerprint,
      _x3dh_max_version,
      pgp_external_version,
      address_identity_version,
      bound_envelope_version,
      stored_key_version,
    ) => {
      posts.push({
        client_id,
        max_envelope_marker,
        platform,
        identity_fingerprint,
        pq_identity_fingerprint,
        pgp_external_version,
        address_identity_version,
        bound_envelope_version,
        stored_key_version,
      });

      return {
        success: true,
        min_supported_marker: 4,
        pq_hybrid_enabled: true,
        identity_verified: true,
        pq_identity_attested: true,
      } satisfies EnvelopeCapabilityResult;
    },
    platform: () => "web",
    recovery_lane_version: async () => 3,
    identity_fingerprint: async () => fingerprint,
    pq_identity_fingerprint: async () => pq_fingerprint,
    ...overrides,
  };

  return {
    deps,
    posts,
    store,
    set_clock: (value: number) => {
      clock = value;
    },
    set_fingerprint: (value: string | null) => {
      fingerprint = value;
    },
    set_pq_fingerprint: (value: string | null) => {
      pq_fingerprint = value;
    },
  };
}

describe("report_envelope_capability_if_due", () => {
  it("reports marker 4 because the web client decapsulates ml-kem-768", async () => {
    const { deps, posts } = make_deps();

    const result = await report_envelope_capability_if_due(
      user_id,
      false,
      deps,
    );

    expect(posts).toHaveLength(1);
    expect(posts[0].max_envelope_marker).toBe(ENVELOPE_CAPABILITY_MAX_MARKER);
    expect(posts[0].max_envelope_marker).toBe(4);
    expect(posts[0].platform).toBe("web");
    expect(result?.pq_hybrid_enabled).toBe(true);
  });

  it("persists and reuses one client id", async () => {
    const ids = ["first", "second"];
    const { deps, posts } = make_deps({
      new_client_id: () => ids.shift() ?? "",
    });

    await report_envelope_capability_if_due(user_id, false, deps);
    await report_envelope_capability_if_due(user_id, true, deps);

    expect(posts.map((p) => p.client_id)).toEqual(["first", "first"]);
  });

  it("skips a second report inside the interval", async () => {
    const helper = make_deps();

    await report_envelope_capability_if_due(user_id, false, helper.deps);
    helper.set_clock(1_000 + 60_000);
    const second = await report_envelope_capability_if_due(
      user_id,
      false,
      helper.deps,
    );

    expect(second).toBeNull();
    expect(helper.posts).toHaveLength(1);
  });

  it("reports again once the interval elapses", async () => {
    const helper = make_deps();

    await report_envelope_capability_if_due(user_id, false, helper.deps);
    helper.set_clock(1_000 + ENVELOPE_CAPABILITY_REPORT_INTERVAL_MS);
    await report_envelope_capability_if_due(user_id, false, helper.deps);

    expect(helper.posts).toHaveLength(2);
  });

  it("re-reports well inside the ninety day server ttl", () => {
    expect(ENVELOPE_CAPABILITY_REPORT_INTERVAL_MS).toBeLessThan(
      90 * 24 * 60 * 60 * 1000,
    );
  });

  it("sends nothing while the lane version is unknown after an earlier report", async () => {
    let version = 3;
    let is_known = true;
    const helper = make_deps({
      recovery_lane_version: async () => version,
      lane_version_is_known: () => is_known,
    });
    const report = () =>
      report_envelope_capability_if_due(user_id, false, helper.deps);

    await report();
    version = 2;
    is_known = false;
    await report();
    expect(helper.posts).toHaveLength(1);

    is_known = true;
    await report();
    expect(helper.posts).toHaveLength(2);
  });

  it("retries after a failed report", async () => {
    const post = vi.fn(async () => null);
    const { deps } = make_deps({ post });

    expect(
      await report_envelope_capability_if_due(user_id, false, deps),
    ).toBeNull();
    await report_envelope_capability_if_due(user_id, false, deps);

    expect(post).toHaveBeenCalledTimes(2);
  });

  it("does not mark an unsuccessful response as reported", async () => {
    const helper = make_deps({
      post: async () => ({
        success: false,
        min_supported_marker: null,
        pq_hybrid_enabled: false,
        identity_verified: false,
        pq_identity_attested: false,
      }),
    });

    await report_envelope_capability_if_due(user_id, false, helper.deps);
    await report_envelope_capability_if_due(user_id, false, helper.deps);

    expect(
      helper.store.get(`astermail_envelope_capability_reported_${user_id}`),
    ).toBeUndefined();
  });

  it("swallows a throwing transport", async () => {
    const { deps } = make_deps({
      post: async () => {
        throw new Error("offline");
      },
    });

    await expect(
      report_envelope_capability_if_due(user_id, false, deps),
    ).resolves.toBeNull();
  });

  it("never reports for a blank user id", async () => {
    const { deps, posts } = make_deps();

    expect(
      await report_envelope_capability_if_due("  ", false, deps),
    ).toBeNull();
    expect(posts).toHaveLength(0);
  });

  it("reports rather than going silent when the clock moves backwards", async () => {
    const helper = make_deps();

    await report_envelope_capability_if_due(user_id, false, helper.deps);
    helper.set_clock(5);
    await report_envelope_capability_if_due(user_id, false, helper.deps);

    expect(helper.posts).toHaveLength(2);
  });

  it("reports when the stored timestamp is corrupt", async () => {
    const helper = make_deps();

    helper.store.set(
      `astermail_envelope_capability_reported_${user_id}`,
      "not-a-number",
    );
    await report_envelope_capability_if_due(user_id, false, helper.deps);

    expect(helper.posts).toHaveLength(1);
  });

  it("reports the fingerprint of the identity key it holds", async () => {
    const { deps, posts } = make_deps();

    await report_envelope_capability_if_due(user_id, false, deps);

    expect(posts[0].identity_fingerprint).toBe("fixed-fingerprint");
  });

  it("reports a null fingerprint when no identity key is loaded", async () => {
    const { deps, posts } = make_deps({
      identity_fingerprint: async () => null,
    });

    await report_envelope_capability_if_due(user_id, false, deps);

    expect(posts[0].identity_fingerprint).toBeNull();
  });

  it("re-reports immediately when the identity key rotates", async () => {
    const helper = make_deps();

    await report_envelope_capability_if_due(user_id, false, helper.deps);
    helper.set_fingerprint("rotated-fingerprint");
    await report_envelope_capability_if_due(user_id, false, helper.deps);

    expect(helper.posts).toHaveLength(2);
    expect(helper.posts[1].identity_fingerprint).toBe("rotated-fingerprint");
  });

  it("keeps reporting when the fingerprint lookup throws", async () => {
    const { deps, posts } = make_deps({
      identity_fingerprint: async () => {
        throw new Error("locked vault");
      },
    });

    await report_envelope_capability_if_due(user_id, false, deps);

    expect(posts).toHaveLength(1);
    expect(posts[0].identity_fingerprint).toBeNull();
  });

  it("attests the post-quantum key the device can decapsulate with", async () => {
    const { deps, posts } = make_deps();

    await report_envelope_capability_if_due(user_id, false, deps);

    expect(posts[0].pq_identity_fingerprint).toBe("fixed-pq-fingerprint");
  });

  it("attests nothing when the post-quantum secret is missing", async () => {
    const { deps, posts } = make_deps({
      pq_identity_fingerprint: async () => null,
    });

    await report_envelope_capability_if_due(user_id, false, deps);

    expect(posts[0].pq_identity_fingerprint).toBeNull();
  });

  it("re-reports immediately when the post-quantum key arrives", async () => {
    const helper = make_deps({ pq_identity_fingerprint: async () => null });

    await report_envelope_capability_if_due(user_id, false, helper.deps);
    helper.deps.pq_identity_fingerprint = async () => "recovered-fingerprint";
    await report_envelope_capability_if_due(user_id, false, helper.deps);

    expect(helper.posts).toHaveLength(2);
    expect(helper.posts[1].pq_identity_fingerprint).toBe(
      "recovered-fingerprint",
    );
  });

  it("marks the platform as desktop inside the tauri shell", async () => {
    const { deps, posts } = make_deps({ platform: () => "desktop" });

    await report_envelope_capability_if_due(user_id, false, deps);

    expect(posts[0].platform).toBe("desktop");
  });

  it("keeps reporting when storage writes are blocked", async () => {
    const { deps, posts } = make_deps({
      write: vi.fn(() => {
        throw new Error("quota");
      }),
    });

    const result = await report_envelope_capability_if_due(
      user_id,
      false,
      deps,
    );

    expect(result?.success).toBe(true);
    expect(posts).toHaveLength(1);
  });

  it("advertises external key support version 1", async () => {
    const { deps, posts } = make_deps();

    await report_envelope_capability_if_due(user_id, false, deps);

    expect(ENVELOPE_CAPABILITY_PGP_EXTERNAL_VERSION).toBe(1);
    expect(posts[0].pgp_external_version).toBe(1);
  });

  it("advertises per-address identity version 1 and re-reports an older record", async () => {
    const helper = make_deps();

    helper.store.set(
      `astermail_envelope_capability_reported_${user_id}`,
      "900|fixed-fingerprint|fixed-pq-fingerprint|1",
    );
    await report_envelope_capability_if_due(user_id, false, helper.deps);

    expect(helper.posts).toHaveLength(1);
    expect(helper.posts[0].address_identity_version).toBe(1);

    await report_envelope_capability_if_due(user_id, false, helper.deps);

    expect(helper.posts).toHaveLength(1);
  });

  it("re-reports at once when the stored report predates external key support", async () => {
    const helper = make_deps();

    helper.store.set(
      `astermail_envelope_capability_reported_${user_id}`,
      "900|fixed-fingerprint|fixed-pq-fingerprint",
    );
    await report_envelope_capability_if_due(user_id, false, helper.deps);

    expect(helper.posts).toHaveLength(1);
    expect(
      helper.store.get(`astermail_envelope_capability_reported_${user_id}`),
    ).toBe("1000|fixed-fingerprint|fixed-pq-fingerprint|1|1|3|1.1|3");

    await report_envelope_capability_if_due(user_id, false, helper.deps);

    expect(helper.posts).toHaveLength(1);
  });

  it("advertises item-bound envelope support version 3", async () => {
    const { deps, posts } = make_deps();

    await report_envelope_capability_if_due(user_id, false, deps);

    expect(ENVELOPE_CAPABILITY_BOUND_VERSION).toBe(3);
    expect(posts[0].bound_envelope_version).toBe(3);
  });

  it("re-reports at once when the stored report predates item-bound envelopes", async () => {
    const helper = make_deps();

    helper.store.set(
      `astermail_envelope_capability_reported_${user_id}`,
      "900|fixed-fingerprint|fixed-pq-fingerprint|1|1|2|1|2",
    );
    await report_envelope_capability_if_due(user_id, false, helper.deps);

    expect(helper.posts).toHaveLength(1);
    expect(helper.posts[0].bound_envelope_version).toBe(3);
  });

  it("re-reports at once when the stored report predates transcript-bound envelopes", async () => {
    const helper = make_deps();

    helper.store.set(
      `astermail_envelope_capability_reported_${user_id}`,
      "900|fixed-fingerprint|fixed-pq-fingerprint|1|1|1|1|2",
    );
    await report_envelope_capability_if_due(user_id, false, helper.deps);

    expect(helper.posts).toHaveLength(1);
    expect(helper.posts[0].bound_envelope_version).toBe(3);
  });

  it("re-reports at once when the stored report predates account-bound envelopes", async () => {
    const helper = make_deps();

    helper.store.set(
      `astermail_envelope_capability_reported_${user_id}`,
      "900|fixed-fingerprint|fixed-pq-fingerprint|1|1",
    );
    await report_envelope_capability_if_due(user_id, false, helper.deps);

    expect(helper.posts).toHaveLength(1);
    expect(
      helper.store.get(`astermail_envelope_capability_reported_${user_id}`),
    ).toBe("1000|fixed-fingerprint|fixed-pq-fingerprint|1|1|3|1.1|3");

    await report_envelope_capability_if_due(user_id, false, helper.deps);

    expect(helper.posts).toHaveLength(1);
  });

  it("advertises stored key support version 1", async () => {
    const { deps, posts } = make_deps();

    await report_envelope_capability_if_due(user_id, false, deps);

    expect(posts[0].stored_key_version).toBe(1);
  });

  it("re-reports at once when the stored report predates bound stored fields", async () => {
    const helper = make_deps();

    helper.store.set(
      `astermail_envelope_capability_reported_${user_id}`,
      "900|fixed-fingerprint|fixed-pq-fingerprint|1|1|3|1|2",
    );
    await report_envelope_capability_if_due(user_id, false, helper.deps);
    await report_envelope_capability_if_due(user_id, false, helper.deps);

    expect(helper.posts).toHaveLength(1);
  });

  it("re-reports at once when the stored report predates stored key support", async () => {
    const helper = make_deps();

    helper.store.set(
      `astermail_envelope_capability_reported_${user_id}`,
      "900|fixed-fingerprint|fixed-pq-fingerprint|1|1|1",
    );
    await report_envelope_capability_if_due(user_id, false, helper.deps);

    expect(helper.posts).toHaveLength(1);
    expect(helper.posts[0].stored_key_version).toBe(1);
  });
});

describe("held identity report", () => {
  const held = { identity_key_sha256: "key-hash", vault_sha256: "vault-hash" };

  function setup(overrides: Partial<EnvelopeCapabilityDeps> = {}) {
    let marker = "nonce-a";
    const sent: unknown[] = [];
    const base = make_deps();
    const post: EnvelopeCapabilityDeps["post"] = async (...args) => {
      sent.push(args[11]);

      return base.deps.post(...args);
    };

    return {
      sent,
      deps: {
        ...base.deps,
        post,
        vault_marker: () => marker,
        held_identity: async () => held,
        ...overrides,
      },
      change_vault: () => {
        marker = "nonce-b";
      },
    };
  }

  it("sends the proof with the report", async () => {
    const { deps, sent } = setup();

    await report_envelope_capability_if_due(user_id, false, deps);

    expect(sent).toEqual([held]);
  });

  it("reports again only after the vault changes", async () => {
    const { deps, sent, change_vault } = setup();

    await report_envelope_capability_if_due(user_id, false, deps);
    await report_envelope_capability_if_due(user_id, false, deps);
    expect(sent).toHaveLength(1);

    change_vault();
    await report_envelope_capability_if_due(user_id, false, deps);
    expect(sent).toHaveLength(2);
  });

  it("sends the rest of the report and retries when the proof fails", async () => {
    const { deps, sent } = setup({
      held_identity: async () => {
        throw new Error("offline");
      },
    });

    await report_envelope_capability_if_due(user_id, false, deps);
    await report_envelope_capability_if_due(user_id, false, deps);

    expect(sent).toEqual([null, null]);
  });
});

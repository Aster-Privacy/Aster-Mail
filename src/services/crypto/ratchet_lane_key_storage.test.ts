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
import type { EncryptedVault } from "./key_manager";

import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  account_key_set,
  clear_address_key_set_cache,
  derive_address_key_set,
} from "./address_identity_entry";
import { array_to_base64, base64_to_array } from "./base64";
import { report_envelope_capability_if_due } from "./envelope_capability";
import { retain_previous_ratchet_keys } from "./key_manager_core";
import { derive_lane_storage_seal_key } from "./lane_storage_secret";
import { retain_replaced_ratchet_keys } from "./ratchet_key_continuity";
import {
  is_seal_key_sealed_private,
  open_lane_key_private,
} from "./ratchet_lane_key";
import {
  begin_address_round,
  ensure_lane_key_current,
  is_lane_version_known,
  note_address_rows_tried,
  own_lane_key_secret,
  readable_lane_version,
} from "./ratchet_lane_key_store";
import {
  derive_pq_identity_from_seed,
  generate_pq_identity_keys,
} from "./ratchet_keys";
import vectors from "./lane_key_storage_vectors.json";
import seal_vectors from "./lane_storage_seal_vectors.json";
import legacy from "./recovery_lane_keyed_vectors.json";

interface SealCase {
  vault: unknown;
  address_form: string | null;
  identity_jwk: string;
  identity_public: string;
  pq_identity_secret: string;
  lane_key_id: number;
  not_after: number;
  record: string;
  lane_ec_private: string;
  lane_pq_secret: string;
  seal_key: string;
  sealed_private: string;
}

const state = vi.hoisted(() => ({
  held: null as EncryptedVault | null,
  served: null as EncryptedVault | null,
  rows: [] as { record: string; sealed_private: string }[],
  puts: [] as unknown[],
  posts: [] as Record<string, unknown>[],
  refreshes: 0,
  refresh_fails: false,
  derivations: 0,
  cleared: [] as ((event?: { same_owner: boolean }) => void)[],
  version_changes: 0,
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: async () => ({ data: { keys: state.rows } }),
    post: async (_path: string, body: Record<string, unknown>) => {
      state.posts.push(body);

      return { data: { success: true } };
    },
    put: async (_path: string, body: unknown) => {
      state.puts.push(body);

      return { data: { success: true } };
    },
  },
}));

vi.mock("./memory_key_store", async (import_original) => ({
  ...(await import_original<typeof import("./memory_key_store")>()),
  get_vault_from_memory: () => state.held,
  on_vault_cleared: (listener: (event?: { same_owner: boolean }) => void) =>
    state.cleared.push(listener),
}));

vi.mock("./lane_version_change", () => ({
  report_lane_version_change: async () => {
    state.version_changes += 1;
  },
}));

vi.mock("./vault_refresh", () => ({
  fetch_refreshed_vault: async () => {
    state.refreshes += 1;
    if (state.refresh_fails) throw new Error("offline");

    return state.served ? { vault: state.served } : null;
  },
}));

vi.mock("./lane_storage_secret", async (import_original) => {
  const original =
    await import_original<typeof import("./lane_storage_secret")>();

  return {
    ...original,
    derive_lane_storage_seal_key: (secret: Uint8Array, record: string) => {
      state.derivations += 1;

      return original.derive_lane_storage_seal_key(secret, record);
    },
  };
});

const { inputs, expected } = vectors;
const seal_key = () => base64_to_array(inputs.prekey_seal_key);
const sealed_cases = seal_vectors.cases as SealCase[];
const [account_case, address_case] = sealed_cases;

function open(sealed_private: string, key: Uint8Array | null) {
  return open_lane_key_private(
    inputs.identity_jwk,
    inputs.record,
    sealed_private,
    key,
  );
}

function own_secret(seal_case: SealCase) {
  return own_lane_key_secret(
    seal_case.identity_jwk,
    seal_case.identity_public,
    seal_case.lane_key_id,
    seal_case.address_form,
  );
}

function vault_of(
  seal_case: SealCase,
  changes: Partial<EncryptedVault> = {},
): EncryptedVault {
  return {
    ...(seal_case.vault as unknown as EncryptedVault),
    ...changes,
  };
}

function serve(seal_case: SealCase, vault: EncryptedVault | null): void {
  state.held = vault;
  state.rows = [
    { record: seal_case.record, sealed_private: seal_case.sealed_private },
  ];
}

function address_set(vault: EncryptedVault) {
  return derive_address_key_set(
    account_key_set(vault)!,
    address_case.address_form!,
  );
}

async function with_replaced_pq_pair(
  vault: EncryptedVault,
): Promise<EncryptedVault> {
  const pair = await generate_pq_identity_keys();
  const next: EncryptedVault = {
    ...vault,
    ratchet_pq_identity_key: pair.pq_identity_secret,
    ratchet_pq_identity_public: pair.pq_identity_public,
    ratchet_pq_identity_seed: pair.pq_identity_seed,
  };

  return {
    ...next,
    ratchet_previous_keys: retain_replaced_ratchet_keys(vault, next),
  };
}

beforeEach(() => {
  state.cleared.forEach((wipe) => wipe());
  clear_address_key_set_cache();
  state.held = null;
  state.served = null;
  state.rows = [];
  state.puts = [];
  state.refreshes = 0;
  state.refresh_fails = false;
  state.derivations = 0;
});

describe("lane key storage sealed with the vault seal key", () => {
  it("opens the shared vector", async () => {
    const secret = await open(expected.sealed_private, seal_key());

    expect(array_to_base64(secret!.ec_private)).toBe(inputs.lane_ec_private);
    expect(array_to_base64(secret!.pq_secret)).toBe(inputs.lane_pq_secret);
    expect(is_seal_key_sealed_private(expected.sealed_private)).toBe(true);
  });

  it("does not open with the identity key alone or another seal key", async () => {
    const wrong = seal_key();

    wrong[0] ^= 1;

    expect(await open(expected.sealed_private, null)).toBeNull();
    expect(await open(expected.sealed_private, wrong)).toBeNull();
  });

  it("does not open with a changed version byte", async () => {
    const sealed = base64_to_array(expected.sealed_private);

    sealed[0] = 4;

    expect(await open(array_to_base64(sealed), seal_key())).toBeNull();
  });

  it("still opens the identity-only format when a seal key is held", async () => {
    const before = legacy.expected.sealed_private;

    expect(is_seal_key_sealed_private(before)).toBe(false);
    expect(await open(before, seal_key())).not.toBeNull();
  });
});

describe("own rows sealed with the account post-quantum secret", () => {
  it("derives the shared seal keys", () => {
    for (const seal_case of sealed_cases) {
      const seal_key = derive_lane_storage_seal_key(
        base64_to_array(seal_case.pq_identity_secret),
        seal_case.record,
      );

      expect(array_to_base64(seal_key!)).toBe(seal_case.seal_key);
    }
  });

  it("rejects a secret or record with another shape", () => {
    const secret = base64_to_array(account_case.pq_identity_secret);

    expect(
      derive_lane_storage_seal_key(secret.slice(1), account_case.record),
    ).toBeNull();
    expect(derive_lane_storage_seal_key(secret, "AAAA")).toBeNull();
  });

  it("opens an account row when the vault holds only the seed", async () => {
    serve(account_case, vault_of(account_case));

    const secret = await own_secret(account_case);

    expect(array_to_base64(secret!.ec_private)).toBe(
      account_case.lane_ec_private,
    );
    expect(array_to_base64(secret!.pq_secret)).toBe(
      account_case.lane_pq_secret,
    );
    expect(state.refreshes).toBe(0);
  });

  it("opens an account row when the vault holds only the expanded secret", async () => {
    const vault = vault_of(account_case);
    const expanded = derive_pq_identity_from_seed(
      vault.ratchet_pq_identity_seed!,
    )!;

    serve(account_case, {
      ...vault,
      ratchet_pq_identity_key: expanded.pq_identity_secret,
      ratchet_pq_identity_seed: undefined,
    });

    expect(await own_secret(account_case)).not.toBeNull();
  });

  it("opens an address row with the secret derived for that address", async () => {
    const vault = vault_of(address_case);

    serve(address_case, vault);
    expect(address_set(vault)?.ratchet_identity_public).toBe(
      address_case.identity_public,
    );

    expect(await own_secret(address_case)).not.toBeNull();
  });

  it("opens account and address rows after the pair was replaced under the same identity", async () => {
    const replaced = vault_of(account_case);
    const expanded = derive_pq_identity_from_seed(
      replaced.ratchet_pq_identity_seed!,
    )!;
    const without_seed: EncryptedVault = {
      ...replaced,
      ratchet_pq_identity_key: expanded.pq_identity_secret,
      ratchet_pq_identity_public: expanded.pq_identity_public,
      ratchet_pq_identity_seed: undefined,
    };
    const vault = await with_replaced_pq_pair(without_seed);

    expect(vault.ratchet_identity_public).toBe(
      replaced.ratchet_identity_public,
    );

    serve(account_case, vault);
    expect(await own_secret(account_case)).not.toBeNull();

    serve(address_case, vault);
    expect(address_set(vault)?.ratchet_identity_public).toBe(
      address_case.identity_public,
    );
    state.cleared.forEach((wipe) => wipe());
    expect(await own_secret(address_case)).not.toBeNull();
  });

  it("uses a secret kept in a history entry that has no identity or only a seed", async () => {
    const vault = vault_of(account_case);
    const pair = await generate_pq_identity_keys();
    const seed_only = {
      ratchet_identity_key: "",
      ratchet_identity_public: "",
      ratchet_signed_prekey: "",
      ratchet_signed_prekey_public: "",
      ratchet_pq_identity_seed: vault.ratchet_pq_identity_seed,
    };

    for (const seal_case of sealed_cases) {
      const changed: EncryptedVault = {
        ...vault,
        ratchet_pq_identity_key: pair.pq_identity_secret,
        ratchet_pq_identity_public: pair.pq_identity_public,
        ratchet_pq_identity_seed: pair.pq_identity_seed,
        ratchet_previous_keys: [seed_only],
      };

      state.cleared.forEach((wipe) => wipe());
      serve(seal_case, changed);
      address_set(changed);

      expect(await own_secret(seal_case)).not.toBeNull();
    }
  });

  it("opens the row after an old vault is restored into a new identity", async () => {
    const restored: EncryptedVault = {
      ...vault_of(account_case),
      ratchet_identity_key: "new-identity",
      ratchet_identity_public: "new-identity-public",
      ratchet_pq_identity_seed: undefined,
      ratchet_previous_keys: retain_previous_ratchet_keys(
        vault_of(account_case),
      ),
    };

    serve(account_case, restored);

    expect(await own_secret(account_case)).not.toBeNull();
  });

  it("reloads the vault when the held one lacks the secret", async () => {
    serve(
      account_case,
      vault_of(account_case, { ratchet_pq_identity_seed: undefined }),
    );
    state.served = vault_of(account_case);

    expect(await own_secret(account_case)).not.toBeNull();
    expect(state.refreshes).toBe(1);
  });

  it("leaves a row alone that no held secret opens, and tries again later", async () => {
    serve(
      account_case,
      vault_of(account_case, {
        ratchet_pq_identity_seed: undefined,
        prekey_seal_key: inputs.prekey_seal_key,
      }),
    );

    expect(await own_secret(account_case)).toBeNull();
    expect(state.puts).toHaveLength(0);

    state.held = vault_of(account_case);

    expect(await own_secret(account_case)).not.toBeNull();
  });

  it("skips a stored value it cannot read and tries the rest", async () => {
    const vault = vault_of(account_case);

    for (const seal_case of sealed_cases) {
      state.cleared.forEach((wipe) => wipe());
      serve(seal_case, {
        ...vault,
        ratchet_pq_identity_key: "%not-base64%",
        ratchet_pq_identity_seed: undefined,
        ratchet_previous_keys: [
          {
            ...account_key_set(vault)!,
            ratchet_pq_identity_key: "AAAA",
            ratchet_pq_identity_seed: "%not-base64%",
          },
          account_key_set(vault)!,
        ],
      });

      expect(await own_secret(seal_case)).not.toBeNull();
    }
  });

  it("reloads the vault when a held value cannot be read", async () => {
    serve(
      account_case,
      vault_of(account_case, {
        ratchet_pq_identity_key: "%not-base64%",
        ratchet_pq_identity_seed: undefined,
      }),
    );
    state.served = vault_of(account_case);

    expect(await own_secret(account_case)).not.toBeNull();
    expect(state.refreshes).toBe(1);
  });

  it("opens and keeps an address row after the derived keys were evicted", async () => {
    const vault = vault_of(address_case);
    const derived = address_set(vault)!;

    clear_address_key_set_cache();
    serve(address_case, vault);

    expect(await own_secret(address_case)).not.toBeNull();

    vi.useFakeTimers({
      now: (address_case.not_after - 10 * 86400) * 1000,
      toFake: ["Date"],
    });
    clear_address_key_set_cache();

    try {
      expect(
        await ensure_lane_key_current(
          derived.ratchet_identity_key,
          derived.ratchet_identity_public,
          address_case.address_form,
        ),
      ).toBe(false);
      expect(state.puts).toHaveLength(0);
    } finally {
      vi.useRealTimers();
    }
  });

  it("does not retry a row that every held secret failed on", async () => {
    const lacking = vault_of(account_case, {
      ratchet_pq_identity_key: account_case.lane_pq_secret,
      ratchet_pq_identity_seed: undefined,
    });

    serve(account_case, lacking);
    state.served = { ...lacking };

    expect(await own_secret(account_case)).toBeNull();

    const attempts = state.derivations;

    expect(attempts).toBeGreaterThan(0);
    expect(await own_secret(account_case)).toBeNull();
    expect(state.derivations).toBe(attempts);

    state.served = vault_of(account_case);

    expect(await own_secret(account_case)).not.toBeNull();
  });

  it("opens the row with a good identity key after a damaged one failed", async () => {
    serve(account_case, vault_of(account_case));

    expect(
      await own_secret({ ...account_case, identity_jwk: "{}" }),
    ).toBeNull();
    expect(await own_secret(account_case)).not.toBeNull();
  });

  it("opens the row after its record was corrected", async () => {
    const changed = base64_to_array(account_case.record);

    changed[changed.length - 65] ^= 1;
    vi.useFakeTimers({
      now: (account_case.not_after - 10 * 86400) * 1000,
      toFake: ["Date"],
    });

    try {
      serve(
        { ...account_case, record: array_to_base64(changed) },
        vault_of(account_case),
      );
      expect(await own_secret(account_case)).toBeNull();

      vi.setSystemTime(Date.now() + 2 * 60 * 1000);
      serve(account_case, vault_of(account_case));
      await ensure_lane_key_current(
        account_case.identity_jwk,
        account_case.identity_public,
      );

      expect(state.puts).toHaveLength(0);
      expect(await own_secret(account_case)).not.toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it("tries the reloaded vault again after a reload that failed", async () => {
    serve(
      account_case,
      vault_of(account_case, { ratchet_pq_identity_seed: undefined }),
    );
    state.refresh_fails = true;

    expect(await own_secret(account_case)).toBeNull();

    state.refresh_fails = false;
    state.served = vault_of(account_case);

    expect(await own_secret(account_case)).not.toBeNull();
  });

  it("counts a sealed own row as current and publishes nothing", async () => {
    vi.useFakeTimers({
      now: (account_case.not_after - 10 * 86400) * 1000,
      toFake: ["Date"],
    });
    serve(account_case, vault_of(account_case));

    try {
      expect(
        await ensure_lane_key_current(
          account_case.identity_jwk,
          account_case.identity_public,
        ),
      ).toBe(false);
      expect(state.puts).toHaveLength(0);
    } finally {
      vi.useRealTimers();
    }
  });

  it("reports the newer format only when it can open every stored row", async () => {
    const report = async (vault: EncryptedVault, rows = true) => {
      serve(account_case, vault);
      if (!rows) state.rows = [];
      state.served = vault;
      state.cleared.forEach((wipe) => wipe());
      note_address_rows_tried(begin_address_round());
      state.posts = [];
      localStorage.clear();
      await report_envelope_capability_if_due("user-1", true);

      return state.posts.map((post) => post.recovery_lane_version);
    };
    const vault = vault_of(account_case);
    const damaged = base64_to_array(
      derive_pq_identity_from_seed(vault.ratchet_pq_identity_seed!)!
        .pq_identity_secret,
    );

    damaged[7] ^= 1;

    expect(await report(vault)).toEqual([3]);
    expect(
      await report({
        ...vault,
        ratchet_pq_identity_seed: array_to_base64(
          crypto.getRandomValues(new Uint8Array(64)),
        ),
      }),
    ).toEqual([2]);

    expect(await report(vault, false)).toEqual([3]);
    expect(
      await report(
        {
          ...vault,
          ratchet_pq_identity_key: array_to_base64(damaged),
          ratchet_pq_identity_seed: undefined,
        },
        false,
      ),
    ).toEqual([2]);
    expect(
      await report({ ...vault, ratchet_pq_identity_seed: undefined }, false),
    ).toEqual([2]);
  });
});

describe("a stored row that changes the reported version", () => {
  const settle = () => new Promise((resolve) => setTimeout(resolve, 20));

  it("asks for one report when a row stops opening and one when it opens again", async () => {
    const vault = vault_of(account_case);

    note_address_rows_tried(begin_address_round());
    await settle();
    state.version_changes = 0;
    serve(account_case, {
      ...vault,
      ratchet_pq_identity_seed: undefined,
      ratchet_pq_identity_key: undefined,
    });
    state.served = state.held;
    expect(await own_secret(account_case)).toBeNull();
    await settle();
    expect(state.version_changes).toBe(1);

    expect(await own_secret(account_case)).toBeNull();
    await settle();
    expect(state.version_changes).toBe(1);

    state.held = vault;
    state.served = vault;
    await own_secret(account_case);
    await settle();
    if (state.version_changes === 1) {
      vi.useFakeTimers({ now: Date.now() + 86_400_000, toFake: ["Date"] });
      try {
        expect(await own_secret(account_case)).not.toBeNull();
      } finally {
        vi.useRealTimers();
      }
      await settle();
    }
    expect(state.version_changes).toBe(2);
  });

  it("keeps the earlier version until the address rows were tried", async () => {
    serve(account_case, vault_of(account_case));
    const round = begin_address_round();

    expect(await readable_lane_version()).toBe(2);
    expect(is_lane_version_known()).toBe(false);

    note_address_rows_tried(round - 1);
    expect(await readable_lane_version()).toBe(2);

    state.version_changes = 0;
    note_address_rows_tried(round);
    await settle();
    expect(state.version_changes).toBe(1);
    expect(await readable_lane_version()).toBe(3);
    expect(is_lane_version_known()).toBe(true);
  });

  it("keeps the version over a vault save and starts again for another identity", async () => {
    const vault = vault_of(account_case);

    serve(account_case, vault);
    note_address_rows_tried(begin_address_round());
    expect(await readable_lane_version()).toBe(3);

    state.cleared.forEach((wipe) => wipe({ same_owner: true }));
    state.held = { ...vault };
    expect(await readable_lane_version()).toBe(3);
    expect(is_lane_version_known()).toBe(true);

    state.held = { ...vault, ratchet_identity_public: "another identity" };
    state.rows = [];
    expect(await readable_lane_version()).toBe(2);
    expect(is_lane_version_known()).toBe(false);

    note_address_rows_tried(begin_address_round());
    expect(await readable_lane_version()).toBe(3);

    state.cleared.forEach((wipe) => wipe({ same_owner: false }));
    expect(await readable_lane_version()).toBe(2);
  });

  it("doesn't count a row as unreadable when the vault can't be reloaded", async () => {
    const vault = vault_of(account_case);

    serve(account_case, { ...vault, ratchet_previous_keys: [vault as never] });
    state.held = await with_replaced_pq_pair(vault);
    state.held.ratchet_previous_keys = [];
    note_address_rows_tried(begin_address_round());
    await settle();
    state.version_changes = 0;
    state.refresh_fails = true;

    expect(await readable_lane_version()).toBe(2);
    expect(is_lane_version_known()).toBe(false);
    await settle();
    expect(state.version_changes).toBe(0);

    state.refresh_fails = false;
    state.served = state.held;
    expect(await readable_lane_version()).toBe(2);
    expect(is_lane_version_known()).toBe(true);
    await settle();
    expect(state.version_changes).toBe(1);
  });

  it("asks for nothing when every row opens or the account is cleared", async () => {
    state.version_changes = 0;
    serve(account_case, vault_of(account_case));
    expect(await own_secret(account_case)).not.toBeNull();
    state.cleared.forEach((wipe) => wipe());
    await settle();

    expect(state.version_changes).toBe(0);
  });
});

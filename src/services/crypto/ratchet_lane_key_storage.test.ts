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

import { array_to_base64, base64_to_array } from "./base64";
import {
  is_seal_key_sealed_private,
  open_lane_key_private,
} from "./ratchet_lane_key";
import {
  ensure_lane_key_current,
  own_lane_key_secret,
} from "./ratchet_lane_key_store";
import vectors from "./lane_key_storage_vectors.json";
import legacy from "./recovery_lane_keyed_vectors.json";

const state = vi.hoisted(() => ({
  held: null as { prekey_seal_key?: string } | null,
  served: null as { prekey_seal_key?: string } | null,
  rows: [] as { record: string; sealed_private: string }[],
  puts: [] as unknown[],
  refreshes: 0,
  cleared: [] as (() => void)[],
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: async () => ({ data: { keys: state.rows } }),
    put: async (_path: string, body: unknown) => {
      state.puts.push(body);

      return { data: { success: true } };
    },
  },
}));

vi.mock("./memory_key_store", async (import_original) => ({
  ...(await import_original<typeof import("./memory_key_store")>()),
  get_vault_from_memory: () => state.held,
  on_vault_cleared: (listener: () => void) => state.cleared.push(listener),
}));

vi.mock("./vault_refresh", () => ({
  fetch_refreshed_vault: async () => {
    state.refreshes += 1;

    return state.served ? { vault: state.served } : null;
  },
}));

const { inputs, expected } = vectors;
const seal_key = () => base64_to_array(inputs.prekey_seal_key);
const row = () => ({
  record: inputs.record,
  sealed_private: expected.sealed_private,
});

function open(sealed_private: string, key: Uint8Array | null) {
  return open_lane_key_private(
    inputs.identity_jwk,
    inputs.record,
    sealed_private,
    key,
  );
}

function own_secret() {
  return own_lane_key_secret(
    inputs.identity_jwk,
    inputs.identity_public,
    inputs.lane_key_id,
  );
}

beforeEach(() => {
  state.cleared.forEach((wipe) => wipe());
  state.held = { prekey_seal_key: inputs.prekey_seal_key };
  state.served = null;
  state.rows = [row()];
  state.puts = [];
  state.refreshes = 0;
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

  it("opens an own row with the seal key from the held vault", async () => {
    expect(await own_secret()).not.toBeNull();
    expect(state.refreshes).toBe(0);
  });

  it("reloads the vault when the held one has no seal key", async () => {
    state.held = {};
    state.served = { prekey_seal_key: inputs.prekey_seal_key };

    expect(await own_secret()).not.toBeNull();
    expect(state.refreshes).toBe(1);
  });

  it("does not remember a row it could not open", async () => {
    state.held = {};

    expect(await own_secret()).toBeNull();

    state.held = { prekey_seal_key: inputs.prekey_seal_key };

    expect(await own_secret()).not.toBeNull();
  });

  it("counts a sealed own row as current and publishes nothing", async () => {
    vi.useFakeTimers({ now: 1798000000 * 1000, toFake: ["Date"] });

    try {
      expect(
        await ensure_lane_key_current(
          inputs.identity_jwk,
          inputs.identity_public,
        ),
      ).toBe(false);
      expect(state.puts).toHaveLength(0);
    } finally {
      vi.useRealTimers();
    }
  });
});

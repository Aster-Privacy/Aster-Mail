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
import { describe, it, expect, vi } from "vitest";

vi.mock("./memory_key_store", () => ({
  get_vault_from_memory: vi.fn(() => ({ identity_key: "owner" })),
}));

vi.mock("./handshake_keys/bundle_signing", () => ({
  fingerprint_to_hex: vi.fn(() => ""),
  own_owner_fingerprint: vi.fn(async () => new Uint8Array(20).fill(3)),
  owner_fingerprint_bytes: vi.fn(async () => new Uint8Array(20)),
}));

import { responder_binding } from "./ratchet_receive_io";
import { type RatchetKeySet } from "./key_manager_core";

function key_of_length(length: number): string {
  let binary = "";

  new Uint8Array(length).fill(9).forEach((b) => {
    binary += String.fromCharCode(b);
  });

  return btoa(binary);
}

function keys_with_pq(pq: string | undefined): RatchetKeySet {
  return { ratchet_pq_identity_public: pq } as unknown as RatchetKeySet;
}

describe("responder binding", () => {
  const initiator = new Uint8Array(20).fill(1);

  it("binds a full length post-quantum identity key", async () => {
    const binding = await responder_binding(
      initiator,
      keys_with_pq(key_of_length(1184)),
    );

    expect(binding.responder_pq_identity?.length).toBe(1184);
    expect(binding.initiator_fingerprint).toBe(initiator);
  });

  it("leaves out a post-quantum identity key of the wrong length, as the sender does", async () => {
    for (const length of [0, 32, 1183, 1185]) {
      const binding = await responder_binding(
        initiator,
        keys_with_pq(key_of_length(length)),
      );

      expect(binding.responder_pq_identity).toBeNull();
    }
  });

  it("leaves out a missing post-quantum identity key", async () => {
    const binding = await responder_binding(initiator, keys_with_pq(undefined));

    expect(binding.responder_pq_identity).toBeNull();
  });
});

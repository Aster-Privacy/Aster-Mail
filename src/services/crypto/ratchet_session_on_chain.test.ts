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
import type { SerializedState } from "./double_ratchet";

import { describe, expect, it } from "vitest";

import { other_point_form } from "./p256_point_form";
import { session_already_on_chain } from "./ratchet_decrypt";

async function curve_point(): Promise<string> {
  const pair = (await crypto.subtle.generateKey(
    { name: "ECDH", namedCurve: "P-256" },
    true,
    ["deriveBits"],
  )) as CryptoKeyPair;
  const raw = new Uint8Array(
    await crypto.subtle.exportKey("raw", pair.publicKey),
  );

  return btoa(String.fromCharCode(...raw));
}

function snapshot(
  remote: string | null,
  skipped: string[],
  received: string[] = [],
): SerializedState {
  return {
    conversation_id: "c",
    state: {
      dh_remote_public: remote,
      skipped_message_keys: skipped.map((dh_public) => ({
        dh_public,
        message_number: 0,
        message_key: "",
      })),
      received_chains: received.map((dh_public) => ({ dh_public, next: 1 })),
    },
  } as unknown as SerializedState;
}

describe("session already on the chain of a ratchet key", () => {
  it("finds the current ratchet key sent in its other form", async () => {
    const point = await curve_point();

    expect(
      session_already_on_chain(snapshot(point, []), other_point_form(point)!),
    ).toBe(true);
  });

  it("finds a skipped ratchet key sent in its other form", async () => {
    const point = await curve_point();

    expect(
      session_already_on_chain(
        snapshot(await curve_point(), [point]),
        other_point_form(point)!,
      ),
    ).toBe(true);
  });

  it("finds a ratchet key of a chain that was already received", async () => {
    const point = await curve_point();

    expect(
      session_already_on_chain(
        snapshot(await curve_point(), [], [point]),
        other_point_form(point)!,
      ),
    ).toBe(true);
  });

  it("does not match a different ratchet key", async () => {
    const point = await curve_point();

    expect(
      session_already_on_chain(snapshot(point, [point]), await curve_point()),
    ).toBe(false);
    expect(session_already_on_chain(snapshot(null, []), point)).toBe(false);
  });
});

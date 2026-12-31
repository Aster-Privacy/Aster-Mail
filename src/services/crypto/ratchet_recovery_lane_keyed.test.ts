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

const server = vi.hoisted(() => ({
  recipient_record: null as string | null,
  own_rows: [] as Array<{ record: string; sealed_private: string }>,
  puts: [] as Array<Record<string, string>>,
  lane_key_pins: new Set<string>(),
  lane_key_pin_unreadable: false,
  recipient_unavailable: false,
  recipient_empty: false,
  recipient_network_down: false,
}));

vi.mock("@/services/crypto/publish_owner", () => ({
  capture_publish_owner: () => "owner-user",
  publish_owner_is_current: async () => true,
}));

vi.mock("./ratchet_lane_sender_pin", () => ({
  lookup_lane_key_pin: async (email: string) => {
    if (server.lane_key_pin_unreadable) return "unreadable";

    return server.lane_key_pins.has(email) ? "pinned" : "unpinned";
  },
  pin_lane_key: async (email: string) => {
    server.lane_key_pins.add(email);
  },
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: async (url: string) => {
      if (url.includes("/lane-key/own?identity=")) {
        return { data: { keys: server.own_rows } };
      }
      if (url.includes("/lane-key?identity=")) {
        if (!url.includes("&email=")) {
          return { error: "bad request", status: 400 };
        }
        if (server.recipient_network_down) throw new TypeError("offline");
        if (server.recipient_unavailable) {
          return { error: "unavailable", status: 503 };
        }
        if (server.recipient_empty) return { data: { record: "" } };

        return server.recipient_record
          ? { data: { record: server.recipient_record } }
          : { error: "not found", code: "NOT_FOUND" };
      }

      return { error: "unexpected" };
    },
    put: async (_url: string, body: Record<string, string>) => {
      server.puts.push(body);

      return { data: { success: true } };
    },
  },
}));

import { derive_address_key_set } from "./address_identity_entry";
import { ensure_address_lane_keys } from "./address_lane_keys";
import { derive_address_key } from "./address_sender_identity";
import { array_to_base64, base64_to_array } from "./base64";
import { type EncryptedVault } from "./key_manager";
import { clear_vault_from_memory } from "./memory_key_store";
import {
  LANE_KEY_LIFETIME_SECONDS,
  build_lane_key,
  encode_lane_key_message,
  generate_lane_key,
  open_lane_key_private,
  seal_lane_key_private,
  verify_lane_key_record,
} from "./ratchet_lane_key";
import {
  LaneKeyLookupUnavailableError,
  ensure_lane_key_current,
  fetch_recipient_lane_key,
} from "./ratchet_lane_key_store";
import { LaneKeyRecordRefusedError } from "./ratchet_types";
import {
  open_recovery_lane,
  open_unauthenticated_recovery_lane,
  seal_recovery_lane,
  RECOVERY_LANE_VERSION,
  type RecoveryLaneData,
} from "./ratchet_recovery_lane";
import {
  open_keyed_recovery_lane,
  seal_keyed_recovery_lane,
} from "./ratchet_recovery_lane_keyed";
import { seal_lane_with_heal } from "./ratchet_send_io";
import vectors from "./recovery_lane_keyed_vectors.json";

const inputs = vectors.inputs;
const expected = vectors.expected;
const NOW = inputs.not_after - LANE_KEY_LIFETIME_SECONDS;
const own_keys = {
  identity_jwk: inputs.recipient_identity_jwk,
  identity_public: inputs.recipient_identity_public,
};
const RECIPIENT_EMAIL = "peer@astermail.org";
const sender = {
  identity_jwk: inputs.sender_identity_jwk,
  identity_public: inputs.sender_identity_public,
};

function vector_key() {
  return build_lane_key(
    inputs.recipient_identity_jwk,
    inputs.recipient_identity_public,
    inputs.lane_key_id,
    inputs.not_after,
    base64_to_array(inputs.lane_ec_private),
    base64_to_array(inputs.lane_kem_seed),
  );
}

function vector_randomness() {
  return {
    ephemeral_private: base64_to_array(inputs.ephemeral_private),
    kem_message: base64_to_array(inputs.kem_message),
    nonce: base64_to_array(inputs.lane_nonce),
  };
}

async function hex_sha256(bytes: Uint8Array): Promise<string> {
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));

  return Array.from(digest, (b) => b.toString(16).padStart(2, "0")).join("");
}

beforeEach(() => {
  clear_vault_from_memory();
  server.recipient_record = null;
  server.own_rows = [];
  server.puts = [];
  server.lane_key_pins.clear();
  server.lane_key_pin_unreadable = false;
  server.recipient_unavailable = false;
  server.recipient_empty = false;
  server.recipient_network_down = false;
  vi.useRealTimers();
});

describe("keyed recovery lane shared vectors", () => {
  it("builds the lane key record byte for byte", async () => {
    const built = vector_key();

    expect(built.record).toBe(expected.record);
    expect(built.secret.ec_public).toBe(expected.lane_ec_public);
    expect(built.secret.pq_public).toBe(expected.lane_pq_public);
    expect(array_to_base64(built.secret.pq_secret)).toBe(
      expected.lane_pq_secret,
    );
    expect(await hex_sha256(encode_lane_key_message(built.secret))).toBe(
      expected.record_message_sha256,
    );
  });

  it("seals the private half byte for byte and opens it again", async () => {
    const built = vector_key();
    const sealed = await seal_lane_key_private(
      inputs.recipient_identity_jwk,
      built.record,
      built.secret,
      base64_to_array(inputs.storage_nonce),
    );

    expect(sealed).toBe(expected.sealed_private);

    const opened = await open_lane_key_private(
      inputs.recipient_identity_jwk,
      expected.record,
      expected.sealed_private,
    );

    expect(array_to_base64(opened!.pq_secret)).toBe(expected.lane_pq_secret);
    expect(
      await open_lane_key_private(
        inputs.sender_identity_jwk,
        expected.record,
        expected.sealed_private,
      ),
    ).toBeNull();
  });

  it("seals the lane byte for byte", async () => {
    const lane = await seal_keyed_recovery_lane(
      inputs.plaintext,
      inputs.conversation_id,
      inputs.sender_identity_public,
      inputs.sender_identity_jwk,
      vector_key().secret,
      inputs.transcript,
      vector_randomness(),
    );

    expect(lane).toEqual(expected.lane);
  });

  it("opens the vector lane with the lane key", async () => {
    const opened = await open_keyed_recovery_lane(
      expected.lane as RecoveryLaneData,
      inputs.conversation_id,
      inputs.sender_identity_public,
      inputs.recipient_identity_jwk,
      vector_key().secret,
      inputs.transcript,
    );

    expect(opened).toBe(inputs.plaintext);
  });

  it("verifies the record only for its identity and lifetime", () => {
    const key = verify_lane_key_record(
      expected.record,
      inputs.recipient_identity_public,
      NOW,
    );

    expect(key?.lane_key_id).toBe(inputs.lane_key_id);
    expect(
      verify_lane_key_record(
        expected.record,
        inputs.sender_identity_public,
        NOW,
      ),
    ).toBeNull();
    expect(
      verify_lane_key_record(
        expected.record,
        inputs.recipient_identity_public,
        inputs.not_after,
      ),
    ).toBeNull();

    const tampered = base64_to_array(expected.record);

    tampered[60] ^= 1;
    expect(
      verify_lane_key_record(
        array_to_base64(tampered),
        inputs.recipient_identity_public,
        NOW,
      ),
    ).toBeNull();
  });

  it("refuses the high-S twin of a valid record signature", () => {
    const order = BigInt(
      "0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551",
    );
    const record = base64_to_array(expected.record);
    const s_at = record.length - 32;
    const s = BigInt(
      "0x" +
        Array.from(record.slice(s_at), (b) =>
          b.toString(16).padStart(2, "0"),
        ).join(""),
    );
    const high = (order - s).toString(16).padStart(64, "0");

    for (let i = 0; i < 32; i++) {
      record[s_at + i] = parseInt(high.slice(i * 2, i * 2 + 2), 16);
    }

    expect(
      verify_lane_key_record(
        array_to_base64(record),
        inputs.recipient_identity_public,
        NOW,
      ),
    ).toBeNull();
  });
});

describe("keyed lanes need the deletable lane key", () => {
  const lane = expected.lane as RecoveryLaneData;

  it("stays closed to the long-term identity keys alone", async () => {
    expect(
      await open_unauthenticated_recovery_lane(
        lane,
        inputs.conversation_id,
        inputs.sender_identity_public,
        own_keys,
        "",
      ),
    ).toBeNull();

    const other = generate_lane_key(
      inputs.recipient_identity_jwk,
      inputs.recipient_identity_public,
      NOW,
    ).secret;

    expect(
      await open_keyed_recovery_lane(
        { ...lane, lk: other.lane_key_id },
        inputs.conversation_id,
        inputs.sender_identity_public,
        inputs.recipient_identity_jwk,
        other,
        inputs.transcript,
      ),
    ).toBeNull();
  });

  it("opens through the account's stored lane key", async () => {
    server.own_rows = [
      { record: expected.record, sealed_private: expected.sealed_private },
    ];

    expect(
      await open_recovery_lane(
        lane,
        inputs.conversation_id,
        inputs.sender_identity_public,
        own_keys,
        "",
        inputs.transcript,
      ),
    ).toBe(inputs.plaintext);
  });

  it("stays closed once the lane key is deleted", async () => {
    expect(
      await open_recovery_lane(
        lane,
        inputs.conversation_id,
        inputs.sender_identity_public,
        own_keys,
        "",
        inputs.transcript,
      ),
    ).toBeNull();
  });

  it("rejects a changed transcript", async () => {
    server.own_rows = [
      { record: expected.record, sealed_private: expected.sealed_private },
    ];

    expect(
      await open_recovery_lane(
        lane,
        inputs.conversation_id,
        inputs.sender_identity_public,
        own_keys,
        "",
        { ...inputs.transcript, message_number: 6 },
      ),
    ).toBeNull();
  });
});

describe("sending picks the lane format from the recipient", () => {
  it("seals a keyed lane when the recipient publishes a lane key", async () => {
    vi.useFakeTimers({ now: NOW * 1000, toFake: ["Date"] });
    server.recipient_record = expected.record;

    const lane = await seal_lane_with_heal(
      inputs.plaintext,
      inputs.conversation_id,
      sender,
      RECIPIENT_EMAIL,
      { identity_public: inputs.recipient_identity_public },
      inputs.transcript,
    );

    expect(lane?.v).toBe(2);
    expect(lane?.lk).toBe(inputs.lane_key_id);
    expect(lane?.ciphertext).toBeUndefined();
  });

  it("looks the lane key up again after a failed lookup", async () => {
    vi.useFakeTimers({ now: NOW * 1000, toFake: ["Date"] });
    server.recipient_unavailable = true;

    const send = () =>
      seal_lane_with_heal(
        inputs.plaintext,
        inputs.conversation_id,
        sender,
        RECIPIENT_EMAIL,
        { identity_public: inputs.recipient_identity_public },
        inputs.transcript,
      );

    await expect(send()).rejects.toThrow();

    server.recipient_unavailable = false;
    server.recipient_record = expected.record;

    expect((await send())?.v).toBe(2);
  });

  it("refuses to fall back when the published record does not verify", async () => {
    vi.useFakeTimers({ now: NOW * 1000, toFake: ["Date"] });
    const tampered = base64_to_array(expected.record);

    tampered[tampered.length - 1] ^= 0xff;
    server.recipient_record = array_to_base64(tampered);

    await expect(
      seal_lane_with_heal(
        inputs.plaintext,
        inputs.conversation_id,
        sender,
        RECIPIENT_EMAIL,
        { identity_public: inputs.recipient_identity_public },
        inputs.transcript,
      ),
    ).rejects.toThrow();
  });

  it("reads a 200 with an empty record as no lane key", async () => {
    server.recipient_empty = true;

    const lane = await seal_lane_with_heal(
      inputs.plaintext,
      inputs.conversation_id,
      sender,
      RECIPIENT_EMAIL,
      { identity_public: inputs.recipient_identity_public },
      inputs.transcript,
    );

    expect(lane?.v).toBe(RECOVERY_LANE_VERSION);
  });

  it("refuses a record that fails verification as a final answer", async () => {
    vi.useFakeTimers({ now: NOW * 1000, toFake: ["Date"] });
    const tampered = base64_to_array(expected.record);

    tampered[tampered.length - 1] ^= 0xff;
    server.recipient_record = array_to_base64(tampered);

    const refusal = await fetch_recipient_lane_key(
      "refused-" + inputs.recipient_identity_public,
      "bob@example.com",
    ).catch((err: unknown) => err);

    expect(refusal).toBeInstanceOf(LaneKeyRecordRefusedError);
    expect(refusal).not.toBeInstanceOf(LaneKeyLookupUnavailableError);
  });

  it("reports a network error or a 5xx as unavailable", async () => {
    server.recipient_network_down = true;
    await expect(
      fetch_recipient_lane_key(
        "offline-" + inputs.recipient_identity_public,
        "bob@example.com",
      ),
    ).rejects.toBeInstanceOf(LaneKeyLookupUnavailableError);

    server.recipient_network_down = false;
    server.recipient_unavailable = true;
    await expect(
      fetch_recipient_lane_key(
        "down-" + inputs.recipient_identity_public,
        "bob@example.com",
      ),
    ).rejects.toBeInstanceOf(LaneKeyLookupUnavailableError);
  });

  it("keeps the current lane format when no lane key is published", async () => {
    const lane = await seal_lane_with_heal(
      inputs.plaintext,
      inputs.conversation_id,
      sender,
      RECIPIENT_EMAIL,
      { identity_public: inputs.recipient_identity_public },
      inputs.transcript,
    );

    expect(lane?.v).toBe(RECOVERY_LANE_VERSION);
    expect(
      await open_recovery_lane(
        lane!,
        inputs.conversation_id,
        inputs.sender_identity_public,
        own_keys,
        "",
        inputs.transcript,
      ),
    ).toBe(inputs.plaintext);
  });

  it("still opens lanes written by the current release", async () => {
    const lane = await seal_recovery_lane(
      inputs.plaintext,
      inputs.conversation_id,
      inputs.sender_identity_public,
      { identity_public: inputs.recipient_identity_public },
      inputs.sender_identity_jwk,
      inputs.transcript,
    );

    expect(
      await open_recovery_lane(
        lane,
        inputs.conversation_id,
        inputs.sender_identity_public,
        own_keys,
        "",
        inputs.transcript,
      ),
    ).toBe(inputs.plaintext);
  });
});

describe("a recipient seen with a lane key", () => {
  async function send() {
    return seal_lane_with_heal(
      inputs.plaintext,
      inputs.conversation_id,
      sender,
      RECIPIENT_EMAIL,
      { identity_public: inputs.recipient_identity_public },
      inputs.transcript,
    );
  }

  it("gets no identity-sealed lane once the key is withheld", async () => {
    vi.useFakeTimers({ now: NOW * 1000, toFake: ["Date"] });
    server.recipient_record = expected.record;

    expect((await send())?.v).toBe(2);
    expect(server.lane_key_pins.has(RECIPIENT_EMAIL)).toBe(true);

    clear_vault_from_memory();
    server.recipient_record = null;

    expect(await send()).toBeUndefined();
  });

  it("gets no identity-sealed lane when the pin cannot be read", async () => {
    server.lane_key_pin_unreadable = true;

    expect(await send()).toBeUndefined();
  });
});

describe("lane key rotation", () => {
  it("publishes a new key when none is current", async () => {
    vi.useFakeTimers({ now: NOW * 1000, toFake: ["Date"] });

    expect(
      await ensure_lane_key_current(
        inputs.recipient_identity_jwk,
        inputs.recipient_identity_public,
      ),
    ).toBe(true);
    expect(server.puts).toHaveLength(1);

    const now = Math.floor(Date.now() / 1000);
    const key = verify_lane_key_record(
      server.puts[0].record,
      inputs.recipient_identity_public,
      now,
    );

    expect(key?.not_after).toBe(now + LANE_KEY_LIFETIME_SECONDS);
    expect(
      await open_lane_key_private(
        inputs.recipient_identity_jwk,
        server.puts[0].record,
        server.puts[0].sealed_private,
      ),
    ).not.toBeNull();
  });

  it("keeps a key younger than the rotation age", async () => {
    vi.useFakeTimers({ now: NOW * 1000, toFake: ["Date"] });
    server.own_rows = [
      { record: expected.record, sealed_private: expected.sealed_private },
    ];

    expect(
      await ensure_lane_key_current(
        inputs.recipient_identity_jwk,
        inputs.recipient_identity_public,
      ),
    ).toBe(false);
    expect(server.puts).toHaveLength(0);
  });

  it("rotates past an own row signed by another key", async () => {
    vi.useFakeTimers({ now: NOW * 1000, toFake: ["Date"] });

    const forged = build_lane_key(
      inputs.sender_identity_jwk,
      inputs.recipient_identity_public,
      inputs.lane_key_id,
      NOW + 20 * LANE_KEY_LIFETIME_SECONDS,
      base64_to_array(inputs.lane_ec_private),
      base64_to_array(inputs.lane_kem_seed),
    );

    server.own_rows = [
      {
        record: forged.record,
        sealed_private: await seal_lane_key_private(
          inputs.recipient_identity_jwk,
          forged.record,
          forged.secret,
        ),
      },
    ];

    expect(
      await ensure_lane_key_current(
        inputs.recipient_identity_jwk,
        inputs.recipient_identity_public,
      ),
    ).toBe(true);
    expect(server.puts).toHaveLength(1);
  });

  it("rotates past an own row whose private half this device cannot open", async () => {
    vi.useFakeTimers({ now: NOW * 1000, toFake: ["Date"] });
    server.own_rows = [
      {
        record: expected.record,
        sealed_private: array_to_base64(new Uint8Array(64)),
      },
    ];

    expect(
      await ensure_lane_key_current(
        inputs.recipient_identity_jwk,
        inputs.recipient_identity_public,
      ),
    ).toBe(true);
    expect(server.puts).toHaveLength(1);
  });

  it("refuses a sealed private half whose post-quantum secret is for another key", async () => {
    const built = vector_key();
    const other = generate_lane_key(
      inputs.recipient_identity_jwk,
      inputs.recipient_identity_public,
      NOW,
    );
    const sealed = await seal_lane_key_private(
      inputs.recipient_identity_jwk,
      built.record,
      { ...built.secret, pq_secret: other.secret.pq_secret },
    );

    expect(
      await open_lane_key_private(
        inputs.recipient_identity_jwk,
        built.record,
        sealed,
      ),
    ).toBeNull();
  });
});

describe("address identities", () => {
  const ADDRESS = "shop@astermail.org";
  const signed_prekey = derive_address_key(
    inputs.recipient_identity_jwk,
    "signed-prekey@astermail.org",
  )!;
  const account = {
    ratchet_identity_key: inputs.recipient_identity_jwk,
    ratchet_identity_public: inputs.recipient_identity_public,
    ratchet_signed_prekey: signed_prekey.identity_jwk,
    ratchet_signed_prekey_public: signed_prekey.identity_public,
  };
  const address_keys = derive_address_key_set(account, ADDRESS)!;

  it("publish a lane key bound to the address identity", async () => {
    await ensure_address_lane_keys(account as EncryptedVault, ADDRESS);

    const now = Math.floor(Date.now() / 1000);

    expect(server.puts).toHaveLength(1);
    expect(
      verify_lane_key_record(
        server.puts[0].record,
        address_keys.ratchet_identity_public,
        now,
      ),
    ).not.toBeNull();
    expect(
      verify_lane_key_record(
        server.puts[0].record,
        inputs.recipient_identity_public,
        now,
      ),
    ).toBeNull();
  });

  it("receive keyed lanes sent to the address", async () => {
    await ensure_address_lane_keys(account as EncryptedVault, ADDRESS);
    server.recipient_record = server.puts[0].record;
    server.own_rows = [...server.puts] as typeof server.own_rows;

    const lane = await seal_lane_with_heal(
      inputs.plaintext,
      inputs.conversation_id,
      sender,
      ADDRESS,
      { identity_public: address_keys.ratchet_identity_public },
      inputs.transcript,
    );

    expect(lane?.v).toBe(2);
    expect(
      await open_recovery_lane(
        lane!,
        inputs.conversation_id,
        inputs.sender_identity_public,
        {
          identity_jwk: address_keys.ratchet_identity_key,
          identity_public: address_keys.ratchet_identity_public,
        },
        "",
        inputs.transcript,
      ),
    ).toBe(inputs.plaintext);
  });
});

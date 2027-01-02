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

import * as openpgp from "openpgp";
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

const server = vi.hoisted(() => ({
  active: new Set<string>(),
  bundle_puts: [] as Array<Record<string, string | null>>,
  lane_puts: [] as Array<{ record: string; sealed_private: string }>,
  own_rows: new Map<
    string,
    Array<{ record: string; sealed_private: string }>
  >(),
  lane_unavailable: false,
  lane_refused: false,
}));

vi.mock("@/services/crypto/publish_owner", () => ({
  capture_publish_owner: () => "owner-user",
  publish_owner_is_current: async () => true,
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: async (url: string) => {
      if (url.includes("/lane-key/own?identity=")) {
        if (server.lane_unavailable) return { error: "unavailable" };

        const identity = decodeURIComponent(url.split("identity=")[1]);

        return { data: { keys: server.own_rows.get(identity) ?? [] } };
      }

      return { error: "unexpected" };
    },
    put: async (url: string, body: Record<string, string | null>) => {
      if (url.endsWith("/ratchet/address-bundle")) {
        server.bundle_puts.push(body);

        return {
          data: {
            success: true,
            active: server.active.has(body.address as string),
          },
        };
      }

      if (url.endsWith("/ratchet/lane-key")) {
        if (server.lane_refused) return { error: "unavailable" };

        server.lane_puts.push(
          body as { record: string; sealed_private: string },
        );

        return { data: { success: true } };
      }

      return { error: "unexpected" };
    },
  },
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  get_passphrase_from_memory: () => "lane passphrase",
}));

vi.mock("@/services/crypto/handshake_keys/bundle_signing", () => ({
  owner_signing_key: async (vault: EncryptedVault) => vault.identity_key,
}));

import {
  account_key_set,
  address_entry_forms,
  derive_address_key_set,
} from "./address_identity_entry";
import {
  clear_address_identity_directory_state,
  publish_address_entries,
} from "./address_identity_directory";
import { derive_address_key } from "./address_sender_identity";
import { were_address_rows_tried } from "./address_lane_keys";
import {
  open_lane_key_private,
  verify_lane_key_record,
} from "./ratchet_lane_key";
import { clear_vault_from_memory } from "./memory_key_store";
import vectors from "./recovery_lane_keyed_vectors.json";

const ALIASES = [
  "shop@astermail.org",
  "shop+news@astermail.org",
  "pat@example.com",
];
const INACTIVE_ALIAS = "later@example.com";

const signed_prekey = derive_address_key(
  vectors.inputs.recipient_identity_jwk,
  "signed-prekey@astermail.org",
)!;

let vault: EncryptedVault;

function lane_record_for(identity_public: string) {
  const now = Math.floor(Date.now() / 1000);

  return server.lane_puts.find(
    (put) => verify_lane_key_record(put.record, identity_public, now) !== null,
  );
}

describe("address entries and lane keys together", () => {
  beforeAll(async () => {
    const owner = await openpgp.generateKey({
      type: "ecc",
      curve: "ed25519Legacy",
      userIDs: [{ name: "owner", email: "real@astermail.org" }],
      passphrase: "lane passphrase",
      format: "armored",
    });

    vault = {
      identity_key: owner.privateKey,
      ratchet_identity_key: vectors.inputs.recipient_identity_jwk,
      ratchet_identity_public: vectors.inputs.recipient_identity_public,
      ratchet_signed_prekey: signed_prekey.identity_jwk,
      ratchet_signed_prekey_public: signed_prekey.identity_public,
    } as EncryptedVault;
  });

  beforeEach(() => {
    clear_address_identity_directory_state();
    localStorage.clear();
    server.active.clear();
    server.bundle_puts.length = 0;
    server.lane_puts.length = 0;
    server.own_rows.clear();
    server.lane_unavailable = false;
    server.lane_refused = false;
    clear_vault_from_memory();
  });

  it("publishes a lane key for every form of every alias whose entry goes active", async () => {
    ALIASES.forEach((alias) =>
      address_entry_forms(alias).forEach((form) => server.active.add(form)),
    );

    await publish_address_entries(vault, ALIASES);

    const account = account_key_set(vault)!;
    const forms = ALIASES.flatMap(address_entry_forms);

    for (const alias of ALIASES) {
      const bundle = server.bundle_puts.find((put) => put.address === alias);

      expect(bundle?.owner_signature).toBeTruthy();
    }

    for (const form of new Set(forms)) {
      const derived = derive_address_key_set(account, form)!;
      const lane = lane_record_for(derived.ratchet_identity_public);

      expect(lane, form).toBeDefined();
      expect(
        await open_lane_key_private(
          derived.ratchet_identity_key,
          lane!.record,
          lane!.sealed_private,
        ),
      ).not.toBeNull();
      expect(
        server.bundle_puts.some(
          (put) => put.kem_identity_key === derived.ratchet_identity_public,
        ),
      ).toBe(true);
    }

    expect(
      lane_record_for(vectors.inputs.recipient_identity_public),
    ).toBeUndefined();
  });

  it("publishes no lane key for an alias whose entry is not active", async () => {
    server.active.add(ALIASES[0]);

    expect(
      await publish_address_entries(vault, [ALIASES[0], INACTIVE_ALIAS]),
    ).toBe(true);
    expect(were_address_rows_tried(vault, ALIASES[0])).toBe(true);
    expect(were_address_rows_tried(vault, INACTIVE_ALIAS)).toBe(false);

    const account = account_key_set(vault)!;
    const inactive = derive_address_key_set(account, INACTIVE_ALIAS)!;
    const active = derive_address_key_set(account, ALIASES[0])!;

    expect(
      server.bundle_puts.some((put) => put.address === INACTIVE_ALIAS),
    ).toBe(true);
    expect(lane_record_for(inactive.ratchet_identity_public)).toBeUndefined();
    expect(lane_record_for(active.ratchet_identity_public)).toBeDefined();
  });

  it("keeps the published entry when a lane key upload fails", async () => {
    server.active.add(ALIASES[2]);
    server.lane_refused = true;

    expect(await publish_address_entries(vault, [ALIASES[2]])).toBe(true);
    expect(were_address_rows_tried(vault, ALIASES[2])).toBe(true);
    await publish_address_entries(vault, [ALIASES[2]]);

    expect(
      server.bundle_puts.filter((put) => put.address === ALIASES[2]),
    ).toHaveLength(1);
    expect(server.lane_puts).toHaveLength(0);
  });

  it("lists the lane keys again ten minutes after a listing failed", async () => {
    server.active.add(ALIASES[2]);
    server.lane_unavailable = true;

    expect(await publish_address_entries(vault, [ALIASES[2]])).toBe(false);
    server.lane_unavailable = false;
    expect(await publish_address_entries(vault, [ALIASES[2]])).toBe(false);
    expect(server.lane_puts).toHaveLength(0);

    vi.useFakeTimers({ now: Date.now() + 11 * 60 * 1000, toFake: ["Date"] });
    try {
      expect(await publish_address_entries(vault, [ALIASES[2]])).toBe(true);
      expect(server.lane_puts).toHaveLength(1);
      expect(await publish_address_entries(vault, [ALIASES[2]])).toBe(true);
    } finally {
      vi.useRealTimers();
    }
    expect(server.lane_puts).toHaveLength(1);
  });

  it("keeps the published entry when the lane keys can't be listed", async () => {
    server.active.add(ALIASES[2]);
    server.lane_unavailable = true;

    expect(await publish_address_entries(vault, [ALIASES[2]])).toBe(false);
    expect(were_address_rows_tried(vault, ALIASES[2])).toBe(false);
    await publish_address_entries(vault, [ALIASES[2]]);

    expect(
      server.bundle_puts.filter((put) => put.address === ALIASES[2]),
    ).toHaveLength(1);
    expect(server.lane_puts).toHaveLength(0);
  });
});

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
import * as openpgp from "openpgp";
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

const PASSPHRASE = "external key service passphrase";
const ADDRESS = "owner@astermail.org";

const h = vi.hoisted(() => ({
  owner: "user-a" as string | null,
  vault: { data_kek: "" } as { data_kek: string } | null,
  cache: new Map<string, unknown>(),
  put_results: [] as unknown[],
  on_challenge: null as null | (() => void),
  on_put: null as null | (() => void),
  verifying: true,
  prompts: [] as string[],
  declines: false,
}));

vi.mock("@/services/crypto/storage_write_key", () => ({
  load_verifying_storage_key_bytes: async () =>
    h.verifying && h.vault?.data_kek
      ? Uint8Array.from(atob(h.vault.data_kek), (c) => c.charCodeAt(0))
      : null,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => h.vault,
  get_vault_owner_id: () => h.owner,
  is_master_key_vault: (vault: { data_kek?: string } | null) =>
    !!vault?.data_kek,
  on_vault_cleared: vi.fn(() => () => {}),
}));

vi.mock("@/services/crypto/openpgp_loader", () => ({
  load_openpgp: async () => await import("openpgp"),
}));

vi.mock("@/services/api/account_key", () => ({
  get_account_key_capabilities: async () => ({ external_pgp_keys: true }),
}));

vi.mock("@/services/crypto/external_pgp_cache", () => ({
  read_cached_external_key: async (user_id: string) =>
    h.cache.get(user_id) ?? null,
  write_cached_external_key: async (record: { user_id: string }) => {
    h.cache.set(record.user_id, record);
  },
  remove_cached_external_key: async (user_id: string) => {
    h.cache.delete(user_id);
  },
}));

vi.mock("@/workers/pgp_decrypt_pool", () => ({
  reset_pgp_decrypt_pool: vi.fn(),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async () => ({ data: { key: null } })),
    post: vi.fn(async (url: string) => {
      if (url.endsWith("/challenge")) {
        h.on_challenge?.();

        return { data: { challenge: "challenge-1", expires_at: "" } };
      }

      return { data: {} };
    }),
    put: vi.fn(async () => {
      h.on_put?.();

      return h.put_results.shift() ?? { data: {} };
    }),
    delete: vi.fn(async () => ({ data: {} })),
  },
}));

import { api_client } from "@/services/api/client";
import { reset_pgp_decrypt_pool } from "@/workers/pgp_decrypt_pool";
import {
  KEY_PUBLISH_DECLINED,
  KEY_PUBLISH_NO_PROMPT,
  register_key_publish_prompt,
} from "@/services/crypto/key_publish_step_up";
import {
  clear_external_pgp_key,
  delete_external_key,
  export_external_public_key,
  get_external_decryption_keys,
  get_external_key_state,
  get_external_signing_key,
  prepare_external_key_import,
  replace_external_key,
  resolve_external_signing_key,
  set_external_key_published,
  submit_external_key_revocation,
  upload_external_key,
} from "@/services/crypto/external_pgp_key";

let first_armored: string;
let second_armored: string;
let unregister_prompt: () => void = () => undefined;

async function make_armored(): Promise<string> {
  const { privateKey } = await openpgp.generateKey({
    type: "ecc",
    curve: "ed25519Legacy",
    userIDs: [{ email: ADDRESS }],
    passphrase: PASSPHRASE,
    format: "armored",
  });

  return privateKey;
}

function prepare(armored: string) {
  return prepare_external_key_import(armored, PASSPHRASE, ADDRESS);
}

function fingerprint_of(armored: string): Promise<string> {
  return openpgp
    .readPrivateKey({ armoredKey: armored })
    .then((key) => key.getFingerprint().toLowerCase());
}

beforeAll(async () => {
  first_armored = await make_armored();
  second_armored = await make_armored();
}, 60_000);

beforeEach(() => {
  clear_external_pgp_key();
  h.owner = "user-a";
  h.vault = { data_kek: btoa(String.fromCharCode(...new Uint8Array(32).fill(7))) };
  h.cache.clear();
  h.put_results = [];
  h.on_challenge = null;
  h.on_put = null;
  h.verifying = true;
  h.prompts = [];
  h.declines = false;
  unregister_prompt = register_key_publish_prompt(async (purpose, submit) => {
    h.prompts.push(purpose);
    if (h.declines) return;
    await submit({ password_hash: "hash-1", totp_code: "123456" });
  });
  vi.mocked(api_client.put).mockClear();
  vi.mocked(api_client.post).mockClear();
  vi.mocked(api_client.delete).mockClear();
  vi.mocked(api_client.get).mockClear();
  vi.mocked(reset_pgp_decrypt_pool).mockClear();
});

afterEach(() => {
  unregister_prompt();
  vi.restoreAllMocks();
});

interface put_body {
  public_key_armored: string;
  replaces_fingerprint?: string;
}

function put_body(index: number): put_body {
  return vi.mocked(api_client.put).mock.calls[index][1] as put_body;
}

async function server_record(
  armored: string,
  overrides: Record<string, unknown>,
): Promise<Record<string, unknown>> {
  return {
    fingerprint: await fingerprint_of(armored),
    key_id: "",
    algorithm: "ed25519",
    key_size: 256,
    public_key_armored: (await openpgp.readPrivateKey({ armoredKey: armored }))
      .toPublic()
      .armor(),
    wrapped_private_key: "wrapped",
    created_at: new Date().toISOString(),
    expires_at: null,
    published: false,
    uid_mismatch: false,
    ...overrides,
  };
}

describe("external key storage key", () => {
  it("refuses to wrap the key without a verifying storage key", async () => {
    const prepared = await prepare(first_armored);

    h.verifying = false;

    const result = await upload_external_key(prepared);

    expect(result).toEqual({ ok: false, code: "MASTER_KEY_REQUIRED" });
    expect(api_client.post).not.toHaveBeenCalled();
    expect(api_client.put).not.toHaveBeenCalled();
    expect(get_external_signing_key()).toBeNull();
  });

  it("wraps the key when the storage key verifies", async () => {
    const result = await upload_external_key(await prepare(first_armored));

    expect(result.ok).toBe(true);
    expect(api_client.put).toHaveBeenCalledTimes(1);
  });
});

describe("external key account switching", () => {
  it("does not adopt the key when the account changes before the upload", async () => {
    const prepared = await prepare(first_armored);

    h.on_challenge = () => {
      h.owner = "user-b";
    };

    const result = await upload_external_key(prepared);

    expect(result.ok).toBe(false);
    expect(api_client.put).not.toHaveBeenCalled();
    expect(get_external_signing_key()).toBeNull();
    expect(get_external_decryption_keys()).toEqual([]);
    expect(h.cache.has("user-b")).toBe(false);
  });

  it("does not adopt the key when the account changes during the upload", async () => {
    const prepared = await prepare(first_armored);

    h.on_put = () => {
      h.owner = "user-b";
    };

    const result = await upload_external_key(prepared);

    expect(result.ok).toBe(false);
    expect(get_external_key_state().status).toBe("none");
    expect(get_external_decryption_keys()).toEqual([]);
    expect(h.cache.has("user-b")).toBe(false);
  });

  it("keeps publish changes out of another account's state", async () => {
    expect((await upload_external_key(await prepare(first_armored))).ok).toBe(
      true,
    );

    vi.mocked(api_client.post).mockImplementationOnce(async () => {
      h.owner = "user-b";

      return { data: {} } as never;
    });

    await set_external_key_published(true);

    expect(h.cache.has("user-b")).toBe(false);
    expect(
      (h.cache.get("user-a") as { published: boolean }).published,
    ).toBe(true);
  });
});

describe("replacing an external key", () => {
  it("updates the same key in place and keeps it published", async () => {
    expect((await upload_external_key(await prepare(first_armored))).ok).toBe(
      true,
    );
    await set_external_key_published(true);

    const result = await replace_external_key(await prepare(first_armored));

    expect(result.ok).toBe(true);
    expect(api_client.delete).not.toHaveBeenCalled();
    expect(get_external_key_state().record?.published).toBe(true);
    expect(get_external_signing_key()).not.toBeNull();
  });

  it("keeps the previous key when the replacement upload fails", async () => {
    const first_fingerprint = await fingerprint_of(first_armored);

    expect((await upload_external_key(await prepare(first_armored))).ok).toBe(
      true,
    );
    await set_external_key_published(true);
    vi.mocked(api_client.put).mockClear();

    h.put_results = [{ error: "failed", status: 500 }];

    const result = await replace_external_key(await prepare(second_armored));

    expect(result.ok).toBe(false);
    expect(api_client.delete).not.toHaveBeenCalled();
    expect(api_client.put).toHaveBeenCalledTimes(1);
    expect(put_body(0).replaces_fingerprint).toBe(first_fingerprint);

    const state = get_external_key_state();

    expect(state.status).toBe("ready");
    expect(state.record?.fingerprint.toLowerCase()).toBe(first_fingerprint);
    expect(state.record?.published).toBe(true);
    expect(
      get_external_signing_key()?.getFingerprint().toLowerCase(),
    ).toBe(first_fingerprint);
    expect(reset_pgp_decrypt_pool).not.toHaveBeenCalled();
  });

  it("replaces a different key in one request without deleting it", async () => {
    const first_fingerprint = await fingerprint_of(first_armored);

    expect((await upload_external_key(await prepare(first_armored))).ok).toBe(
      true,
    );
    await set_external_key_published(true);
    vi.mocked(api_client.put).mockClear();

    const result = await replace_external_key(await prepare(second_armored));

    expect(result.ok).toBe(true);
    expect(api_client.delete).not.toHaveBeenCalled();
    expect(api_client.put).toHaveBeenCalledTimes(1);
    expect(put_body(0).replaces_fingerprint).toBe(first_fingerprint);

    const sent = await openpgp.readKey({
      armoredKey: put_body(0).public_key_armored,
    });

    expect(sent.getFingerprint().toLowerCase()).toBe(
      await fingerprint_of(second_armored),
    );
    expect(get_external_key_state().record?.fingerprint.toLowerCase()).toBe(
      await fingerprint_of(second_armored),
    );
    expect(get_external_key_state().record?.published).toBe(false);
    expect(reset_pgp_decrypt_pool).toHaveBeenCalledTimes(1);
  });

  it("asks for the password and sends it when the server requires it", async () => {
    expect((await upload_external_key(await prepare(first_armored))).ok).toBe(
      true,
    );
    vi.mocked(api_client.put).mockClear();

    h.put_results = [
      { error: "failed", status: 403, server_code: "STEP_UP_REQUIRED" },
    ];

    const result = await replace_external_key(await prepare(second_armored));

    expect(result.ok).toBe(true);
    expect(h.prompts).toEqual(["protection_change"]);
    expect(api_client.put).toHaveBeenCalledTimes(2);
    expect(put_body(0)).not.toHaveProperty("password_hash");
    expect(put_body(1)).toHaveProperty("password_hash", "hash-1");
    expect(put_body(1).replaces_fingerprint).toBe(
      await fingerprint_of(first_armored),
    );
  });

  it("keeps the previous key when the password prompt is declined", async () => {
    const first_fingerprint = await fingerprint_of(first_armored);

    expect((await upload_external_key(await prepare(first_armored))).ok).toBe(
      true,
    );

    h.declines = true;
    h.put_results = [
      { error: "failed", status: 403, server_code: "STEP_UP_REQUIRED" },
    ];

    const result = await replace_external_key(await prepare(second_armored));

    expect(result).toMatchObject({ ok: false, code: "STEP_UP_REQUIRED" });
    expect(get_external_key_state().record?.fingerprint.toLowerCase()).toBe(
      first_fingerprint,
    );
    expect(reset_pgp_decrypt_pool).not.toHaveBeenCalled();
  });

  it("does not send a replacement fingerprint for the first upload", async () => {
    expect((await upload_external_key(await prepare(first_armored))).ok).toBe(
      true,
    );

    expect(put_body(0).replaces_fingerprint).toBeUndefined();
  });
});

describe("removing an external key", () => {
  it("resets the decrypt pool after a purge", async () => {
    expect((await upload_external_key(await prepare(first_armored))).ok).toBe(
      true,
    );

    const result = await delete_external_key(true);

    expect(result.ok).toBe(true);
    expect(reset_pgp_decrypt_pool).toHaveBeenCalledTimes(1);
    expect(get_external_decryption_keys()).toEqual([]);
  });
});

describe("choosing the signing key", () => {
  it("does not sign with an unpublished key", async () => {
    expect((await upload_external_key(await prepare(first_armored))).ok).toBe(
      true,
    );

    expect(get_external_signing_key()).toBeNull();
    expect(await resolve_external_signing_key()).toBeNull();
  });

  it("does not sign with a key whose record has expired", async () => {
    h.put_results = [
      {
        data: await server_record(first_armored, {
          published: true,
          expires_at: new Date(Date.now() - 60_000).toISOString(),
        }),
      },
    ];

    expect((await upload_external_key(await prepare(first_armored))).ok).toBe(
      true,
    );
    expect(get_external_key_state().record?.published).toBe(true);
    expect(get_external_signing_key()).toBeNull();
    expect(await resolve_external_signing_key()).toBeNull();
  });

  it("signs with a published key that has not expired", async () => {
    expect((await upload_external_key(await prepare(first_armored))).ok).toBe(
      true,
    );
    await set_external_key_published(true);

    expect(
      (await resolve_external_signing_key())?.getFingerprint().toLowerCase(),
    ).toBe(await fingerprint_of(first_armored));
    expect(api_client.get).not.toHaveBeenCalled();
  });

  it("checks the latest record before signing with a stale one", async () => {
    expect((await upload_external_key(await prepare(first_armored))).ok).toBe(
      true,
    );
    await set_external_key_published(true);

    const later = Date.now() + 10 * 60 * 1000;

    vi.spyOn(Date, "now").mockReturnValue(later);
    vi.mocked(api_client.get).mockResolvedValueOnce({
      data: {
        key: await server_record(first_armored, { published: false }),
      },
    } as never);

    expect(await resolve_external_signing_key()).toBeNull();
    expect(api_client.get).toHaveBeenCalledTimes(1);
    expect(get_external_key_state().record?.published).toBe(false);
  });
});

describe("exporting the external public key", () => {
  it("exports the public half of the unlocked key", async () => {
    expect((await upload_external_key(await prepare(first_armored))).ok).toBe(
      true,
    );

    const exported = await openpgp.readKey({
      armoredKey: export_external_public_key()!,
    });

    expect(exported.isPrivate()).toBe(false);
    expect(exported.getFingerprint().toLowerCase()).toBe(
      await fingerprint_of(first_armored),
    );
  });

  it("ignores a public key the server swapped into the record", async () => {
    expect((await upload_external_key(await prepare(first_armored))).ok).toBe(
      true,
    );
    await set_external_key_published(true);

    const server_armored = (
      await openpgp.readPrivateKey({ armoredKey: second_armored })
    )
      .toPublic()
      .armor();

    vi.spyOn(Date, "now").mockReturnValue(Date.now() + 10 * 60 * 1000);
    vi.mocked(api_client.get).mockResolvedValueOnce({
      data: {
        key: await server_record(first_armored, {
          published: true,
          public_key_armored: server_armored,
        }),
      },
    } as never);
    await resolve_external_signing_key();

    expect(get_external_key_state().record?.public_key_armored).toBe(
      server_armored,
    );

    const exported = await openpgp.readKey({
      armoredKey: export_external_public_key()!,
    });

    expect(exported.getFingerprint().toLowerCase()).toBe(
      await fingerprint_of(first_armored),
    );
    expect(export_external_public_key()).not.toBe(server_armored);
  });

  it("exports nothing when no key is unlocked", () => {
    expect(export_external_public_key()).toBeNull();
  });
});

describe("submitting a revocation for the stored key", () => {
  async function revoked_versions(armored: string) {
    const key = await openpgp.decryptKey({
      privateKey: await openpgp.readPrivateKey({ armoredKey: armored }),
      passphrase: PASSPHRASE,
    });
    const revoked = await openpgp.revokeKey({ key, format: "object" });
    const certificate = await openpgp.readKey({
      armoredKey: revoked.publicKey.armor(),
    });
    const packets = new openpgp.PacketList<openpgp.SignaturePacket>();

    packets.push(certificate.revocationSignatures[0]);
    const bare = `:${openpgp.armor(openpgp.enums.armor.publicKey, packets.write())}`;

    return { key_file: revoked.publicKey.armor(), certificate: bare };
  }

  function encode(text: string): Uint8Array {
    return new TextEncoder().encode(text);
  }

  async function sent_key(): Promise<openpgp.Key> {
    const body = vi.mocked(api_client.put).mock.calls.at(-1)?.[1] as {
      public_key_armored: string;
      wrapped_private_key: string;
      challenge_signature: string;
    };

    expect(body.wrapped_private_key).toBe("");
    expect(body.challenge_signature).toBe("");

    return openpgp.readKey({ armoredKey: body.public_key_armored });
  }

  it("sends the revoked public key and marks the key unpublished", async () => {
    expect((await upload_external_key(await prepare(first_armored))).ok).toBe(
      true,
    );
    await set_external_key_published(true);
    vi.mocked(api_client.put).mockClear();

    const { key_file } = await revoked_versions(first_armored);
    const result = await submit_external_key_revocation(encode(key_file));

    expect(result?.ok).toBe(true);
    const sent = await sent_key();

    expect(await sent.isRevoked()).toBe(true);
    expect(sent.getFingerprint().toLowerCase()).toBe(
      await fingerprint_of(first_armored),
    );
    expect(sent.isPrivate()).toBe(false);
    expect(get_external_key_state().record?.published).toBe(false);
  });

  it("applies a bare revocation certificate to the stored key", async () => {
    expect((await upload_external_key(await prepare(first_armored))).ok).toBe(
      true,
    );
    vi.mocked(api_client.put).mockClear();

    const { certificate } = await revoked_versions(first_armored);
    const result = await submit_external_key_revocation(encode(certificate));

    expect(result?.ok).toBe(true);
    expect(await (await sent_key()).isRevoked()).toBe(true);
  });

  it("ignores a revocation for a different key", async () => {
    expect((await upload_external_key(await prepare(first_armored))).ok).toBe(
      true,
    );
    vi.mocked(api_client.put).mockClear();

    const { key_file, certificate } = await revoked_versions(second_armored);

    expect(await submit_external_key_revocation(encode(key_file))).toBeNull();
    expect(await submit_external_key_revocation(encode(certificate))).toBeNull();
    expect(api_client.put).not.toHaveBeenCalled();
  });

  it("ignores a key that is not revoked", async () => {
    expect((await upload_external_key(await prepare(first_armored))).ok).toBe(
      true,
    );
    vi.mocked(api_client.put).mockClear();

    const public_only = (
      await openpgp.readPrivateKey({ armoredKey: first_armored })
    )
      .toPublic()
      .armor();

    expect(await submit_external_key_revocation(encode(public_only))).toBeNull();
    expect(api_client.put).not.toHaveBeenCalled();
  });
});

describe("publishing an external key", () => {
  function publish_bodies(): unknown[] {
    return vi
      .mocked(api_client.post)
      .mock.calls.filter(([url]) => String(url).endsWith("/publish"))
      .map(([, body]) => body);
  }

  async function uploaded(): Promise<void> {
    expect((await upload_external_key(await prepare(first_armored))).ok).toBe(
      true,
    );
    vi.mocked(api_client.post).mockClear();
  }

  function refuse_once(server_code: string): void {
    vi.mocked(api_client.post).mockImplementationOnce(
      async () =>
        ({ error: "Confirm your password", server_code, status: 403 }) as never,
    );
  }

  it("publishes without a prompt while the server accepts the session", async () => {
    await uploaded();

    expect((await set_external_key_published(true)).ok).toBe(true);
    expect(h.prompts).toEqual([]);
    expect(publish_bodies()).toEqual([{ publish: true }]);
  });

  it("asks once refused and sends the proof with the request", async () => {
    await uploaded();
    refuse_once("STEP_UP_REQUIRED");

    expect((await set_external_key_published(true)).ok).toBe(true);
    expect(h.prompts).toEqual(["external_publish"]);
    expect(publish_bodies()).toEqual([
      { publish: true },
      { publish: true, password_hash: "hash-1", totp_code: "123456" },
    ]);
    expect(get_external_key_state().record?.published).toBe(true);
  });

  it("stays unpublished when the password prompt is closed", async () => {
    await uploaded();
    refuse_once("STEP_UP_REQUIRED");
    h.declines = true;

    expect(await set_external_key_published(true)).toEqual({
      ok: false,
      code: KEY_PUBLISH_DECLINED,
    });
    expect(publish_bodies()).toEqual([{ publish: true }]);
    expect(get_external_key_state().record?.published).toBe(false);
  });

  it("stays unpublished when no prompt is available", async () => {
    await uploaded();
    refuse_once("STEP_UP_REQUIRED");
    unregister_prompt();

    expect(await set_external_key_published(true)).toEqual({
      ok: false,
      code: KEY_PUBLISH_NO_PROMPT,
    });
    expect(get_external_key_state().record?.published).toBe(false);
  });

  it("keeps the key unpublished when the password is wrong", async () => {
    await uploaded();
    refuse_once("STEP_UP_REQUIRED");
    refuse_once("INVALID_CREDENTIALS");

    expect((await set_external_key_published(true)).ok).toBe(false);
    expect(publish_bodies()).toHaveLength(2);
    expect(get_external_key_state().record?.published).toBe(false);
  });

  it("unpublishes without asking for the password", async () => {
    await uploaded();
    await set_external_key_published(true);
    h.prompts = [];
    vi.mocked(api_client.post).mockClear();

    expect((await set_external_key_published(false)).ok).toBe(true);
    expect(h.prompts).toEqual([]);
    expect(publish_bodies()).toEqual([{ publish: false }]);
  });
});

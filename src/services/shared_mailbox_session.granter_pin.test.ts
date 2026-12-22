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
import type { SharedMailboxInfo } from "@/services/api/shared_mailboxes";
import type { PendingSharedGrant } from "@/services/shared_grant_confirmation";

import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import * as openpgp from "openpgp";

import {
  check_owner_key_pin,
  lookup_owner_key_pin,
} from "@/services/crypto/ratchet_identity_pin";

const h = vi.hoisted(() => ({
  own_secret: "",
  served_keys: {} as Record<string, string>,
  store: new Map<string, unknown>(),
  listed: [] as unknown[],
  cached_secret: null as string | null,
  store_secret: vi.fn(),
  clear_secret: vi.fn(async () => undefined),
  clear_vault: vi.fn(),
  drop_tokens: vi.fn(async () => undefined),
  unreadable_store: false,
  current: null as Record<string, unknown> | null,
  accounts: [] as Record<string, unknown>[],
  open_vault: vi.fn(async () => ({}) as unknown),
  save_vault: vi.fn(),
}));

const ALICE = "alice@astermail.org";
const BOB = "bob@astermail.org";
const OWN_PASSPHRASE = "own passphrase";
const MAILBOX_SECRET = "mailbox-login-secret";
const BOB_ACCOUNT = {
  id: "bob-1",
  kind: "personal",
  user: { id: "bob-1", username: "bob", email: BOB },
};
const SHARED_ACCOUNT = {
  id: "shared-1",
  kind: "shared",
  shared_by: ALICE,
  user: { id: "shared-1", username: "team", email: "team@astermail.org" },
};
const CAROL_ACCOUNT = {
  id: "carol-1",
  kind: "personal",
  user: { id: "carol-1", username: "carol", email: "carol@astermail.org" },
};

vi.mock("@/services/api/shared_mailboxes", () => ({
  list_shared_mailboxes: vi.fn(async () => ({
    data: {
      mailboxes: h.listed,
      max_shared_mailboxes: 5,
      viewer_is_owner: false,
    },
  })),
  add_shared_mailbox_grant: vi.fn(async () => ({ data: {} })),
  publish_shared_mailbox_key: vi.fn(async () => ({ data: {} })),
}));

vi.mock("@/services/api/keys", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/keys")>()),
  get_recipient_public_key: async (username: string, email?: string) => ({
    data: { public_key: h.served_keys[email ?? username] },
  }),
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  get_vault_owner_id: () => "bob-1",
  get_vault_account_epoch: () => 0,
  get_vault_from_memory: () => ({
    identity_key: h.own_secret,
    previous_keys: [],
    data_kek: btoa(String.fromCharCode(...new Uint8Array(32).fill(7))),
  }),
  get_passphrase_from_memory: () => OWN_PASSPHRASE,
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  has_vault_in_memory: () => true,
}));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: vi.fn(async (key: string) => {
    if (h.unreadable_store) throw new Error("unreadable");

    return h.store.has(key)
      ? JSON.parse(JSON.stringify(h.store.get(key)))
      : undefined;
  }),
  encrypted_set: vi.fn(async (key: string, value: unknown) => {
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  }),
  encrypted_delete: vi.fn(async (key: string) => {
    h.store.delete(key);
  }),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async () => ({ code: "NOT_FOUND" })),
    put: vi.fn(async () => ({ data: {} })),
    post: vi.fn(async () => ({ data: {} })),
    delete: vi.fn(async () => ({})),
  },
}));

vi.mock("@/contexts/auth/session_passphrase", () => ({
  store_session_passphrase: h.store_secret,
  get_session_passphrase: vi.fn(async () => h.cached_secret),
  clear_session_passphrase: h.clear_secret,
  clear_stored_encrypted_vault: h.clear_vault,
  store_encrypted_vault: h.save_vault,
}));

vi.mock("@/services/crypto/key_manager_pgp", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/key_manager_pgp")
  >()),
  decrypt_vault: h.open_vault,
}));

vi.mock("@/services/crypto/vault_key_recovery", () => ({
  recover_private_keys_from_history: vi.fn(async () => []),
  merge_recovered_keys_into_vault: vi.fn(async () => undefined),
}));

vi.mock("@/services/account_manager", () => ({
  ACCOUNTS_CHANGED_EVENT: "astermail:accounts-changed",
  upsert_shared_account: vi.fn(async () => undefined),
  remove_stale_shared_accounts: vi.fn(async () => []),
  get_current_account_id: vi.fn(async () => "bob-1"),
  get_current_account: vi.fn(async () => h.current),
  get_all_accounts: vi.fn(async () => h.accounts),
  reload_accounts_from_storage: vi.fn(async () => undefined),
  update_account_tokens: h.drop_tokens,
}));

vi.mock("@/services/api/auth", () => ({
  get_user_salt: vi.fn(),
  login_user: vi.fn(),
}));

vi.mock("@/services/crypto/login_proof", () => ({
  clear_pending_login_enrollment: vi.fn(),
  derive_sign_in_proof: vi.fn(),
}));

const {
  clear_shared_mailbox_session,
  perform_shared_mailbox_login,
  sync_shared_mailbox_grants,
  ensure_shared_grant_access,
  is_shared_session_trusted,
} = await import("@/services/shared_mailbox_session");
const {
  confirmed_granter_fingerprint,
  has_failed_shared_grant,
  pending_shared_grant,
  record_pending_shared_grant,
  record_shared_grant_failure,
  set_shared_grant_prompt_handler,
  shared_grant_settled,
  SHARED_SESSION_UNTRUSTED_EVENT,
} = await import("@/services/shared_grant_confirmation");
const { seal_grant } = await import("@/services/crypto/shared_mailbox");
const {
  get_all_accounts,
  remove_stale_shared_accounts,
  upsert_shared_account,
} = await import("@/services/account_manager");

async function new_key(email: string) {
  const key = await openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email }],
    passphrase: OWN_PASSPHRASE,
    format: "armored",
  });
  const fingerprint = (await openpgp.readKey({ armoredKey: key.publicKey }))
    .getFingerprint()
    .toLowerCase();

  return { public_key: key.publicKey, secret_key: key.privateKey, fingerprint };
}

let bob: Awaited<ReturnType<typeof new_key>>;
let alice: Awaited<ReturnType<typeof new_key>>;
let planted: Awaited<ReturnType<typeof new_key>>;

async function granted_by(
  signer_secret: string,
  options: { domain?: string; epoch?: number } = {},
): Promise<SharedMailboxInfo> {
  const wrapped_grant = await seal_grant(
    {
      v: 1,
      mailbox_user_id: "shared-1",
      email: "team@astermail.org",
      login_secret: MAILBOX_SECRET,
    },
    bob.public_key,
    { armored_secret_key: signer_secret, passphrase: OWN_PASSPHRASE },
  );

  return {
    id: "mb-1",
    mailbox_user_id: "shared-1",
    username: "team",
    email_domain: "astermail.org",
    encrypted_display_name: null,
    display_name_nonce: null,
    status: "active",
    credential_epoch: options.epoch ?? 1,
    rotation_required: false,
    key_published: true,
    allocated_storage_bytes: 0,
    storage_used_bytes: 0,
    created_at: "2026-11-04T00:00:00Z",
    grants: [],
    my_grant: {
      wrapped_grant,
      credential_epoch: options.epoch ?? 1,
      encrypted_vault: "",
      vault_nonce: "",
      vault_updated_at: "",
      granted_by: "alice-1",
      granted_by_username: "alice",
      granted_by_email_domain: options.domain ?? "astermail.org",
    },
  };
}

function answer_prompt(answer: boolean) {
  const prompt = vi.fn(async (_pending: PendingSharedGrant) => answer);

  set_shared_grant_prompt_handler(prompt);

  return prompt;
}

function opened(): boolean {
  return h.store_secret.mock.calls.some(
    ([id, secret]) => id === "shared-1" && secret === MAILBOX_SECRET,
  );
}

async function accept_alice() {
  h.listed = [await granted_by(alice.secret_key)];
  await sync_shared_mailbox_grants();
  answer_prompt(true);
  expect(await ensure_shared_grant_access("shared-1")).toBe("ready");
  expect(opened()).toBe(true);
  set_shared_grant_prompt_handler(null);
  h.store_secret.mockClear();
  vi.mocked(upsert_shared_account).mockClear();
}

beforeAll(async () => {
  bob = await new_key(BOB);
  alice = await new_key(ALICE);
  planted = await new_key(ALICE);
});

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  h.store.clear();
  h.own_secret = bob.secret_key;
  h.served_keys = { [ALICE]: alice.public_key };
  h.cached_secret = null;
  h.unreadable_store = false;
  h.current = BOB_ACCOUNT;
  h.accounts = [BOB_ACCOUNT];
});

afterEach(() => {
  set_shared_grant_prompt_handler(null);
});

describe("shared mailbox grant from another member", () => {
  it("keeps a grant from a first contact closed until the member accepts the granter", async () => {
    h.listed = [await granted_by(alice.secret_key)];

    await sync_shared_mailbox_grants();

    expect(opened()).toBe(false);
    expect(upsert_shared_account).not.toHaveBeenCalled();
    expect(pending_shared_grant("bob-1", "shared-1")).toMatchObject({
      granter_email: ALICE,
      mailbox_email: "team@astermail.org",
      fingerprint: alice.fingerprint,
    });
  }, 30000);

  it("never opens a grant from a granter the server substituted, even over a saved contact key", async () => {
    await check_owner_key_pin(ALICE, alice.public_key);
    h.served_keys = { [ALICE]: planted.public_key };
    h.listed = [await granted_by(planted.secret_key)];
    const prompt = answer_prompt(false);

    await sync_shared_mailbox_grants();
    await vi.waitFor(() => expect(prompt).toHaveBeenCalledTimes(1));

    expect(prompt.mock.calls[0]![0]).toMatchObject({
      granter_email: ALICE,
      fingerprint: planted.fingerprint,
    });
    expect(opened()).toBe(false);
    expect(upsert_shared_account).not.toHaveBeenCalled();
    expect(confirmed_granter_fingerprint("bob-1", ALICE)).toBeNull();
  }, 30000);

  it("saves no contact key while handling a grant", async () => {
    h.served_keys = { [ALICE]: planted.public_key };
    h.listed = [await granted_by(planted.secret_key)];

    await sync_shared_mailbox_grants();

    expect(await lookup_owner_key_pin(ALICE)).toBeNull();
  }, 30000);

  it("asks again when the server swaps the granter's domain", async () => {
    await accept_alice();
    h.served_keys = {
      [ALICE]: alice.public_key,
      "alice@evil.example": planted.public_key,
    };
    h.listed = [
      await granted_by(planted.secret_key, { domain: "evil.example" }),
    ];

    await sync_shared_mailbox_grants();

    expect(opened()).toBe(false);
    expect(pending_shared_grant("bob-1", "shared-1")).toMatchObject({
      granter_email: "alice@evil.example",
      fingerprint: planted.fingerprint,
    });
  }, 30000);

  it("verifies the grant with the exact key the member accepted", async () => {
    await accept_alice();
    h.listed = [await granted_by(planted.secret_key, { epoch: 2 })];

    await sync_shared_mailbox_grants();

    expect(opened()).toBe(false);
  }, 30000);

  it("asks again when the granter's key changes after it was accepted", async () => {
    await accept_alice();
    h.served_keys = { [ALICE]: planted.public_key };
    h.listed = [await granted_by(planted.secret_key, { epoch: 2 })];

    await sync_shared_mailbox_grants();

    expect(opened()).toBe(false);
    expect(pending_shared_grant("bob-1", "shared-1")).toMatchObject({
      fingerprint: planted.fingerprint,
      previous_fingerprint: alice.fingerprint,
    });
    expect(confirmed_granter_fingerprint("bob-1", ALICE)).toBe(
      alice.fingerprint,
    );
  }, 30000);

  it("opens an honest grant once the member accepts the granter's key", async () => {
    h.listed = [await granted_by(alice.secret_key)];
    await sync_shared_mailbox_grants();
    const prompt = answer_prompt(true);

    expect(await ensure_shared_grant_access("shared-1")).toBe("ready");

    expect(prompt).toHaveBeenCalledTimes(1);
    expect(prompt.mock.calls[0]![0]).toMatchObject({
      granter_email: ALICE,
      mailbox_email: "team@astermail.org",
      fingerprint: alice.fingerprint,
    });
    expect(opened()).toBe(true);
    expect(upsert_shared_account).toHaveBeenCalledWith(
      expect.objectContaining({ id: "shared-1" }),
      ALICE,
    );
    expect(pending_shared_grant("bob-1", "shared-1")).toBeNull();
  }, 30000);

  it("accepting a granter leaves the contact key store untouched", async () => {
    await check_owner_key_pin(ALICE, planted.public_key);
    const before = await lookup_owner_key_pin(ALICE);

    await accept_alice();

    expect(before).not.toBeNull();
    expect(await lookup_owner_key_pin(ALICE)).toEqual(before);
  }, 30000);

  it("stays closed when the member declines, and only asks again on request", async () => {
    h.listed = [await granted_by(alice.secret_key)];
    const prompt = answer_prompt(false);

    await sync_shared_mailbox_grants();
    await vi.waitFor(() => expect(prompt).toHaveBeenCalledTimes(1));
    await sync_shared_mailbox_grants();
    await Promise.resolve();

    expect(prompt).toHaveBeenCalledTimes(1);
    expect(opened()).toBe(false);
    expect(await ensure_shared_grant_access("shared-1")).toBe("declined");
    expect(prompt).toHaveBeenCalledTimes(2);
  }, 30000);

  it("opens without asking after a credential rotation from an accepted granter", async () => {
    await accept_alice();
    const prompt = answer_prompt(false);

    h.listed = [await granted_by(alice.secret_key, { epoch: 2 })];

    await sync_shared_mailbox_grants();

    expect(prompt).not.toHaveBeenCalled();
    expect(opened()).toBe(true);
  }, 30000);

  it("recovers after this device's cache is cleared by asking again", async () => {
    await accept_alice();
    localStorage.clear();
    h.cached_secret = null;
    const prompt = answer_prompt(true);

    await sync_shared_mailbox_grants();

    await vi.waitFor(() => expect(opened()).toBe(true));
    expect(prompt).toHaveBeenCalledTimes(1);
  }, 30000);

  it("checks a mailbox opened before this check existed once more", async () => {
    h.served_keys = { [ALICE]: planted.public_key };
    h.listed = [await granted_by(planted.secret_key)];
    h.cached_secret = MAILBOX_SECRET;
    localStorage.setItem("astermail_shared_grant_epoch_shared-1", "1");

    await sync_shared_mailbox_grants();

    expect(h.clear_secret).toHaveBeenCalledWith("shared-1");
    expect(pending_shared_grant("bob-1", "shared-1")).not.toBeNull();
    expect(upsert_shared_account).not.toHaveBeenCalled();
  }, 30000);

  it("closes a mailbox opened before this check existed when the granter key cannot be fetched", async () => {
    h.served_keys = {};
    h.listed = [await granted_by(planted.secret_key)];
    h.cached_secret = MAILBOX_SECRET;
    localStorage.setItem("astermail_shared_grant_epoch_shared-1", "1");

    await sync_shared_mailbox_grants();

    expect(h.clear_secret).toHaveBeenCalledWith("shared-1");
    expect(
      localStorage.getItem("astermail_shared_grant_epoch_shared-1"),
    ).toBeNull();
    expect(upsert_shared_account).not.toHaveBeenCalled();
  }, 30000);

  it("keeps a mailbox this device already verified without checking again", async () => {
    await accept_alice();
    h.cached_secret = MAILBOX_SECRET;
    h.served_keys = {};

    await sync_shared_mailbox_grants();

    expect(h.store_secret).not.toHaveBeenCalled();
    expect(upsert_shared_account).toHaveBeenCalledWith(
      expect.objectContaining({ id: "shared-1" }),
      ALICE,
    );
  }, 30000);

  it("still asks and opens when the contact key store cannot be read", async () => {
    h.unreadable_store = true;
    h.listed = [await granted_by(alice.secret_key)];
    answer_prompt(true);

    await sync_shared_mailbox_grants();

    await vi.waitFor(() => expect(opened()).toBe(true));
  }, 30000);
});

describe("shared mailbox access after a change", () => {
  it("drops the old secret and reports the mailbox unavailable when a new grant fails to verify", async () => {
    await accept_alice();
    h.cached_secret = MAILBOX_SECRET;
    h.listed = [await granted_by(planted.secret_key, { epoch: 2 })];

    await sync_shared_mailbox_grants();

    expect(opened()).toBe(false);
    expect(h.clear_secret).toHaveBeenCalledWith("shared-1");
    expect(
      localStorage.getItem("astermail_shared_grant_epoch_shared-1"),
    ).toBeNull();
    expect(has_failed_shared_grant("shared-1")).toBe(true);

    h.cached_secret = null;
    expect(await ensure_shared_grant_access("shared-1")).toBe("unavailable");
  }, 30000);

  it("recovers once the grant verifies again", async () => {
    await accept_alice();
    h.listed = [await granted_by(planted.secret_key, { epoch: 2 })];
    await sync_shared_mailbox_grants();
    expect(has_failed_shared_grant("shared-1")).toBe(true);

    h.listed = [await granted_by(alice.secret_key, { epoch: 3 })];

    expect(await ensure_shared_grant_access("shared-1")).toBe("ready");
    expect(opened()).toBe(true);
    expect(has_failed_shared_grant("shared-1")).toBe(false);
  }, 30000);

  it("closes a shared session that no account on this device verified", async () => {
    h.current = SHARED_ACCOUNT;
    h.accounts = [BOB_ACCOUNT, SHARED_ACCOUNT];
    h.cached_secret = MAILBOX_SECRET;
    localStorage.setItem("astermail_shared_grant_epoch_shared-1", "1");

    await sync_shared_mailbox_grants();

    expect(h.clear_secret).toHaveBeenCalledWith("shared-1");
    expect(
      localStorage.getItem("astermail_shared_grant_epoch_shared-1"),
    ).toBeNull();
    expect(await is_shared_session_trusted("shared-1")).toBe(false);
  }, 30000);

  it("lets a failed check on any account withdraw this device's trust until a check passes", async () => {
    await accept_alice();
    h.current = CAROL_ACCOUNT;
    h.accounts = [BOB_ACCOUNT, CAROL_ACCOUNT, SHARED_ACCOUNT];
    h.served_keys = {};

    await sync_shared_mailbox_grants();

    expect(has_failed_shared_grant("shared-1")).toBe(true);
    expect(shared_grant_settled("bob-1", "shared-1")).toBe(false);
    expect(await is_shared_session_trusted("shared-1")).toBe(false);

    h.current = BOB_ACCOUNT;
    h.served_keys = { [ALICE]: alice.public_key };
    h.listed = [await granted_by(alice.secret_key, { epoch: 2 })];

    await sync_shared_mailbox_grants();

    expect(opened()).toBe(true);
    expect(has_failed_shared_grant("shared-1")).toBe(false);
    expect(await is_shared_session_trusted("shared-1")).toBe(true);
  }, 30000);

  it("checks a cached mailbox again while another account's failed check stands", async () => {
    await accept_alice();
    h.cached_secret = MAILBOX_SECRET;
    record_shared_grant_failure("carol-1", "shared-1");

    await sync_shared_mailbox_grants();

    expect(opened()).toBe(true);
    expect(has_failed_shared_grant("shared-1")).toBe(false);
  }, 30000);

  it("keeps a failed check standing when another account starts a review", async () => {
    await accept_alice();
    h.current = CAROL_ACCOUNT;
    h.accounts = [BOB_ACCOUNT, CAROL_ACCOUNT, SHARED_ACCOUNT];
    h.served_keys = {};
    await sync_shared_mailbox_grants();

    record_pending_shared_grant({
      viewer_id: "carol-1",
      mailbox_user_id: "shared-1",
      mailbox_email: "team@astermail.org",
      granter_email: ALICE,
      fingerprint: alice.fingerprint,
    });

    expect(has_failed_shared_grant("shared-1")).toBe(true);
    expect(await is_shared_session_trusted("shared-1")).toBe(false);
  }, 30000);

  it("drops the stored vault and sign-in tokens of a shared session it closes", async () => {
    h.current = SHARED_ACCOUNT;
    h.accounts = [BOB_ACCOUNT, SHARED_ACCOUNT];
    h.cached_secret = MAILBOX_SECRET;
    const untrusted = vi.fn();

    window.addEventListener(SHARED_SESSION_UNTRUSTED_EVENT, untrusted);
    try {
      await sync_shared_mailbox_grants();
    } finally {
      window.removeEventListener(SHARED_SESSION_UNTRUSTED_EVENT, untrusted);
    }

    expect(h.clear_vault).toHaveBeenCalledWith("shared-1");
    expect(h.drop_tokens).toHaveBeenCalledWith("shared-1", null, null);
    expect(untrusted).toHaveBeenCalledTimes(1);
  }, 30000);

  it("keeps the session and tokens of a personal account", async () => {
    await accept_alice();
    h.accounts = [BOB_ACCOUNT, SHARED_ACCOUNT];
    h.listed = [await granted_by(planted.secret_key, { epoch: 2 })];

    await sync_shared_mailbox_grants();

    expect(h.drop_tokens).toHaveBeenCalledWith("shared-1", null, null);
    expect(h.drop_tokens).not.toHaveBeenCalledWith("bob-1", null, null);
    expect(h.clear_vault).not.toHaveBeenCalledWith("bob-1");
  }, 30000);

  it("closes a shared session whose granter still awaits review", async () => {
    await accept_alice();
    h.served_keys = { [ALICE]: planted.public_key };
    h.listed = [await granted_by(planted.secret_key, { epoch: 2 })];
    await sync_shared_mailbox_grants();
    h.clear_secret.mockClear();

    h.current = SHARED_ACCOUNT;
    h.accounts = [BOB_ACCOUNT, SHARED_ACCOUNT];
    await sync_shared_mailbox_grants();

    expect(h.clear_secret).toHaveBeenCalledWith("shared-1");
  }, 30000);

  it("keeps a shared session a personal account on this device verified", async () => {
    await accept_alice();
    h.clear_secret.mockClear();
    h.current = SHARED_ACCOUNT;
    h.accounts = [BOB_ACCOUNT, SHARED_ACCOUNT];

    await sync_shared_mailbox_grants();

    expect(h.clear_secret).not.toHaveBeenCalled();
    expect(await is_shared_session_trusted("shared-1")).toBe(true);
  }, 30000);

  it("ignores a review left by another account on this device", async () => {
    record_pending_shared_grant({
      viewer_id: "eve-1",
      mailbox_user_id: "shared-1",
      mailbox_email: "team@astermail.org",
      granter_email: ALICE,
      fingerprint: planted.fingerprint,
    });
    h.listed = [await granted_by(alice.secret_key)];
    const prompt = answer_prompt(true);

    await ensure_shared_grant_access("shared-1");
    await vi.waitFor(() => expect(prompt).toHaveBeenCalled());
    await vi.waitFor(() => expect(opened()).toBe(true));

    for (const [shown] of prompt.mock.calls) {
      expect(shown).toMatchObject({
        viewer_id: "bob-1",
        fingerprint: alice.fingerprint,
      });
    }
    expect(confirmed_granter_fingerprint("eve-1", ALICE)).toBeNull();
    expect(confirmed_granter_fingerprint("bob-1", ALICE)).not.toBe(
      planted.fingerprint,
    );
  }, 30000);

  it("does not let an Accept land on an account that was switched away", async () => {
    h.listed = [await granted_by(alice.secret_key)];
    await sync_shared_mailbox_grants();
    set_shared_grant_prompt_handler(async () => {
      h.current = { ...BOB_ACCOUNT, id: "eve-1", user: { id: "eve-1" } };

      return true;
    });

    expect(await ensure_shared_grant_access("shared-1")).toBe("declined");
    expect(confirmed_granter_fingerprint("bob-1", ALICE)).toBeNull();
  }, 30000);

  it("keeps a failed check standing when the mailbox drops out of one listing", async () => {
    await accept_alice();
    h.current = CAROL_ACCOUNT;
    h.accounts = [BOB_ACCOUNT, CAROL_ACCOUNT, SHARED_ACCOUNT];
    h.served_keys = {};
    await sync_shared_mailbox_grants();
    expect(has_failed_shared_grant("shared-1")).toBe(true);

    vi.mocked(remove_stale_shared_accounts).mockResolvedValueOnce(["shared-1"]);
    h.listed = [];
    await sync_shared_mailbox_grants();

    expect(has_failed_shared_grant("shared-1")).toBe(true);
    expect(shared_grant_settled("bob-1", "shared-1")).toBe(false);
    expect(await is_shared_session_trusted("shared-1")).toBe(false);

    h.current = BOB_ACCOUNT;
    h.served_keys = { [ALICE]: alice.public_key };
    h.listed = [await granted_by(alice.secret_key, { epoch: 2 })];
    await sync_shared_mailbox_grants();

    expect(has_failed_shared_grant("shared-1")).toBe(false);
    expect(await is_shared_session_trusted("shared-1")).toBe(true);
  }, 30000);

  it("drops the stored session of a mailbox that leaves the listing", async () => {
    await accept_alice();
    h.accounts = [BOB_ACCOUNT];
    vi.mocked(remove_stale_shared_accounts).mockResolvedValueOnce(["shared-1"]);
    h.listed = [];

    await sync_shared_mailbox_grants();

    expect(h.clear_vault).toHaveBeenCalledWith("shared-1");
    expect(h.drop_tokens).toHaveBeenCalledWith("shared-1", null, null);
  }, 30000);

  it("drops the stored vault and tokens when the account list cannot be read", async () => {
    vi.mocked(get_all_accounts).mockRejectedValueOnce(new Error("unreadable"));

    await clear_shared_mailbox_session("shared-1");

    expect(h.clear_secret).toHaveBeenCalledWith("shared-1");
    expect(h.clear_vault).toHaveBeenCalledWith("shared-1");
    expect(h.drop_tokens).toHaveBeenCalledWith("shared-1", null, null);
  });

  it("keeps the stored vault and tokens of a personal account it is asked to clear", async () => {
    await clear_shared_mailbox_session("bob-1");

    expect(h.clear_vault).not.toHaveBeenCalled();
    expect(h.drop_tokens).not.toHaveBeenCalled();
  });

  it("keeps the saved sign-in secret of a personal account it is asked to clear", async () => {
    await clear_shared_mailbox_session("bob-1");

    expect(h.clear_secret).not.toHaveBeenCalled();
  });

  it("drops a shared sign-in when the mailbox is withdrawn while it runs", async () => {
    const { get_user_salt, login_user } = await import("@/services/api/auth");
    const { holds_current_shared_session, withdraw_shared_session } =
      await import("@/services/shared_session_withdrawal");

    h.cached_secret = MAILBOX_SECRET;
    vi.mocked(get_user_salt).mockResolvedValueOnce({
      data: { salt: btoa("salt"), kdf_version: 2 },
    } as never);
    vi.mocked(login_user).mockResolvedValueOnce({
      data: {
        user_id: "shared-1",
        username: "team",
        email: "team@example.org",
        encrypted_vault: "vault",
        vault_nonce: "nonce",
      },
    } as never);
    h.open_vault.mockImplementationOnce(async () => {
      withdraw_shared_session("shared-1");

      return {};
    });

    await expect(
      perform_shared_mailbox_login("shared-1", "team@example.org", "team"),
    ).rejects.toThrow();
    expect(h.save_vault).not.toHaveBeenCalled();
    expect(holds_current_shared_session("shared-1")).toBe(false);
  });

  it("marks the mailbox as signing in for the whole network wait", async () => {
    const { get_user_salt, login_user } = await import("@/services/api/auth");
    const {
      is_signing_in_shared,
      take_shared_sign_in,
      withdraw_shared_session,
    } = await import("@/services/shared_session_withdrawal");
    const seen: boolean[] = [];

    h.cached_secret = MAILBOX_SECRET;
    vi.mocked(get_user_salt).mockImplementationOnce(async () => {
      seen.push(is_signing_in_shared("shared-7"));
      withdraw_shared_session("shared-7");

      return { data: { salt: btoa("salt"), kdf_version: 2 } } as never;
    });
    vi.mocked(login_user).mockImplementationOnce(async () => {
      seen.push(is_signing_in_shared("shared-7"));

      return {
        data: {
          user_id: "shared-7",
          username: "team",
          email: "team@example.org",
          encrypted_vault: "vault",
          vault_nonce: "nonce",
        },
      } as never;
    });

    await expect(
      perform_shared_mailbox_login("shared-7", "team@example.org", "team"),
    ).rejects.toThrow();
    expect(seen).toEqual([true, true]);
    expect(h.save_vault).not.toHaveBeenCalled();
    expect(is_signing_in_shared("shared-7")).toBe(false);
    expect(take_shared_sign_in("shared-7")).toBeNull();
  });

  it("ends the network wait mark when the sign-in fails early", async () => {
    const { get_user_salt } = await import("@/services/api/auth");
    const { is_signing_in_shared } =
      await import("@/services/shared_session_withdrawal");

    h.cached_secret = MAILBOX_SECRET;
    vi.mocked(get_user_salt).mockRejectedValueOnce(new Error("offline"));

    await expect(
      perform_shared_mailbox_login("shared-8", "team@example.org", "team"),
    ).rejects.toThrow();
    expect(is_signing_in_shared("shared-8")).toBe(false);
  });

  it("drops a shared sign-in that the server answers for another account", async () => {
    const { get_user_salt, login_user } = await import("@/services/api/auth");
    const { take_shared_sign_in } =
      await import("@/services/shared_session_withdrawal");

    h.cached_secret = MAILBOX_SECRET;
    vi.mocked(get_user_salt).mockResolvedValueOnce({
      data: { salt: btoa("salt"), kdf_version: 2 },
    } as never);
    vi.mocked(login_user).mockResolvedValueOnce({
      data: {
        user_id: "other-1",
        username: "team",
        email: "team@example.org",
        encrypted_vault: "vault",
        vault_nonce: "nonce",
      },
    } as never);

    await expect(
      perform_shared_mailbox_login("shared-3", "team@example.org", "team"),
    ).rejects.toThrow();
    expect(h.open_vault).not.toHaveBeenCalled();
    expect(h.save_vault).not.toHaveBeenCalled();
    expect(take_shared_sign_in("shared-3")).toBeNull();
    expect(take_shared_sign_in("other-1")).toBeNull();
  });

  it("finishes a shared sign-in that nothing withdraws", async () => {
    const { get_user_salt, login_user } = await import("@/services/api/auth");
    const { holds_current_shared_session } =
      await import("@/services/shared_session_withdrawal");

    h.cached_secret = MAILBOX_SECRET;
    vi.mocked(get_user_salt).mockResolvedValueOnce({
      data: { salt: btoa("salt"), kdf_version: 2 },
    } as never);
    vi.mocked(login_user).mockResolvedValueOnce({
      data: {
        user_id: "shared-1",
        username: "team",
        email: "team@example.org",
        encrypted_vault: "vault",
        vault_nonce: "nonce",
      },
    } as never);

    const result = await perform_shared_mailbox_login(
      "shared-1",
      "team@example.org",
      "team",
    );

    expect(result.user.id).toBe("shared-1");
    expect(h.save_vault).toHaveBeenCalledWith("shared-1", "vault", "nonce");
    expect(holds_current_shared_session("shared-1")).toBe(true);
  });

  it("leaves no withdrawal mark on an account this device never held as shared", async () => {
    const { has_shared_session_mark } =
      await import("@/services/shared_session_withdrawal");
    const listing = await granted_by(alice.secret_key);

    listing.mailbox_user_id = "carol-1";
    listing.username = "carol";
    h.listed = [listing];

    await sync_shared_mailbox_grants();

    expect(has_shared_session_mark("carol-1")).toBe(false);
    expect(h.clear_secret).not.toHaveBeenCalledWith("carol-1");
    expect(h.drop_tokens).not.toHaveBeenCalledWith("carol-1", null, null);
  }, 30000);

  it("leaves no withdrawal mark on a personal account listed as shared", async () => {
    const { has_shared_session_mark } =
      await import("@/services/shared_session_withdrawal");
    const listing = await granted_by(alice.secret_key);

    h.accounts = [BOB_ACCOUNT, CAROL_ACCOUNT];
    listing.mailbox_user_id = "carol-1";
    listing.username = "carol";
    h.listed = [listing];

    await sync_shared_mailbox_grants();

    expect(has_shared_session_mark("carol-1")).toBe(false);
  }, 30000);

  it("leaves no withdrawal mark when the account list cannot be read and nothing was held", async () => {
    const { has_shared_session_mark } =
      await import("@/services/shared_session_withdrawal");

    vi.mocked(get_all_accounts).mockRejectedValueOnce(new Error("locked"));
    await clear_shared_mailbox_session("carol-1");

    expect(has_shared_session_mark("carol-1")).toBe(false);
  });

  it("still withdraws a mailbox this device holds when the account list cannot be read", async () => {
    const { has_shared_session_mark } =
      await import("@/services/shared_session_withdrawal");

    localStorage.setItem("astermail_shared_grant_epoch_shared-1", "3");
    vi.mocked(get_all_accounts).mockRejectedValueOnce(new Error("locked"));
    await clear_shared_mailbox_session("shared-1");

    expect(has_shared_session_mark("shared-1")).toBe(true);
    expect(h.drop_tokens).toHaveBeenCalledWith("shared-1", null, null);
  });

  it("withdraws a shared sign-in that failed before it reached the account list", async () => {
    const { has_shared_session_mark } =
      await import("@/services/shared_session_withdrawal");

    await clear_shared_mailbox_session("shared-1", {
      signed_in_as_shared: true,
    });

    expect(has_shared_session_mark("shared-1")).toBe(true);
    expect(h.clear_secret).toHaveBeenCalledWith("shared-1");
  });

  it("tells every other tab when it closes a shared session", async () => {
    h.current = SHARED_ACCOUNT;
    h.accounts = [BOB_ACCOUNT, SHARED_ACCOUNT];
    h.cached_secret = MAILBOX_SECRET;
    const other_tab = new BroadcastChannel(
      "astermail_shared_session_withdrawn",
    );
    const heard = vi.fn();

    other_tab.addEventListener("message", (event) => heard(event.data));
    try {
      await sync_shared_mailbox_grants();
      await vi.waitFor(() =>
        expect(heard).toHaveBeenCalledWith(
          expect.objectContaining({ account_id: "shared-1" }),
        ),
      );
    } finally {
      other_tab.close();
    }

    expect(
      localStorage.getItem("astermail_shared_session_withdrawn_shared-1"),
    ).not.toBeNull();
  }, 30000);
});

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

import { describe, it, expect, beforeEach, vi } from "vitest";

const h = vi.hoisted(() => ({
  list: vi.fn(),
  add_grant: vi.fn(),
  publish_key: vi.fn(),
  build_key: vi.fn(),
  open_grant: vi.fn(),
  seal_grant: vi.fn(),
  fetch_member_public_key: vi.fn(),
  derive: vi.fn(),
  store_secret: vi.fn(),
  recover: vi.fn(),
  current: {
    kind: "personal",
    user: { id: "owner-1", username: "owner", email: "owner@astermail.org" },
  } as Record<string, unknown>,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => ({
    identity_key: "OWN-PRIVATE",
    previous_keys: [],
  }),
  get_passphrase_from_memory: () => "passphrase",
}));

vi.mock("@/contexts/auth/session_passphrase", () => ({
  store_session_passphrase: h.store_secret,
  get_session_passphrase: vi.fn(async () => null),
  clear_session_passphrase: vi.fn(async () => undefined),
  clear_stored_encrypted_vault: vi.fn(),
  store_encrypted_vault: vi.fn(),
}));

vi.mock("@/services/api/auth", () => ({
  get_user_salt: vi.fn(),
  login_user: vi.fn(),
}));

vi.mock("@/services/api/shared_mailboxes", () => ({
  list_shared_mailboxes: h.list,
  add_shared_mailbox_grant: h.add_grant,
  publish_shared_mailbox_key: h.publish_key,
}));

vi.mock("@/services/crypto/shared_mailbox", () => ({
  open_grant: h.open_grant,
  seal_grant: h.seal_grant,
  build_mailbox_pgp_key_from_vault: h.build_key,
  get_grant_signing_keys: () => [],
  SHARED_MAILBOX_GRANT_VERSION: 1,
}));

vi.mock("@/services/api/keys", () => ({
  get_recipient_public_key: async (username: string, email: string) => ({
    data: { public_key: await h.fetch_member_public_key(username, email) },
  }),
}));

vi.mock("@/services/crypto/ratchet_identity_pin", () => ({
  owner_key_fingerprint: async (armored: string) => `fp-${armored}`,
}));

vi.mock("@/services/crypto/vault_key_recovery", () => ({
  recover_identity_texts_from_history: async () => [],
  recover_private_keys_from_history: h.recover,
  merge_recovered_keys_into_vault: vi.fn(async () => undefined),
}));

vi.mock("@/services/crypto/key_manager_pgp", () => ({
  decrypt_vault: vi.fn(),
  derive_public_keys_from_private: h.derive,
}));

vi.mock("@/services/crypto/key_manager", () => ({
  hash_email: vi.fn(async () => "hash"),
}));

vi.mock("@/services/account_manager", () => ({
  ACCOUNTS_CHANGED_EVENT: "astermail:accounts-changed",
  upsert_shared_account: vi.fn(async () => undefined),
  remove_stale_shared_accounts: vi.fn(async () => []),
  get_current_account: vi.fn(async () => h.current),
  get_all_accounts: vi.fn(async () => [h.current]),
  reload_accounts_from_storage: vi.fn(async () => undefined),
  update_account_tokens: vi.fn(async () => true),
}));

vi.mock("@/services/crypto/login_proof", () => ({
  clear_pending_login_enrollment: vi.fn(),
  derive_sign_in_proof: vi.fn(),
}));

import { sync_shared_mailbox_grants } from "@/services/shared_mailbox_session";

function mailbox(granted_by: string, granted_by_username: string) {
  return {
    id: "mb-1",
    mailbox_user_id: "shared-1",
    username: "team",
    email_domain: "astermail.org",
    encrypted_display_name: null,
    display_name_nonce: null,
    status: "active",
    credential_epoch: 1,
    rotation_required: false,
    key_published: true,
    allocated_storage_bytes: 0,
    storage_used_bytes: 0,
    created_at: "2026-11-04T00:00:00Z",
    grants: [],
    my_grant: {
      wrapped_grant: "WRAPPED",
      credential_epoch: 1,
      encrypted_vault: "",
      vault_nonce: "",
      vault_updated_at: "",
      granted_by,
      granted_by_username,
      granted_by_email_domain: "astermail.org",
    },
  } satisfies SharedMailboxInfo;
}

function serve(info: SharedMailboxInfo, viewer_is_owner: boolean) {
  h.list.mockResolvedValue({
    data: { mailboxes: [info], max_shared_mailboxes: 5, viewer_is_owner },
  });
}

function grant_opens(verified: boolean, mailbox_user_id = "shared-1") {
  h.open_grant.mockResolvedValue({
    verified,
    payload: {
      v: 1,
      mailbox_user_id,
      email: "team@astermail.org",
      login_secret: "SECRET",
    },
  });
}

describe("sync_shared_mailbox_grants", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
    h.derive.mockResolvedValue(["OWN-PUBLIC"]);
    h.recover.mockResolvedValue([]);
    h.fetch_member_public_key.mockResolvedValue("SERVER-KEY");
    h.seal_grant.mockResolvedValue("RESEALED");
    h.add_grant.mockResolvedValue({ data: {} });
    h.publish_key.mockResolvedValue({ data: { key_published: true } });
    h.build_key.mockResolvedValue({ fingerprint: "FP" });
  });

  it("publishes the mailbox key when the owner syncs a mailbox without one", async () => {
    const info = { ...mailbox("owner-1", "owner"), key_published: false };

    serve(info, true);
    grant_opens(true);

    await sync_shared_mailbox_grants();

    expect(h.publish_key).toHaveBeenCalledWith("mb-1", { fingerprint: "FP" });
  });

  it("does not republish a key that is already published", async () => {
    serve(mailbox("owner-1", "owner"), true);
    grant_opens(true);

    await sync_shared_mailbox_grants();

    expect(h.publish_key).not.toHaveBeenCalled();
  });

  it("checks a self grant against keys derived on this device", async () => {
    serve(mailbox("owner-1", "owner"), true);
    grant_opens(true);

    await sync_shared_mailbox_grants();

    expect(h.fetch_member_public_key).not.toHaveBeenCalled();
    expect(h.open_grant).toHaveBeenCalledWith(
      "WRAPPED",
      ["OWN-PRIVATE"],
      "passphrase",
      ["OWN-PUBLIC"],
    );
    expect(h.store_secret).toHaveBeenCalledWith("shared-1", "SECRET");
  });

  it("refuses an unsigned owner grant on a device that never saw a signed one", async () => {
    serve(mailbox("owner-1", "owner"), true);
    grant_opens(false);

    await sync_shared_mailbox_grants();

    expect(h.store_secret).not.toHaveBeenCalled();
    expect(h.seal_grant).not.toHaveBeenCalled();
    expect(h.add_grant).not.toHaveBeenCalled();
    expect(
      localStorage.getItem("astermail_shared_grant_epoch_shared-1"),
    ).toBeNull();
  });

  it("checks an unverified grant again with keys recovered from history", async () => {
    serve(mailbox("owner-1", "owner"), true);
    h.recover.mockResolvedValue(["OLD-PRIVATE"]);
    h.derive.mockImplementation(async (keys: string[]) =>
      keys.map((key) => key.replace("PRIVATE", "PUBLIC")),
    );
    h.open_grant.mockImplementation(
      async (_wrapped, _keys, _passphrase, verification: string[]) => ({
        verified: verification.includes("OLD-PUBLIC"),
        payload: {
          v: 1,
          mailbox_user_id: "shared-1",
          email: "team@astermail.org",
          login_secret: "SECRET",
        },
      }),
    );

    await sync_shared_mailbox_grants();

    expect(h.open_grant).toHaveBeenCalledTimes(2);
    expect(h.store_secret).toHaveBeenCalledWith("shared-1", "SECRET");
    expect(h.seal_grant).not.toHaveBeenCalled();
  });

  it("refuses a grant that stays unverified after key recovery", async () => {
    serve(mailbox("owner-1", "owner"), true);
    h.recover.mockResolvedValue(["OLD-PRIVATE"]);
    grant_opens(false);

    await sync_shared_mailbox_grants();

    expect(h.open_grant).toHaveBeenCalledTimes(2);
    expect(h.store_secret).not.toHaveBeenCalled();
    expect(h.seal_grant).not.toHaveBeenCalled();
  });

  it("reseals a signed placeholder grant with the real mailbox id", async () => {
    serve(mailbox("owner-1", "owner"), true);
    grant_opens(true, "pending");

    await sync_shared_mailbox_grants();

    expect(h.store_secret).toHaveBeenCalledWith("shared-1", "SECRET");
    expect(h.seal_grant).toHaveBeenCalledWith(
      expect.objectContaining({
        mailbox_user_id: "shared-1",
        login_secret: "SECRET",
      }),
      "OWN-PUBLIC",
      [],
    );
    expect(h.fetch_member_public_key).not.toHaveBeenCalled();
    expect(h.add_grant).toHaveBeenCalledWith("mb-1", "owner-1", "RESEALED", 1);
  });

  it("refuses an unsigned placeholder grant", async () => {
    serve(mailbox("owner-1", "owner"), true);
    grant_opens(false, "pending");

    await sync_shared_mailbox_grants();

    expect(h.store_secret).not.toHaveBeenCalled();
    expect(h.seal_grant).not.toHaveBeenCalled();
  });

  it("refuses an unsigned grant once a signed one was seen", async () => {
    serve(mailbox("owner-1", "owner"), true);
    grant_opens(true);
    await sync_shared_mailbox_grants();
    h.store_secret.mockClear();

    const next = mailbox("owner-1", "owner");

    next.my_grant.credential_epoch = 2;
    serve(next, true);
    grant_opens(false);
    await sync_shared_mailbox_grants();

    expect(h.store_secret).not.toHaveBeenCalled();
    expect(h.seal_grant).not.toHaveBeenCalled();
  });

  it("refuses an unsigned grant the server labels as self for a member", async () => {
    serve(mailbox("owner-1", "owner"), false);
    grant_opens(false);

    await sync_shared_mailbox_grants();

    expect(h.store_secret).not.toHaveBeenCalled();
    expect(h.seal_grant).not.toHaveBeenCalled();
  });

  it("refuses an unsigned grant from another member", async () => {
    serve(mailbox("other-1", "other"), true);
    grant_opens(false);

    await sync_shared_mailbox_grants();

    expect(h.store_secret).not.toHaveBeenCalled();
  });

  it("accepts a grant signed by a granting member this device confirmed", async () => {
    localStorage.setItem(
      "astermail_shared_grant_granters_owner-1",
      JSON.stringify({ "other@astermail.org": "fp-SERVER-KEY" }),
    );
    serve(mailbox("other-1", "other"), false);
    grant_opens(true);

    await sync_shared_mailbox_grants();

    expect(h.open_grant).toHaveBeenCalledWith(
      "WRAPPED",
      ["OWN-PRIVATE"],
      "passphrase",
      ["SERVER-KEY"],
    );
    expect(h.store_secret).toHaveBeenCalledWith("shared-1", "SECRET");
  });

  it("opens nothing when a granting member was never confirmed", async () => {
    serve(mailbox("other-1", "other"), false);
    grant_opens(true);

    await sync_shared_mailbox_grants();

    expect(h.open_grant).not.toHaveBeenCalled();
    expect(h.store_secret).not.toHaveBeenCalled();
  });

  it("opens nothing when the granting member's key cannot be fetched", async () => {
    serve(mailbox("other-1", "other"), false);
    grant_opens(true);
    h.fetch_member_public_key.mockRejectedValue(new Error("key changed"));

    await sync_shared_mailbox_grants();

    expect(h.fetch_member_public_key).toHaveBeenCalledWith(
      "other",
      "other@astermail.org",
    );
    expect(h.open_grant).not.toHaveBeenCalled();
    expect(h.store_secret).not.toHaveBeenCalled();
  });
});

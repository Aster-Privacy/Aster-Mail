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
import { describe, it, expect, vi, beforeEach } from "vitest";

const store = new Map<string, unknown>();

vi.mock("@/services/crypto/secure_storage", () => ({
  device_store: vi.fn(async (key: string, value: unknown) => {
    store.set(key, JSON.parse(JSON.stringify(value)));
  }),
  device_retrieve_strict: vi.fn(async (key: string) =>
    store.has(key) ? JSON.parse(JSON.stringify(store.get(key))) : null,
  ),
}));

const key_entries = new Map<string, unknown>();

vi.mock("@/services/crypto/encrypted_storage", async () => {
  const support = (
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(key_entries);

  return {
    ...support,
    encrypted_delete_where: async (matches: (key: string) => boolean) => {
      floor_events.push("delete");
      delete_hook.run();

      return support.encrypted_delete_where(matches);
    },
    encrypted_get: vi.fn(async () => null),
    encrypted_set: vi.fn(async () => undefined),
    encrypted_delete: vi.fn(async (key: string) => {
      key_entries.delete(key);
    }),
  };
});

vi.mock("@/services/offline_email_cache", () => ({
  clear_email_cache: vi.fn(async () => undefined),
}));

vi.mock("@/services/search_index_store", () => ({
  clear_search_snapshots: vi.fn(async () => undefined),
}));

vi.mock("@/services/api/preferences", () => ({
  clear_preferences_cache: vi.fn(() => undefined),
  forget_account_preferences_cache: vi.fn(() => undefined),
}));

vi.mock("@/services/contact_email_index", () => ({
  invalidate_contact_email_index: vi.fn(() => undefined),
}));

vi.mock("@/services/crypto/guard_key_store", () => ({
  delete_guard_record: vi.fn(async () => undefined),
  delete_guard_hints_for: vi.fn(async () => undefined),
}));

const floor_events = vi.hoisted(() => [] as string[]);
const delete_hook = vi.hoisted(() => ({ run: (() => {}) as () => void }));
const begin_sync_floor_removal = vi.hoisted(() =>
  vi.fn((owner: string) => floor_events.push(`begin:${owner}`)),
);
const end_sync_floor_removal = vi.hoisted(() =>
  vi.fn((owner: string, _options?: { still_removed?: boolean }) =>
    floor_events.push(`end:${owner}`),
  ),
);

vi.mock("@/services/crypto/ratchet_sync_floor", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/ratchet_sync_floor")
  >()),
  begin_sync_floor_removal,
  end_sync_floor_removal,
}));

const vault_state = vi.hoisted(() => ({
  owner: null as string | null,
  vault: null as { identity_key: string } | null,
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  get_vault_owner_id: () => vault_state.owner,
  get_vault_from_memory: () => vault_state.vault,
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    can_persist_session: () => true,
  },
}));

const { reload_accounts_from_storage, remove_account, switch_account } =
  await import("./account_manager");
const { clear_search_snapshots } =
  await import("@/services/search_index_store");
const { store_encrypted_vault, get_stored_encrypted_vault } =
  await import("@/contexts/auth/session_passphrase");

const { is_undecided_opening, note_opening_claim } = await import(
  "@/services/crypto/opening_claims"
);
const { bootstrap_seen_scope } = await import(
  "@/services/crypto/bootstrap_seen_local"
);

const ACCOUNTS_KEY = "astermail_accounts_v6";
const FIRST = "3c74a773-b6e8-40ed-a375-c9a26fe97d04";
const SECOND = "1c2eabd0-ebdf-4f68-90d9-305cab7bc69a";

describe("remove_account", () => {
  beforeEach(() => {
    vault_state.owner = null;
    vault_state.vault = null;
    store.clear();
    localStorage.clear();
    delete_hook.run = () => {};
    end_sync_floor_removal.mockClear();
    store.set(ACCOUNTS_KEY, {
      accounts: [
        { id: FIRST, user: { id: FIRST }, added_at: 1 },
        { id: SECOND, user: { id: SECOND }, added_at: 2 },
      ],
      current_account_id: FIRST,
    });
  });

  it("forgets undecided openings once the last account is removed", async () => {
    await reload_accounts_from_storage();
    localStorage.setItem("astermail_undecided_openings_0011223344556677", "[]");
    localStorage.setItem("astermail_undecided_openings", "[]");

    await remove_account(SECOND);
    await remove_account(FIRST);

    expect(
      Object.keys(localStorage).filter((key) =>
        key.startsWith("astermail_undecided_openings"),
      ),
    ).toEqual([]);

    store.set(ACCOUNTS_KEY, {
      accounts: [
        { id: FIRST, user: { id: FIRST }, added_at: 1 },
        { id: SECOND, user: { id: SECOND }, added_at: 2 },
      ],
      current_account_id: FIRST,
    });
    await reload_accounts_from_storage();
  });

  it("clears a removed account's opening stores while another account is current", async () => {
    await reload_accounts_from_storage();
    key_entries.clear();

    const scopes: Record<string, string> = {};

    for (const account of [SECOND, FIRST]) {
      vault_state.owner = account;
      vault_state.vault = { identity_key: `identity_${account}` };
      scopes[account] = bootstrap_seen_scope(vault_state.vault)!;
      await note_opening_claim(`message_${account}`, "unknown", "a:b");
      localStorage.setItem(
        `astermail_bootstrap_seen_queue_${scopes[account]}`,
        "{}",
      );
      key_entries.set(`ratchet_bootstrap_seen_secret_${scopes[account]}`, 1);
    }

    await remove_account(SECOND);

    const stores = (scope: string) => [
      localStorage.getItem(`astermail_undecided_openings_${scope}`),
      localStorage.getItem(`astermail_bootstrap_seen_queue_${scope}`),
      key_entries.has(`ratchet_bootstrap_seen_secret_${scope}`),
    ];

    expect(stores(scopes[SECOND])).toEqual([null, null, false]);
    expect(stores(scopes[FIRST])).toEqual([
      expect.any(String),
      "{}",
      true,
    ]);

    store.set(ACCOUNTS_KEY, {
      accounts: [
        { id: FIRST, user: { id: FIRST }, added_at: 1 },
        { id: SECOND, user: { id: SECOND }, added_at: 2 },
      ],
      current_account_id: FIRST,
    });
    await reload_accounts_from_storage();
  });

  it("keeps this tab's account stores when another tab's current account is removed", async () => {
    await reload_accounts_from_storage();
    key_entries.clear();

    const scopes: Record<string, string> = {};

    for (const account of [FIRST, SECOND]) {
      vault_state.owner = account;
      vault_state.vault = { identity_key: `tab_${account}` };
      scopes[account] = bootstrap_seen_scope(vault_state.vault)!;
      await note_opening_claim(`message_${account}`, "unknown", "a:b");
    }

    await remove_account(FIRST);

    expect(
      localStorage.getItem(`astermail_undecided_openings_${scopes[FIRST]}`),
    ).toBeNull();
    expect(
      localStorage.getItem(`astermail_undecided_openings_${scopes[SECOND]}`),
    ).toEqual(expect.any(String));
    expect(is_undecided_opening(`message_${SECOND}`)).toBe(true);

    store.set(ACCOUNTS_KEY, {
      accounts: [
        { id: FIRST, user: { id: FIRST }, added_at: 1 },
        { id: SECOND, user: { id: SECOND }, added_at: 2 },
      ],
      current_account_id: FIRST,
    });
    await reload_accounts_from_storage();
  });

  it("drops this tab's held openings when its account is removed while another is current", async () => {
    await reload_accounts_from_storage();

    vault_state.owner = SECOND;
    vault_state.vault = { identity_key: `tab_${SECOND}` };
    await note_opening_claim(`message_${SECOND}`, "unknown", "a:b");

    await remove_account(SECOND);

    expect(is_undecided_opening(`message_${SECOND}`)).toBe(false);

    store.set(ACCOUNTS_KEY, {
      accounts: [
        { id: FIRST, user: { id: FIRST }, added_at: 1 },
        { id: SECOND, user: { id: SECOND }, added_at: 2 },
      ],
      current_account_id: FIRST,
    });
    await reload_accounts_from_storage();
  });

  it("wipes the stored vault and password for the removed account only", async () => {
    store_encrypted_vault(FIRST, "vault_first", "nonce_first");
    store_encrypted_vault(SECOND, "vault_second", "nonce_second");
    localStorage.setItem(`astermail_session_passphrase_${SECOND}`, "cipher");
    localStorage.setItem(`astermail_session_passphrase_iv_${SECOND}`, "iv");
    localStorage.setItem(`astermail_session_passphrase_${FIRST}`, "cipher");

    const result = await remove_account(SECOND);

    expect(result.removed).toBe(true);
    expect(get_stored_encrypted_vault(SECOND)).toBeNull();
    expect(
      localStorage.getItem(`astermail_session_passphrase_${SECOND}`),
    ).toBeNull();
    expect(
      localStorage.getItem(`astermail_session_passphrase_iv_${SECOND}`),
    ).toBeNull();
    expect(get_stored_encrypted_vault(FIRST)).not.toBeNull();
    expect(localStorage.getItem(`astermail_session_passphrase_${FIRST}`)).toBe(
      "cipher",
    );
  });

  it("deletes the removed account's key store entries without the vault", async () => {
    key_entries.clear();
    for (const account of [FIRST, SECOND]) {
      key_entries.set(`ratchet_state_${account}_h1_aaaa`, 1);
      key_entries.set(`ratchet_plaintext_${account}_h1_bbbb`, 1);
      key_entries.set(`ratchet_identity_pin_${account}_h1_cccc`, 1);
      key_entries.set(`ratchet_identity_change_${account}_h1_dddd`, 1);
      key_entries.set(`ratchet_owner_key_pin_${account}_h1_eeee`, 1);
      key_entries.set(`ratchet_identity_untrusted_${account}_h1_ffff`, 1);
      key_entries.set(`ratchet_sender_identity_history_${account}_h1_gggg`, 1);
      key_entries.set(`ratchet_conversation_index_${account}`, 1);
      key_entries.set(`storage_name_key_${account}`, 1);
    }

    const result = await remove_account(FIRST, { erase_contact_keys: true });

    expect(result.removed).toBe(true);

    const left = [...key_entries.keys()];

    expect(left.filter((key) => key.includes(FIRST))).toEqual([]);
    expect(left.filter((key) => key.includes(SECOND))).toHaveLength(9);
  });

  it("keeps contact keys unless told to erase them", async () => {
    const kept = [
      `ratchet_identity_pin_${FIRST}_h1_cccc`,
      `storage_name_key_${FIRST}`,
    ];

    key_entries.clear();
    for (const name of [
      ...kept,
      `ratchet_state_${FIRST}_h1_aaaa`,
      `ratchet_plaintext_${FIRST}_h1_bbbb`,
      `ratchet_conversation_index_${FIRST}`,
    ]) {
      key_entries.set(name, 1);
    }

    await reload_accounts_from_storage();
    await remove_account(FIRST);

    expect([...key_entries.keys()]).toEqual(kept);
  });

  it.each([
    ["erases", true],
    ["keeps", false],
  ])("%s an earlier id's contact keys with its account", async (_name, erase) => {
    const earlier = "77777777-8888-4999-8aaa-bbbbbbbbbbbb";
    const entry = `ratchet_identity_pin_${earlier}_h2_a`;
    const lineage = `astermail_vault_lineage_${earlier}`;

    key_entries.set(entry, { fingerprint: "a" });
    localStorage.setItem(lineage, JSON.stringify(["a"]));
    localStorage.setItem(
      `astermail_vault_earlier_ids_${FIRST}`,
      JSON.stringify([earlier, SECOND]),
    );
    localStorage.setItem(`astermail_vault_lineage_${SECOND}`, "[]");

    await reload_accounts_from_storage();
    const { removed } = await remove_account(FIRST, {
      erase_contact_keys: erase,
    });

    expect(removed).toBe(true);
    expect(key_entries.has(entry)).toBe(!erase);
    expect(localStorage.getItem(lineage) === null).toBe(erase);
    expect(localStorage.getItem(`astermail_vault_lineage_${SECOND}`)).toBe(
      "[]",
    );
  });

  it("clears an account that another tab removed", async () => {
    store_encrypted_vault(SECOND, "vault_second", "nonce_second");
    key_entries.clear();
    key_entries.set(`ratchet_state_${SECOND}_h1_aaaa`, 1);
    key_entries.set(`ratchet_state_${FIRST}_h1_aaaa`, 1);
    localStorage.setItem(
      "astermail_accounts_removed",
      JSON.stringify([SECOND]),
    );
    floor_events.length = 0;

    const other_tab = new BroadcastChannel("aster-account-removal");

    other_tab.postMessage({
      user_id: SECOND,
      erase_contact_keys: false,
      removed_at: Date.now(),
    });
    other_tab.close();

    await vi.waitFor(() => expect(floor_events).toContain(`end:${SECOND}`));

    expect(floor_events[0]).toBe(`begin:${SECOND}`);
    expect(floor_events).toContain("delete");
    expect(floor_events.at(-1)).toBe(`end:${SECOND}`);
    expect(get_stored_encrypted_vault(SECOND)).toBeNull();
    expect([...key_entries.keys()]).toEqual([`ratchet_state_${FIRST}_h1_aaaa`]);
  });

  it("blocks writes but keeps data when another tab reports a removal it did not record", async () => {
    store_encrypted_vault(SECOND, "vault_second", "nonce_second");
    floor_events.length = 0;

    const other_tab = new BroadcastChannel("aster-account-removal");

    other_tab.postMessage({
      user_id: SECOND,
      erase_contact_keys: false,
      removed_at: Date.now(),
    });
    other_tab.close();

    await vi.waitFor(() => expect(floor_events).toContain(`end:${SECOND}`));

    expect(floor_events).toEqual([`begin:${SECOND}`, `end:${SECOND}`]);
    expect(get_stored_encrypted_vault(SECOND)).not.toBeNull();
  });

  it("ignores a removal notice older than the account's latest re-add", async () => {
    store_encrypted_vault(SECOND, "vault_second", "nonce_second");
    localStorage.setItem(
      "astermail_accounts_removed",
      JSON.stringify([SECOND]),
    );
    localStorage.setItem(
      "astermail_accounts_readded",
      JSON.stringify({ [SECOND]: 2000 }),
    );
    floor_events.length = 0;

    const other_tab = new BroadcastChannel("aster-account-removal");

    other_tab.postMessage({
      user_id: SECOND,
      erase_contact_keys: false,
      removed_at: 1000,
    });
    other_tab.postMessage({
      user_id: SECOND,
      erase_contact_keys: false,
      removed_at: 3000,
    });
    other_tab.close();

    await vi.waitFor(() => expect(floor_events).toContain(`end:${SECOND}`));

    expect(floor_events.filter((e) => e === `begin:${SECOND}`)).toHaveLength(
      1,
    );
    expect(get_stored_encrypted_vault(SECOND)).toBeNull();
  });

  it("does not keep blocking an account added again while its removal ran", async () => {
    store_encrypted_vault(SECOND, "vault_second", "nonce_second");
    localStorage.setItem(
      "astermail_accounts_removed",
      JSON.stringify([SECOND]),
    );
    delete_hook.run = () => {
      localStorage.setItem(
        "astermail_accounts_readded",
        JSON.stringify({ [SECOND]: 5000 }),
      );
    };
    floor_events.length = 0;

    const other_tab = new BroadcastChannel("aster-account-removal");

    other_tab.postMessage({
      user_id: SECOND,
      erase_contact_keys: false,
      removed_at: 1000,
    });
    other_tab.close();

    await vi.waitFor(() => expect(floor_events).toContain(`end:${SECOND}`));

    expect(end_sync_floor_removal).toHaveBeenLastCalledWith(SECOND, {
      still_removed: false,
    });
  });

  it("ignores a removal notice older than a re-add another tab announced", async () => {
    store_encrypted_vault(SECOND, "vault_second", "nonce_second");
    floor_events.length = 0;

    const other_tab = new BroadcastChannel("aster-account-removal");

    other_tab.postMessage({ kind: "readded", user_id: SECOND, readded_at: 5000 });
    other_tab.postMessage({
      user_id: SECOND,
      erase_contact_keys: false,
      removed_at: 4000,
    });
    other_tab.postMessage({
      user_id: FIRST,
      erase_contact_keys: false,
      removed_at: 6000,
    });
    other_tab.close();

    await vi.waitFor(() => expect(floor_events).toContain(`end:${FIRST}`));

    expect(floor_events).not.toContain(`begin:${SECOND}`);
  });

  it("orders a removal after an earlier re-add even when the clock goes back", async () => {
    localStorage.setItem(
      "astermail_accounts_readded",
      JSON.stringify({ [SECOND]: 2000 }),
    );

    const heard: number[] = [];
    const listener = new BroadcastChannel("aster-account-removal");

    listener.onmessage = (event: MessageEvent) => {
      if (event.data?.user_id === SECOND && "removed_at" in event.data) {
        heard.push(event.data.removed_at);
      }
    };

    await reload_accounts_from_storage();

    const clock = vi.spyOn(Date, "now").mockReturnValue(1000);

    try {
      await remove_account(SECOND);
    } finally {
      clock.mockRestore();
    }

    await vi.waitFor(() => expect(heard).toHaveLength(1));
    listener.close();

    expect(heard[0]).toBeGreaterThan(2000);
  });

  it("deletes only the removed account's saved search index", async () => {
    await reload_accounts_from_storage();
    vi.mocked(clear_search_snapshots).mockClear();

    await remove_account(SECOND);

    expect(vi.mocked(clear_search_snapshots).mock.calls).toEqual([
      [{ account_id: SECOND }],
    ]);
  });

  it("keeps saved search indexes when switching accounts", async () => {
    await reload_accounts_from_storage();
    vi.mocked(clear_search_snapshots).mockClear();

    await switch_account(SECOND);

    expect(vi.mocked(clear_search_snapshots).mock.calls).toEqual([["none"]]);
  });

  it("keeps the floor across sign-out", async () => {
    await reload_accounts_from_storage();
    localStorage.setItem(`aster_vault_open_floor:${SECOND}`, "{}");

    const result = await remove_account(SECOND, {
      keep_vault_open_floor: true,
    });

    expect(result.removed).toBe(true);
    expect(localStorage.getItem(`aster_vault_open_floor:${SECOND}`)).toBe("{}");
  });

  it("forgets the floor when the account is removed", async () => {
    await reload_accounts_from_storage();
    localStorage.setItem(`aster_vault_open_floor:${FIRST}`, "{}");
    localStorage.setItem(`aster_vault_open_floor:${SECOND}`, "{}");

    const result = await remove_account(SECOND);

    expect(result.removed).toBe(true);
    expect(localStorage.getItem(`aster_vault_open_floor:${SECOND}`)).toBeNull();
    expect(localStorage.getItem(`aster_vault_open_floor:${FIRST}`)).toBe("{}");
  });

  it("forgets the removed account's held sync floors", async () => {
    await reload_accounts_from_storage();
    key_entries.clear();
    key_entries.set(`ratchet_state_${SECOND}_h1_aaaa`, 1);
    floor_events.length = 0;

    await remove_account(SECOND);

    expect(floor_events[0]).toBe(`begin:${SECOND}`);
    expect(floor_events).toContain("delete");
    expect(floor_events[floor_events.length - 1]).toBe(`end:${SECOND}`);
  });

  it("leaves stored material alone when the account is not on the roster", async () => {
    store_encrypted_vault("someone-else", "vault", "nonce");

    const result = await remove_account("someone-else");

    expect(result.removed).toBe(false);
    expect(get_stored_encrypted_vault("someone-else")).not.toBeNull();
  });
});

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
import type { EncryptedVault } from "@/services/crypto/key_manager";
import type { PrekeyBundle } from "@/services/crypto/x3dh";

import {
  describe,
  it,
  expect,
  afterEach,
  beforeAll,
  beforeEach,
  vi,
} from "vitest";
import * as openpgp from "openpgp";

interface ListedAlias {
  id?: string;
  local: string;
  domain: string;
  hash: string;
  is_random: boolean;
  expires_at?: string;
  is_enabled?: boolean;
  from_server?: boolean;
  encrypted_local_part?: string;
  local_part_nonce?: string;
}

interface ListedDomain {
  id: string;
  domain_name: string;
  is_shared?: boolean;
  shared_from?: string;
  addresses: Array<{ id?: string; local: string; hash: string }>;
}

const h = vi.hoisted(() => ({
  store: new Map<string, unknown>(),
  memory: null as unknown,
  key: null as Uint8Array | null,
  aliases: [] as ListedAlias[],
  domains: [] as ListedDomain[],
  ghosts: [] as ListedAlias[],
  aliases_fail: false,
  domains_fail: false,
  failing_domains: [] as string[],
  active_domain_loads: 0,
  most_domain_loads: 0,
  refresh: async (): Promise<boolean> => false,
  account: 0,
  on_list: (): void | Promise<void> => {},
  posted: [] as unknown[],
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => `acct-${h.account}`,
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  get_vault_from_memory: () => h.memory,
  get_vault_account_epoch: () => 0,
  is_vault_owned_by: () => true,
  has_vault_in_memory_for: () => h.memory !== null,
}));

vi.mock("@/services/crypto/vault_cas_write", async (original) => ({
  ...(await original<object>()),
  write_vault_merged: async ({ next }: { next: unknown }) => {
    h.memory = next;

    return { status: "written" };
  },
}));

vi.mock("@/services/crypto/storage_write_key", async (original) => ({
  ...(await original<object>()),
  load_verifying_storage_key_bytes: async () =>
    h.key ? new Uint8Array(h.key) : null,
  load_storage_write_key_bytes: async () =>
    h.key ? new Uint8Array(h.key) : null,
  get_storage_write_crypto_key: async () =>
    h.key
      ? crypto.subtle.importKey(
          "raw",
          new Uint8Array(h.key),
          "AES-GCM",
          false,
          ["encrypt", "decrypt"],
        )
      : null,
}));

vi.mock("@/services/crypto/own_key_refresh", () => ({
  refresh_own_keys_once: async () => h.refresh(),
}));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: vi.fn(async (key: string) =>
    h.store.has(key) ? JSON.parse(JSON.stringify(h.store.get(key))) : null,
  ),
  encrypted_set: vi.fn(async (key: string, value: unknown) => {
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  }),
  encrypted_delete: vi.fn(async (key: string) => {
    h.store.delete(key);
  }),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => `acct-${h.account}`,
  get_current_account: async () => ({
    user: { id: `acct-${h.account}`, email: "me@astermail.org" },
  }),
}));

vi.mock("@/services/api/client", async (original) => ({
  ...(await original<object>()),
  api_client: {
    post: async (_path: string, body: unknown) => {
      h.posted.push(body);

      return { data: { id: "created" } };
    },
  },
}));

vi.mock("@/services/api/aliases", async (original) => ({
  ...(await original<object>()),
  list_all_aliases: async () => {
    const listed = h.aliases;

    await h.on_list();

    return h.aliases_fail
      ? { aliases: [], max_aliases: 0, total: 0, error: "offline" }
      : { aliases: listed, max_aliases: 10, total: listed.length };
  },
  decrypt_aliases: async (listed: ListedAlias[]) =>
    listed.map((alias) => ({
      id: alias.id ?? `${alias.local}@${alias.domain}`,
      full_address: `${alias.local}@${alias.domain}`,
      local_part: alias.local,
      domain: alias.domain,
      alias_address_hash: alias.hash,
      is_random: alias.is_random,
      local_part_unverified: alias.is_random,
      local_part_from_server: alias.from_server,
    })),
}));

vi.mock("@/services/api/domains", async (original) => ({
  ...(await original<object>()),
  list_domains: async () =>
    h.domains_fail
      ? { error: "offline" }
      : {
          data: {
            domains: h.domains.map((domain) => ({
              ...domain,
              status: "active",
            })),
          },
        },
  list_domain_addresses: async (id: string) => {
    h.active_domain_loads += 1;
    h.most_domain_loads = Math.max(h.most_domain_loads, h.active_domain_loads);
    await new Promise((resolve) => setTimeout(resolve, 1));
    h.active_domain_loads -= 1;

    return h.failing_domains.includes(id)
      ? { error: "server error" }
      : {
          data: {
            addresses:
              h.domains.find((domain) => domain.id === id)?.addresses ?? [],
          },
        };
  },
  decrypt_domain_addresses: async (
    listed: Array<{ id?: string; local: string; hash: string }>,
  ) =>
    listed.map((address) => ({
      id: address.id ?? address.local,
      local_part: address.local,
      local_part_hash: address.hash,
    })),
}));

vi.mock("@/services/api/ghost_aliases", async (original) => ({
  ...(await original<object>()),
  list_ghost_aliases: async () => ({
    data: { aliases: h.ghosts, total: h.ghosts.length },
  }),
  decrypt_ghost_aliases: async (listed: ListedAlias[]) =>
    listed.map((alias) => ({
      id: alias.id ?? `${alias.local}@${alias.domain}`,
      expires_at: alias.expires_at,
      is_enabled: alias.is_enabled ?? true,
      full_address: `${alias.local}@${alias.domain}`,
      local_part: alias.local,
      domain: alias.domain,
      alias_address_hash: alias.hash,
    })),
}));

vi.mock("@/services/recipient_classification", () => ({
  get_cached_recipient_classification: () => "internal",
  classify_recipients: async () => new Map(),
  is_internal_recipient: () => true,
}));

import {
  settle_own_bundle,
  type BundleVerification,
} from "@/services/crypto/ratchet_own_bundle";
import { settle_sender_verification } from "@/services/crypto/sender_verification";
import { clear_ratchet_verification_status } from "@/services/crypto/ratchet_verification_status";
import { reset_storage_name_state } from "@/services/crypto/storage_key_names";
import { reset_contact_entry_state } from "@/services/crypto/contact_entries";
import {
  own_address_standing,
  record_proven_own_addresses,
  reset_own_address_lookup,
} from "@/services/crypto/own_address_lookup";
import {
  begin_address_release,
  release_deleted_alias,
  release_deleted_domain,
  release_deleted_domain_address,
  release_deleted_ghost_alias,
} from "@/services/crypto/own_address_release";
import { KeyPinUnavailableError } from "@/services/crypto/ratchet_types";
import { create_alias } from "@/services/api/aliases/crud";
import { create_ghost_alias } from "@/services/api/ghost_aliases";
import { store_learned_own_forms } from "@/services/own_address_registry";
import { own_address_form } from "@/services/crypto/own_address_form";

const ALIAS = "side.name@astermail.org";
const CUSTOM = "me@mydomain.example";
const CONTACT = "contact@astermail.org";

const SERVED_BUNDLE = {
  kem_identity_key: btoa("served-identity-key-dddddddddddddddd"),
  signed_prekey: btoa("served-signed-prekey-ddddddddddddddd"),
  signed_prekey_signature: "signature",
  pq_kem_public_key: null,
} as unknown as PrekeyBundle;

interface TestKey {
  privateKey: string;
  publicKey: string;
}

let own: TestKey;
let foreign: TestKey;

async function make_key(email: string): Promise<TestKey> {
  return openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email }],
    format: "armored",
  });
}

async function vault_tag(
  key: Uint8Array,
  info: string,
  input: string,
): Promise<string> {
  const label = new TextEncoder().encode(info);
  const combined = new Uint8Array(key.length + label.length);

  combined.set(key, 0);
  combined.set(label, key.length);

  const hmac_key = await crypto.subtle.importKey(
    "raw",
    await crypto.subtle.digest("SHA-256", combined),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const tag = await crypto.subtle.sign(
    "HMAC",
    hmac_key,
    new TextEncoder().encode(input),
  );

  return btoa(String.fromCharCode(...new Uint8Array(tag)));
}

const VAULT_KEY = new Uint8Array(32).fill(9);
const LEGACY_KEY = new Uint8Array(32).fill(3);

function folded(local: string): string {
  return local.toLowerCase().replace(/\./g, "");
}

async function sealed_local(
  key: Uint8Array,
  local: string,
): Promise<{ encrypted_local_part: string; local_part_nonce: string }> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const aes_key = await crypto.subtle.importKey(
    "raw",
    new Uint8Array(key),
    "AES-GCM",
    false,
    ["encrypt"],
  );
  const sealed = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    aes_key,
    new TextEncoder().encode(local),
  );

  return {
    encrypted_local_part: btoa(String.fromCharCode(...new Uint8Array(sealed))),
    local_part_nonce: btoa(String.fromCharCode(...iv)),
  };
}

async function alias_entry(
  address: string,
  options: { hashed_as?: string; key?: Uint8Array; is_random?: boolean } = {},
): Promise<ListedAlias> {
  const [local, domain] = address.split("@");
  const [hash_local, hash_domain] = (options.hashed_as ?? address).split("@");

  return {
    id: address,
    local,
    domain,
    is_random: options.is_random ?? false,
    ...(await sealed_local(options.key ?? VAULT_KEY, local)),
    hash: await vault_tag(
      options.key ?? VAULT_KEY,
      "astermail-alias-hmac-v1",
      `${folded(hash_local)}@${hash_domain}`,
    ),
  };
}

async function domain_address(
  local: string,
  domain_name: string,
  key: Uint8Array = VAULT_KEY,
): Promise<{ local: string; hash: string }> {
  return {
    local,
    hash: await vault_tag(
      key,
      "astermail-domain-address-hmac-v1",
      `${folded(local)}@${domain_name.toLowerCase()}`,
    ),
  };
}

async function owned_domain(
  domain_name: string,
  locals: string[],
  extra: Partial<ListedDomain> = {},
): Promise<ListedDomain> {
  return {
    id: `domain-${domain_name}`,
    domain_name,
    addresses: await Promise.all(
      locals.map((local) => domain_address(local, domain_name)),
    ),
    ...extra,
  };
}

function alias_row(entry: ListedAlias) {
  return {
    id: entry.id ?? `${entry.local}@${entry.domain}`,
    local_part: entry.local,
    domain: entry.domain,
    full_address: `${entry.local}@${entry.domain}`,
    alias_address_hash: entry.hash,
  };
}

async function delete_alias_row(
  entry: ListedAlias,
  listed: ListedAlias[] = [entry],
): Promise<void> {
  await release_deleted_alias(
    begin_address_release(),
    alias_row(entry),
    listed.map(alias_row),
  );
}

async function delete_domain_row(
  domain: ListedDomain,
  listed: ListedDomain[] = [domain],
): Promise<void> {
  await release_deleted_domain(
    begin_address_release(),
    domain,
    domain.addresses.map((address) => ({
      id: address.id ?? address.local,
      domain_id: domain.id,
      local_part: address.local,
      local_part_hash: address.hash,
    })),
    listed,
  );
}

async function delete_domain_address_row(
  domain: ListedDomain,
  local: string,
  listed: ListedDomain[] = [domain],
): Promise<void> {
  const rows = listed.flatMap((each) =>
    each.addresses.map((address) => ({
      id: address.id ?? address.local,
      domain_id: each.id,
      local_part: address.local,
      local_part_hash: address.hash,
    })),
  );
  const row = rows.find(
    (each) => each.domain_id === domain.id && each.local_part === local,
  );

  if (!row) throw new Error("no such address row");

  await release_deleted_domain_address(
    begin_address_release(),
    row,
    domain,
    rows,
    listed,
  );
}

function own_vault(): EncryptedVault {
  return {
    identity_key: own.privateKey,
    previous_keys: [],
    ratchet_identity_public: btoa("own-identity-key-aaaaaaaaaaaaaaaaaaaa"),
    ratchet_signed_prekey_public: btoa("own-signed-prekey-aaaaaaaaaaaaaaaaaaa"),
    ratchet_pq_identity_public: null,
  } as unknown as EncryptedVault;
}

function holding(addresses: string[]): EncryptedVault {
  return {
    ...own_vault(),
    confirmed_own_addresses: addresses.map(own_address_form),
  } as EncryptedVault;
}

function hold(...addresses: string[]): void {
  const vault = h.memory as EncryptedVault;

  h.memory = {
    ...vault,
    confirmed_own_addresses: [
      ...(vault.confirmed_own_addresses ?? []),
      ...addresses.map(own_address_form),
    ],
  } as EncryptedVault;
}

function first_contact(owner_public_key: string): BundleVerification {
  return {
    verdict: "verified",
    format: "v2",
    strict: true,
    owner_pin: "first",
    flagged_untrusted: false,
    accepted_by_user: false,
    owner_public_key,
  } as unknown as BundleVerification;
}

beforeAll(async () => {
  own = await make_key("me@astermail.org");
  foreign = await make_key("me@astermail.org");
}, 30000);

beforeEach(async () => {
  h.store.clear();
  h.memory = holding([ALIAS, CUSTOM]);
  h.key = new Uint8Array(VAULT_KEY);
  h.aliases = [await alias_entry(ALIAS)];
  h.domains = [await owned_domain("mydomain.example", ["me"])];
  h.ghosts = [];
  h.aliases_fail = false;
  h.domains_fail = false;
  h.failing_domains = [];
  h.active_domain_loads = 0;
  h.most_domain_loads = 0;
  h.refresh = async () => false;
  h.on_list = () => {};
  h.posted = [];
  h.account += 1;
  reset_storage_name_state();
  reset_contact_entry_state();
  reset_own_address_lookup();
  clear_ratchet_verification_status();
});

afterEach(() => {
  vi.useRealTimers();
});

function settle_served(address: string): Promise<BundleVerification> {
  return settle_own_bundle(
    address,
    SERVED_BUNDLE,
    first_contact(foreign.publicKey),
    own_vault(),
  );
}

type SendOutcome = "refused" | "held" | "accepted";

async function send_outcome(address: string): Promise<SendOutcome> {
  try {
    const settled = await settle_served(address);

    return settled.owner_pin === "changed" ? "refused" : "accepted";
  } catch (caught) {
    if (caught?.constructor?.name === "OwnAddressKeyRefusedError") {
      return "refused";
    }
    if (caught instanceof KeyPinUnavailableError) return "held";
    throw caught;
  }
}

async function served_key_outcome(address: string): Promise<{
  send: SendOutcome;
  received: string;
}> {
  const send = await send_outcome(address);
  const received = await settle_sender_verification(
    address,
    [foreign.publicKey],
    "verified",
    async () => false,
  );

  return { send, received };
}

function reload_device_state(): void {
  reset_own_address_lookup();
  reset_storage_name_state();
  reset_contact_entry_state();
  clear_ratchet_verification_status();
}

function leave_out_of_lists(): void {
  h.aliases = [];
  h.domains = [];
}

const OWN_REFUSED = { send: "refused", received: "no_keys" };
const OTHER = { send: "accepted", received: "verified" };

describe("a key the vault does not hold, served for an alias or a custom domain address", () => {
  for (const address of [ALIAS, CUSTOM]) {
    it(`is refused for ${address} without marking the address untrusted`, async () => {
      await expect(settle_served(address)).rejects.toMatchObject({
        name: "OwnAddressKeyRefusedError",
      });
      await expect(settle_served(address)).rejects.toBeInstanceOf(
        KeyPinUnavailableError,
      );
    });

    it(`does not verify mail from ${address}`, async () => {
      expect(
        await settle_sender_verification(
          address,
          [foreign.publicKey],
          "verified",
          async () => false,
        ),
      ).toBe("no_keys");
    });
  }

  it("refuses a key the vault does not hold for an own ghost alias", async () => {
    const ghost = "quiet.fox42@realiased.me";

    hold(ghost);
    h.ghosts = [await alias_entry(ghost)];

    expect(await served_key_outcome(ghost)).toEqual(OWN_REFUSED);
  });

  it("refuses a key the vault does not hold for a ghost alias created on this device", async () => {
    leave_out_of_lists();

    await create_ghost_alias("Quiet.Fox7", 7);
    reload_device_state();

    expect(await served_key_outcome("quiet.fox7@realiased.me")).toEqual(
      OWN_REFUSED,
    );
  });
});

describe("addresses that keep working", () => {
  for (const address of [ALIAS, CUSTOM]) {
    it(`accepts the current own key for ${address}`, async () => {
      const verification = first_contact(own.publicKey);

      expect(
        await settle_own_bundle(
          address,
          SERVED_BUNDLE,
          verification,
          own_vault(),
        ),
      ).toBe(verification);
      expect(
        await settle_sender_verification(
          address,
          [own.publicKey],
          "verified",
          async () => true,
        ),
      ).toBe("verified");
    });
  }

  it("leaves a contact on the usual first contact checks", async () => {
    const verification = first_contact(foreign.publicKey);

    expect(
      await settle_own_bundle(
        CONTACT,
        SERVED_BUNDLE,
        verification,
        own_vault(),
      ),
    ).toBe(verification);
    expect(
      await settle_sender_verification(
        CONTACT,
        [foreign.publicKey],
        "verified",
        async () => false,
      ),
    ).toBe("verified");
  });
});

describe("an own address that a later list leaves out", () => {
  for (const address of [ALIAS, CUSTOM]) {
    it(`still holds ${address} to the own key`, async () => {
      expect(await served_key_outcome(address)).toEqual(OWN_REFUSED);

      vi.useFakeTimers({ toFake: ["Date"], now: Date.now() + 10 * 60_000 });
      leave_out_of_lists();

      expect(await served_key_outcome(address)).toEqual(OWN_REFUSED);
    });

    it(`still holds ${address} to the own key after a reload`, async () => {
      await served_key_outcome(address);
      leave_out_of_lists();
      reload_device_state();

      expect(await served_key_outcome(address)).toEqual(OWN_REFUSED);
    });
  }

  it("keeps a random alias the vault holds after the list drops it", async () => {
    const random = "x7k2q9@astermail.org";

    hold(random);
    h.aliases = [await alias_entry(random, { is_random: true })];
    expect(await served_key_outcome(random)).toEqual(OWN_REFUSED);

    leave_out_of_lists();
    reload_device_state();

    expect(await served_key_outcome(random)).toEqual(OWN_REFUSED);
  });

  it("lets the user's own alias delete release the address", async () => {
    const [real] = h.aliases;

    await served_key_outcome(ALIAS);
    leave_out_of_lists();
    await delete_alias_row(real);
    reload_device_state();

    expect(await served_key_outcome(ALIAS)).toEqual(OTHER);
  });

  it("lets the user's own domain delete release its addresses", async () => {
    const [real] = h.domains;

    await served_key_outcome(CUSTOM);
    leave_out_of_lists();
    await delete_domain_row(real);
    reload_device_state();

    expect(await served_key_outcome(CUSTOM)).toEqual(OTHER);
  });

  it("keeps other remembered addresses after one is deleted", async () => {
    await served_key_outcome(ALIAS);
    await delete_domain_row(h.domains[0]);
    leave_out_of_lists();
    reload_device_state();

    expect(await served_key_outcome(ALIAS)).toEqual(OWN_REFUSED);
  });

  it("holds an alias created on this device before any list shows it", async () => {
    leave_out_of_lists();

    await create_alias("new.one", "astermail.org");
    reload_device_state();

    expect(h.posted).toHaveLength(1);
    expect(await served_key_outcome("newone@astermail.org")).toEqual(
      OWN_REFUSED,
    );
  });
});

describe("entries in the lists that the vault key does not prove", () => {
  it("holds an alias whose hash binds a different domain, and never remembers it", async () => {
    const swapped = "side.name@victim.example";

    h.aliases = [await alias_entry(swapped, { hashed_as: ALIAS })];

    expect(await send_outcome(swapped)).toBe("held");

    leave_out_of_lists();
    reload_device_state();

    expect(await served_key_outcome(swapped)).toEqual(OTHER);
  });

  it("holds an alias hashed under a key other than the vault key", async () => {
    h.memory = own_vault();
    h.aliases = [await alias_entry(ALIAS, { key: LEGACY_KEY })];

    expect(await send_outcome(ALIAS)).toBe("held");

    leave_out_of_lists();
    reload_device_state();

    expect(await served_key_outcome(ALIAS)).toEqual(OTHER);
  });

  it("holds every listed alias when the vault has no key that can prove one", async () => {
    h.memory = holding([]);
    h.key = null;

    expect(await send_outcome(ALIAS)).toBe("held");
    expect(await send_outcome(CUSTOM)).toBe("held");
  });

  it("does not count a listed domain without proven addresses as own", async () => {
    h.domains = [await owned_domain("victim.example", [])];

    expect(await served_key_outcome("friend@victim.example")).toEqual(OTHER);

    h.domains = [];
    reload_device_state();

    expect(await served_key_outcome("friend@victim.example")).toEqual(OTHER);
  });

  it("holds a domain address whose hash the vault key does not prove", async () => {
    const forged = await owned_domain("victim.example", []);

    forged.addresses = [
      await domain_address("friend", "victim.example", LEGACY_KEY),
    ];
    h.domains = [forged];

    expect(await send_outcome("friend@victim.example")).toBe("held");

    h.domains = [];
    reload_device_state();

    expect(await served_key_outcome("friend@victim.example")).toEqual(OTHER);
  });

  it("refuses a key the vault does not hold for your own address on a shared domain", async () => {
    const shared = await owned_domain("family.example", ["kid"], {
      is_shared: true,
      shared_from: "parent@family.example",
    });

    hold("kid@family.example");
    shared.addresses.push(
      await domain_address("parent", "family.example", LEGACY_KEY),
    );
    h.domains = [shared];

    expect(await served_key_outcome("kid@family.example")).toEqual(OWN_REFUSED);
    expect(await served_key_outcome("parent@family.example")).toEqual(OTHER);
    expect(await served_key_outcome("sibling@family.example")).toEqual(OTHER);
  });

  it("sends to family members while a shared domain's addresses fail to load", async () => {
    h.domains = [
      await owned_domain("family.example", ["kid"], {
        is_shared: true,
        shared_from: "parent@family.example",
      }),
    ];
    h.failing_domains = ["domain-family.example"];

    expect(await served_key_outcome("parent@family.example")).toEqual(OTHER);
  });

  for (const listed of [
    "astermail.org",
    "ASTER.CX",
    "mail.astermail.net",
    "realiased.me",
  ]) {
    it(`ignores ${listed} listed as a custom domain`, async () => {
      const contact = `friend@${listed.toLowerCase()}`;

      h.domains = [await owned_domain(listed, ["friend"])];

      expect(await served_key_outcome(contact)).toEqual(OTHER);

      h.domains = [];
      reload_device_state();

      expect(await served_key_outcome(contact)).toEqual(OTHER);
    });
  }

  it("counts an address the server names as your own only once it is proven", async () => {
    store_learned_own_forms(`acct-${h.account}`, ["bob@astermail.org"]);

    expect(await served_key_outcome("bob@astermail.org")).toEqual(OTHER);

    store_learned_own_forms(`acct-${h.account}`, [ALIAS]);

    expect(await served_key_outcome(ALIAS)).toEqual(OWN_REFUSED);
  });

  it("matches a domain address listed in punycode against its Unicode form", async () => {
    hold("me@m\u00fcnchen.de");
    h.domains = [await owned_domain("xn--mnchen-3ya.de", ["me"])];

    expect(await served_key_outcome("me@m\u00fcnchen.de")).toEqual(OWN_REFUSED);
  });

  it("forgets the list of an account that was switched away while it loaded", async () => {
    const first_account = h.account;

    h.memory = own_vault();
    h.on_list = () => {
      h.account = first_account + 1;
    };
    await send_outcome(CONTACT);
    h.on_list = () => {};
    h.account = first_account;
    h.aliases = [];
    reload_device_state();

    expect(await served_key_outcome(ALIAS)).toEqual(OTHER);
  });
});

describe("sends that an honest server keeps working", () => {
  async function many_domains(count: number): Promise<ListedDomain[]> {
    return Promise.all(
      Array.from({ length: count }, (_, index) =>
        owned_domain(`owned-${index}.example`, ["me"]),
      ),
    );
  }

  it("sends to a contact and holds the last of 51 own domains to the own key", async () => {
    hold("me@owned-50.example");
    h.domains = await many_domains(51);

    expect(await served_key_outcome("bob@astermail.org")).toEqual(OTHER);
    expect(await served_key_outcome("me@owned-50.example")).toEqual(
      OWN_REFUSED,
    );
  });

  it("loads the addresses of at most four domains at once", async () => {
    h.domains = await many_domains(12);

    await send_outcome(CONTACT);

    expect(h.most_domain_loads).toBeGreaterThan(0);
    expect(h.most_domain_loads).toBeLessThanOrEqual(4);
  });

  it("sends to contacts while one own domain's addresses fail to load", async () => {
    hold("me@owned-0.example");
    h.domains = await many_domains(3);
    h.failing_domains = ["domain-owned-1.example"];

    expect(await served_key_outcome("bob@astermail.org")).toEqual(OTHER);
    expect(await served_key_outcome("friend@elsewhere.example")).toEqual(OTHER);
    expect(await send_outcome("me@owned-1.example")).toBe("held");
    expect(await served_key_outcome("me@owned-0.example")).toEqual(OWN_REFUSED);
  });

  it("sends to a contact while the alias and domain lists cannot be loaded", async () => {
    h.aliases_fail = true;
    h.domains_fail = true;

    expect(await served_key_outcome(CONTACT)).toEqual(OTHER);
  });

  for (const [label, prepare] of [
    [
      "an alias hashed under another key",
      async () => {
        h.aliases = [await alias_entry(ALIAS, { key: LEGACY_KEY })];
      },
    ],
    [
      "a vault with no key that can prove it",
      async () => {
        h.key = null;
      },
    ],
  ] as const) {
    it(`sends to a listed alias with ${label} once the vault holds a key renewed elsewhere`, async () => {
      await prepare();
      h.refresh = async () => {
        h.memory = {
          ...own_vault(),
          identity_key: foreign.privateKey,
        } as EncryptedVault;

        return true;
      };

      expect(await send_outcome(ALIAS)).toBe("accepted");
    });
  }
});

describe("own addresses the vault holds", () => {
  function vault_holding(addresses: string[]): EncryptedVault {
    return {
      ...own_vault(),
      proven_own_addresses: addresses.map(own_address_form),
    } as EncryptedVault;
  }

  function held_forms(): string[] {
    const vault = h.memory as EncryptedVault;

    return vault.confirmed_own_addresses ?? vault.proven_own_addresses ?? [];
  }

  function fresh_device(): void {
    h.store.clear();
    reload_device_state();
  }

  for (const [label, serve] of [
    ["leaves them out of the lists", async () => leave_out_of_lists()],
    [
      "fails to load the lists",
      async () => {
        h.aliases_fail = true;
        h.domains_fail = true;
      },
    ],
    [
      "returns rows hashed under another key",
      async () => {
        h.aliases = [await alias_entry(ALIAS, { key: LEGACY_KEY })];
        h.domains = [
          {
            ...(await owned_domain("mydomain.example", [])),
            addresses: [
              await domain_address("me", "mydomain.example", LEGACY_KEY),
            ],
          },
        ];
      },
    ],
    [
      "marks the domain as shared",
      async () => {
        h.domains = [
          await owned_domain("mydomain.example", [], {
            is_shared: true,
            shared_from: "other@mydomain.example",
          }),
        ];
      },
    ],
    [
      "renames the domain",
      async () => {
        h.domains = [await owned_domain("renamed.example", ["me"])];
      },
    ],
  ] as const) {
    it(`refuses a key the vault does not hold on a new device when the server ${label}`, async () => {
      h.memory = vault_holding([ALIAS, CUSTOM]);
      await serve();
      fresh_device();

      expect(await served_key_outcome(ALIAS)).toEqual(OWN_REFUSED);
      expect(await served_key_outcome(CUSTOM)).toEqual(OWN_REFUSED);
      expect(await served_key_outcome(CONTACT)).toEqual(OTHER);
    });
  }

  it("keeps the addresses the vault held before as confirmed", async () => {
    h.memory = vault_holding([ALIAS, CUSTOM]);
    await record_proven_own_addresses();

    await vi.waitFor(() =>
      expect([...held_forms()].sort()).toEqual(
        [CUSTOM, ALIAS].map(own_address_form).sort(),
      ),
    );

    leave_out_of_lists();
    fresh_device();

    expect(await served_key_outcome(ALIAS)).toEqual(OWN_REFUSED);
  });

  it("adds a sealed listed alias the vault never held", async () => {
    h.memory = holding([]);
    await send_outcome(CONTACT);
    await record_proven_own_addresses();

    expect(held_forms()).toEqual([own_address_form(ALIAS)]);

    leave_out_of_lists();
    fresh_device();

    expect(await served_key_outcome(ALIAS)).toEqual(OWN_REFUSED);
    expect(await served_key_outcome(CUSTOM)).toEqual(OTHER);
  });

  it("does not add a random listed alias the vault never held", async () => {
    h.memory = holding([]);
    h.aliases = [await alias_entry(ALIAS, { is_random: true })];
    await send_outcome(CONTACT);
    await record_proven_own_addresses();

    expect(held_forms()).toEqual([]);

    leave_out_of_lists();
    fresh_device();

    expect(await served_key_outcome(ALIAS)).toEqual(OTHER);
  });

  it("ignores addresses an older client adds after the vault holds its confirmed list", async () => {
    h.memory = {
      ...holding([CUSTOM]),
      proven_own_addresses: [ALIAS, CUSTOM].map(own_address_form),
    } as EncryptedVault;
    leave_out_of_lists();
    fresh_device();

    expect(await served_key_outcome(ALIAS)).toEqual(OTHER);
    expect(await served_key_outcome(CUSTOM)).toEqual(OWN_REFUSED);
  });

  it("adds a ghost alias to the vault when you create it", async () => {
    leave_out_of_lists();

    await create_ghost_alias("Quiet.Fox7", 7);

    expect(held_forms()).toContain(own_address_form("quiet.fox7@realiased.me"));
  });

  it("removes a deleted alias and domain from the vault", async () => {
    h.memory = vault_holding([ALIAS, CUSTOM]);
    const [alias] = h.aliases;
    const [domain] = h.domains;

    leave_out_of_lists();

    await delete_alias_row(alias);
    await delete_domain_row(domain);
    fresh_device();

    expect(held_forms()).toEqual([]);
    expect(await served_key_outcome(ALIAS)).toEqual(OTHER);
  });

  describe("when the user deletes a row the server forged", () => {
    const forged_alias = async (key = VAULT_KEY): Promise<ListedAlias> => ({
      ...(await alias_entry(ALIAS, { key })),
      id: "forged-alias",
    });

    async function expect_both_kept(): Promise<void> {
      leave_out_of_lists();
      fresh_device();

      expect([...held_forms()].sort()).toEqual(
        [ALIAS, CUSTOM].map(own_address_form).sort(),
      );
      expect(await served_key_outcome(ALIAS)).toEqual(OWN_REFUSED);
      expect(await served_key_outcome(CUSTOM)).toEqual(OWN_REFUSED);
    }

    beforeEach(() => {
      h.memory = vault_holding([ALIAS, CUSTOM]);
    });

    it("keeps an alias when a duplicate row of it is deleted", async () => {
      const [real] = h.aliases;
      const forged = await forged_alias();

      h.aliases = [real, forged];
      await record_proven_own_addresses();
      await delete_alias_row(forged, [real, forged]);

      await expect_both_kept();
    });

    it("keeps an alias when the list shows only a copy of its row", async () => {
      const forged = await forged_alias();

      await record_proven_own_addresses();
      h.aliases = [forged];
      await delete_alias_row(forged);

      await expect_both_kept();
    });

    it("keeps an alias when the deleted row does not prove it", async () => {
      const forged = await forged_alias(LEGACY_KEY);

      h.aliases = [forged];
      await delete_alias_row(forged);

      await expect_both_kept();
    });

    it("keeps a domain's addresses when a duplicate domain row is deleted", async () => {
      const [real] = h.domains;
      const forged = { ...real, id: "forged-domain", addresses: [] };

      h.domains = [real, forged];
      await record_proven_own_addresses();
      await delete_domain_row(forged, [real, forged]);

      await expect_both_kept();
    });

    it("keeps a domain's addresses when the list shows only a copy of its row", async () => {
      const [real] = h.domains;
      const forged = { ...real, id: "forged-domain" };

      await record_proven_own_addresses();
      h.domains = [forged];
      await delete_domain_row(forged);

      await expect_both_kept();
    });
  });

  describe("after the user deletes an address in this session", () => {
    const SECOND = "other@mydomain.example";
    const GHOST = "quiet.fox42@realiased.me";

    beforeEach(() => {
      h.memory = vault_holding([ALIAS, CUSTOM]);
    });

    it("keeps a deleted alias out of the vault when the vault is written again", async () => {
      const [real] = h.aliases;

      await record_proven_own_addresses();
      h.aliases = [];
      await delete_alias_row(real, [real]);
      await record_proven_own_addresses();

      expect(held_forms()).not.toContain(own_address_form(ALIAS));
      expect(await served_key_outcome(ALIAS)).toEqual(OTHER);
      expect(await served_key_outcome(CUSTOM)).toEqual(OWN_REFUSED);
    });

    it("keeps a deleted domain's addresses out of the vault when the vault is written again", async () => {
      const [real] = h.domains;

      await record_proven_own_addresses();
      h.domains = [];
      await delete_domain_row(real);
      await record_proven_own_addresses();

      expect(held_forms()).not.toContain(own_address_form(CUSTOM));
      expect(await served_key_outcome(CUSTOM)).toEqual(OTHER);
      expect(await served_key_outcome(ALIAS)).toEqual(OWN_REFUSED);
    });

    it("does not let a list loaded before the delete add the alias back", async () => {
      const [real] = h.aliases;
      const gate = { open: null as (() => void) | null };

      await record_proven_own_addresses();
      vi.useFakeTimers({ toFake: ["Date"], now: Date.now() + 20_000 });
      h.on_list = () => {
        h.on_list = () => {};

        return new Promise<void>((resolve) => {
          gate.open = resolve;
        });
      };

      const stale_load = send_outcome(CONTACT);

      await vi.waitFor(() => expect(gate.open).not.toBeNull());
      await delete_alias_row(real, [real]);
      h.aliases = [];
      gate.open?.();
      await stale_load;
      await record_proven_own_addresses();

      expect(held_forms()).not.toContain(own_address_form(ALIAS));
      expect(await served_key_outcome(ALIAS)).toEqual(OTHER);
    });

    it("releases a single custom domain address you delete", async () => {
      h.memory = vault_holding([ALIAS, CUSTOM, SECOND]);
      h.domains = [await owned_domain("mydomain.example", ["me", "other"])];
      const [domain] = h.domains;

      await record_proven_own_addresses();
      await delete_domain_address_row(domain, "me");
      h.domains = [await owned_domain("mydomain.example", ["other"])];
      fresh_device();

      expect(held_forms()).not.toContain(own_address_form(CUSTOM));
      expect(held_forms()).toContain(own_address_form(SECOND));
      expect(await served_key_outcome(CUSTOM)).toEqual(OTHER);
      expect(await served_key_outcome(SECOND)).toEqual(OWN_REFUSED);
    });

    it("keeps a custom domain address when a duplicate row of it is deleted", async () => {
      const [real] = h.domains;
      const forged = {
        ...real,
        addresses: [
          ...real.addresses,
          { ...real.addresses[0], id: "forged-address" },
        ],
      };

      h.domains = [forged];
      await record_proven_own_addresses();
      await delete_domain_address_row(forged, "me", [forged]);
      leave_out_of_lists();
      fresh_device();

      expect(held_forms()).toContain(own_address_form(CUSTOM));
      expect(await served_key_outcome(CUSTOM)).toEqual(OWN_REFUSED);
    });

    it("keeps a custom domain address when the deleted row does not prove it", async () => {
      const forged = {
        ...h.domains[0],
        addresses: [await domain_address("me", "mydomain.example", LEGACY_KEY)],
      };

      h.domains = [forged];
      await delete_domain_address_row(forged, "me");
      leave_out_of_lists();
      fresh_device();

      expect(held_forms()).toContain(own_address_form(CUSTOM));
    });

    it("releases a ghost alias you expire and does not add it back while it is listed", async () => {
      h.memory = vault_holding([ALIAS, CUSTOM, GHOST]);
      const ghost = { ...(await alias_entry(GHOST)), id: "ghost-1" };
      const ghost_row = { ...alias_row(ghost), id: "ghost-1" };

      h.ghosts = [ghost];
      await record_proven_own_addresses();
      await release_deleted_ghost_alias(begin_address_release(), ghost_row, [
        ghost_row,
      ]);
      h.ghosts = [
        { ...ghost, is_enabled: false, expires_at: new Date(0).toISOString() },
      ];
      await record_proven_own_addresses();
      fresh_device();
      await record_proven_own_addresses();

      expect(held_forms()).not.toContain(own_address_form(GHOST));

      h.ghosts = [];
      fresh_device();

      expect(await served_key_outcome(GHOST)).toEqual(OTHER);
      expect(await served_key_outcome(ALIAS)).toEqual(OWN_REFUSED);
    });

    it("keeps an alias whose local part came from the server's plaintext fallback", async () => {
      const [real] = h.aliases;
      const row = { ...alias_row(real), local_part_from_server: true };

      await record_proven_own_addresses();
      await release_deleted_alias(begin_address_release(), row, [row]);
      leave_out_of_lists();
      fresh_device();

      expect(held_forms()).toContain(own_address_form(ALIAS));
      expect(await served_key_outcome(ALIAS)).toEqual(OWN_REFUSED);
    });

    it("keeps a ghost alias when the expired row does not prove it", async () => {
      h.memory = vault_holding([ALIAS, CUSTOM, GHOST]);
      const forged = {
        ...(await alias_entry(GHOST, { key: LEGACY_KEY })),
        id: "ghost-forged",
      };

      h.ghosts = [forged];
      await release_deleted_ghost_alias(
        begin_address_release(),
        alias_row(forged),
        [alias_row(forged)],
      );
      h.ghosts = [];
      fresh_device();

      expect(held_forms()).toContain(own_address_form(GHOST));
      expect(await served_key_outcome(GHOST)).toEqual(OWN_REFUSED);
    });

    it("releases the addresses of a domain whose addresses were never loaded", async () => {
      h.memory = vault_holding([ALIAS, CUSTOM, SECOND]);
      const [domain] = h.domains;

      leave_out_of_lists();
      await release_deleted_domain(
        begin_address_release(),
        domain,
        [],
        [domain],
      );
      fresh_device();

      expect(held_forms()).toEqual([own_address_form(ALIAS)]);
      expect(await served_key_outcome(CUSTOM)).toEqual(OTHER);
      expect(await served_key_outcome(SECOND)).toEqual(OTHER);
    });

    it("keeps your addresses when a domain row named after a built-in domain is deleted", async () => {
      leave_out_of_lists();
      await release_deleted_domain(
        begin_address_release(),
        { id: "forged-built-in", domain_name: "astermail.org" },
        [],
        [],
      );
      fresh_device();

      expect([...held_forms()].sort()).toEqual(
        [ALIAS, CUSTOM].map(own_address_form).sort(),
      );
    });

    it("keeps a domain's unlisted addresses when another listed domain has the same name", async () => {
      const [real] = h.domains;
      const forged = { ...real, id: "forged-domain", addresses: [] };

      leave_out_of_lists();
      await release_deleted_domain(
        begin_address_release(),
        forged,
        [],
        [real, forged],
      );
      fresh_device();

      expect(held_forms()).toContain(own_address_form(CUSTOM));
    });

    it("keeps an alias when a ghost-list copy of it is expired while the alias list fails to load", async () => {
      const copy = { ...(await alias_entry(ALIAS)), id: "ghost-copy" };

      h.ghosts = [copy];
      h.aliases_fail = true;
      await release_deleted_ghost_alias(
        begin_address_release(),
        alias_row(copy),
        [alias_row(copy)],
      );
      h.aliases_fail = false;
      h.ghosts = [];
      leave_out_of_lists();
      fresh_device();

      expect(held_forms()).toContain(own_address_form(ALIAS));
      expect(await served_key_outcome(ALIAS)).toEqual(OWN_REFUSED);
    });

    it("keeps an alias when a ghost-list copy of it is expired while the alias list leaves it out", async () => {
      const copy = { ...(await alias_entry(ALIAS)), id: "ghost-copy" };

      h.ghosts = [copy];
      h.aliases = [];
      await release_deleted_ghost_alias(
        begin_address_release(),
        alias_row(copy),
        [alias_row(copy)],
      );
      h.ghosts = [];
      fresh_device();

      expect(held_forms()).toContain(own_address_form(ALIAS));
      expect(await served_key_outcome(ALIAS)).toEqual(OWN_REFUSED);
    });

    it("keeps a ghost alias when an alias-list copy of it is deleted while the ghost list leaves it out", async () => {
      h.memory = vault_holding([ALIAS, CUSTOM, GHOST]);
      const copy = { ...(await alias_entry(GHOST)), id: "alias-copy" };

      h.aliases = [copy];
      h.ghosts = [];
      await delete_alias_row(copy, [copy]);
      leave_out_of_lists();
      fresh_device();

      expect(held_forms()).toContain(own_address_form(GHOST));
      expect(await served_key_outcome(GHOST)).toEqual(OWN_REFUSED);
    });

    it("keeps a custom domain address when the domain list fails to load as you delete it", async () => {
      const [domain] = h.domains;

      h.domains_fail = true;
      await delete_domain_address_row(domain, "me");
      h.domains_fail = false;
      leave_out_of_lists();
      fresh_device();

      expect(held_forms()).toContain(own_address_form(CUSTOM));
      expect(await served_key_outcome(CUSTOM)).toEqual(OWN_REFUSED);
    });

    it("keeps a domain's addresses when the alias list fails to load as you delete the domain", async () => {
      const [domain] = h.domains;

      h.aliases_fail = true;
      await release_deleted_domain(
        begin_address_release(),
        domain,
        [],
        [domain],
      );
      h.aliases_fail = false;
      leave_out_of_lists();
      fresh_device();

      expect(held_forms()).toContain(own_address_form(CUSTOM));
    });

    it("keeps a regular alias shaped like a generated name when a ghost-list copy of it is expired", async () => {
      const shaped = "airy.anchorabcdefgh@astermail.org";
      const copy = { ...(await alias_entry(shaped)), id: "ghost-copy" };

      h.memory = vault_holding([ALIAS, CUSTOM, shaped]);
      h.ghosts = [copy];
      await release_deleted_ghost_alias(
        begin_address_release(),
        alias_row(copy),
        [alias_row(copy)],
      );
      h.ghosts = [];
      leave_out_of_lists();
      fresh_device();

      expect(held_forms()).toContain(own_address_form(shaped));
      expect(await served_key_outcome(shaped)).toEqual(OWN_REFUSED);
    });

    it("checks a fresh list before it releases an alias", async () => {
      const [real] = h.aliases;
      const first = { ...real, id: "alias-1" };
      const second = { ...real, id: "alias-2" };

      h.aliases = [first];
      await record_proven_own_addresses();
      vi.useFakeTimers({ toFake: ["Date"], now: Date.now() + 60_000 });
      h.aliases = [first, second];
      await delete_alias_row(first, [first]);
      h.aliases = [second];
      fresh_device();

      expect(held_forms()).toContain(own_address_form(ALIAS));
      expect(await served_key_outcome(ALIAS)).toEqual(OWN_REFUSED);
    });

    it("keeps a deleted alias released while the server keeps listing it", async () => {
      const [real] = h.aliases;

      await record_proven_own_addresses();
      await delete_alias_row(real, [real]);
      vi.useFakeTimers({ toFake: ["Date"], now: Date.now() + 20 * 60_000 });
      await record_proven_own_addresses();

      expect(held_forms()).not.toContain(own_address_form(ALIAS));
      expect(await served_key_outcome(ALIAS)).toEqual(OTHER);
      expect(await served_key_outcome(CUSTOM)).toEqual(OWN_REFUSED);
    });

    it("holds a deleted alias again once you create it again on this device", async () => {
      const [real] = h.aliases;

      await record_proven_own_addresses();
      await delete_alias_row(real, [real]);
      await create_alias("side.name", "astermail.org");
      h.memory = vault_holding([CUSTOM]);
      vi.useFakeTimers({ toFake: ["Date"], now: Date.now() + 20 * 60_000 });
      await record_proven_own_addresses();

      expect(held_forms()).toContain(own_address_form(ALIAS));
      expect(await served_key_outcome(ALIAS)).toEqual(OWN_REFUSED);
    });

    it("does not hold a ghost alias the server lists as expired while this clock runs behind", async () => {
      h.ghosts = [
        {
          ...(await alias_entry(GHOST)),
          id: "ghost-1",
          is_enabled: false,
          expires_at: new Date(Date.now() + 86_400_000).toISOString(),
        },
      ];
      await record_proven_own_addresses();

      expect(held_forms()).not.toContain(own_address_form(GHOST));
    });

    it("keeps a ghost alias in the vault when the server marks it expired without you", async () => {
      h.memory = vault_holding([ALIAS, CUSTOM, GHOST]);
      h.ghosts = [
        {
          ...(await alias_entry(GHOST)),
          id: "ghost-1",
          is_enabled: false,
          expires_at: new Date(0).toISOString(),
        },
      ];
      await record_proven_own_addresses();
      fresh_device();
      await record_proven_own_addresses();

      expect(held_forms()).toContain(own_address_form(GHOST));
      expect(await served_key_outcome(GHOST)).toEqual(OWN_REFUSED);
    });

    it("does not hold an alias whose local part came from the server's plaintext fallback", async () => {
      const variant = "s.ide@mydomain.example";

      h.aliases = [
        {
          ...(await alias_entry(variant, {
            hashed_as: "side@mydomain.example",
          })),
          from_server: true,
        },
      ];
      await record_proven_own_addresses();

      expect(held_forms()).not.toContain(own_address_form(variant));
      expect(await served_key_outcome(variant)).toEqual(OTHER);
    });
  });

  it("ignores entries that are not address forms", async () => {
    h.memory = {
      ...own_vault(),
      proven_own_addresses: ["Bob@AsterMail.org", "not an address"],
    } as EncryptedVault;
    fresh_device();

    expect(await served_key_outcome("bob@astermail.org")).toEqual(OTHER);
  });
});

describe("spellings of one address", () => {
  const spelled = (address: string, dot: string) => {
    const at = address.lastIndexOf("@");

    return `${address.slice(0, at + 1)}${address.slice(at + 1).replace(/\./g, dot)}`;
  };

  for (const [name, address] of [
    ["angle brackets", `<${CUSTOM}>`],
    ["a display name", `Me <${CUSTOM}>`],
    ["an ideographic full stop", spelled(CUSTOM, "\u3002")],
    ["a fullwidth full stop", spelled(CUSTOM, "\uff0e")],
  ] as const) {
    it(`reads an own address written with ${name} as own`, async () => {
      expect(await own_address_standing(address)).toBe("own");
      expect(
        await settle_sender_verification(
          address,
          [foreign.publicKey],
          "verified",
          async () => false,
        ),
      ).toBe("no_keys");
    });
  }

  it("reads the account address written with a display name as own", async () => {
    expect(await own_address_standing("Me <me@astermail.org>")).toBe("own");
  });

  it("does not call an address it cannot read someone else's", async () => {
    expect(await own_address_standing("me@mydomain example")).toBe("unknown");
    expect(await own_address_standing("me\uff20mydomain.example")).toBe(
      "unknown",
    );
  });

  it("still reads contacts and values that are not addresses as other", async () => {
    for (const address of [
      CONTACT,
      `<${CONTACT}>`,
      `Contact <${CONTACT}>`,
      "someone+tag@elsewhere.example",
      "someone@mail_host.elsewhere.example",
      "",
      "someone",
    ]) {
      expect(await own_address_standing(address), address).toBe("other");
    }
  });

  it("still verifies mail from a contact written with a display name", async () => {
    expect(
      await settle_sender_verification(
        `Contact <${CONTACT}>`,
        [foreign.publicKey],
        "verified",
        async () => false,
      ),
    ).toBe("verified");
  });

  for (const [name, address] of [
    ["a display name", "Bob <bob@mydomain.example>"],
    ["an ideographic full stop", spelled("bob@mydomain.example", "\u3002")],
  ] as const) {
    it(`still verifies a contact on an own domain written with ${name} while its addresses cannot be listed`, async () => {
      h.failing_domains = ["domain-mydomain.example"];

      expect(await own_address_standing(address)).toBe("other");
      expect(
        await settle_sender_verification(
          address,
          [foreign.publicKey],
          "verified",
          async () => false,
        ),
      ).toBe("verified");
    });
  }

  it("still reads an own address written with a display name as own while its domain cannot be listed", async () => {
    h.failing_domains = ["domain-mydomain.example"];

    expect(await own_address_standing(`Me <${CUSTOM}>`)).toBe("own");
    expect(await own_address_standing("bob@mydomain.example")).toBe("unknown");
  });

  it("keeps a stored form unchanged when it is read again", () => {
    for (const address of [ALIAS, CUSTOM, "me+tag@m\u00fcnchen.example"]) {
      const form = own_address_form(address);

      expect(form).not.toBe("");
      expect(own_address_form(form)).toBe(form);
    }
  });
});

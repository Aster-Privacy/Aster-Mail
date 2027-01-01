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
import type { EncryptedVault } from "@/services/crypto/key_manager_core";
import type { SharedMailboxInfo } from "@/services/api/shared_mailboxes";
import type { FamilyGroupResponse } from "@/services/api/family";

import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { act, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";
import * as openpgp from "openpgp";

import {
  check_and_pin_identity,
  check_owner_key_pin,
} from "@/services/crypto/ratchet_identity_pin";
import { VAULT_KDF_ITERATIONS_LEVEL2 } from "@/services/crypto/vault_level2";
import {
  set_key_trust_prompt_handler,
  type KeyFingerprintChange,
} from "@/services/key_trust_consent";

const h = vi.hoisted(() => ({
  own_secret: "",
  own_public: "",
  owner_keys: {} as Record<string, string>,
  shown_names: {} as Record<string, string>,
  looked_up: [] as string[],
  store: new Map<string, unknown>(),
}));

const MAILBOX_SECRET = "mailbox-login-secret";
const OWNER_ID = "owner-1";
const ALICE = "alice@astermail.org";
const BOB = "bob@astermail.org";

const listed: { mailboxes: SharedMailboxInfo[] } = { mailboxes: [] };

function mailbox_vault(): EncryptedVault {
  return {
    identity_key: "mailbox-identity-key",
    signed_prekey: "mailbox-signed-prekey",
    signed_prekey_private: "mailbox-signed-prekey-private",
    recovery_codes: [],
  };
}

vi.mock("@aster/ui", async () => {
  const react = await import("react");
  const pass = ({ children }: { children?: ReactNode }) =>
    react.createElement("div", null, children);

  return {
    Island: pass,
    IslandDivider: () => null,
    IslandEmpty: ({ title }: { title?: ReactNode }) =>
      react.createElement("div", null, title),
    IslandRow: ({
      label,
      trailing,
      on_press,
    }: {
      label?: ReactNode;
      trailing?: ReactNode;
      on_press?: () => void;
    }) =>
      react.createElement(
        "div",
        { "data-row": "true" },
        react.createElement(
          "button",
          { type: "button", onClick: on_press },
          label,
        ),
        trailing,
      ),
    PillButton: ({
      children,
      onClick,
      disabled,
    }: {
      children?: ReactNode;
      onClick?: () => void;
      disabled?: boolean;
    }) =>
      react.createElement(
        "button",
        { type: "button", onClick, disabled },
        children,
      ),
  };
});

vi.mock("./family_section/family_ui", async () => {
  const react = await import("react");

  return {
    FamilyCreateBar: ({ children }: { children?: ReactNode }) =>
      react.createElement("div", null, children),
    FamilySkeletonRows: () => null,
    family_row_icon: () => null,
  };
});

vi.mock("@/components/ui/input", () => ({ Input: () => null }));
vi.mock("@/components/ui/spinner", () => ({ ButtonSpinner: () => null }));
vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));
vi.mock("@/components/modals/confirmation_modal", async () => {
  const react = await import("react");

  return {
    ConfirmationModal: ({
      is_open,
      extra_content,
      on_confirm,
      on_cancel,
    }: {
      is_open: boolean;
      extra_content?: ReactNode;
      on_confirm: () => void;
      on_cancel: () => void;
    }) =>
      is_open
        ? react.createElement(
            "div",
            { "data-dialog": "true" },
            extra_content,
            react.createElement(
              "button",
              { type: "button", onClick: on_confirm },
              "dialog.confirm",
            ),
            react.createElement(
              "button",
              { type: "button", onClick: on_cancel },
              "dialog.cancel",
            ),
          )
        : null,
  };
});
vi.mock("@/components/ui/select", () => ({
  Select: () => null,
  SelectContent: () => null,
  SelectItem: () => null,
  SelectTrigger: () => null,
  SelectValue: () => null,
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ switch_to_account: vi.fn() }),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("@/services/api/family", () => ({
  check_address_availability: vi.fn(async () => ({ data: null })),
}));

vi.mock("@/services/api/shared_mailboxes", () => ({
  list_shared_mailboxes: vi.fn(async () => ({
    data: {
      mailboxes: listed.mailboxes,
      max_shared_mailboxes: 5,
      viewer_is_owner: true,
    },
  })),
  create_shared_mailbox: vi.fn(),
  add_shared_mailbox_grant: vi.fn(async () => ({ data: {} })),
  revoke_shared_mailbox_grant: vi.fn(async () => ({ data: {} })),
  rotate_shared_mailbox: vi.fn(async () => ({ data: {} })),
  delete_shared_mailbox: vi.fn(),
}));

vi.mock("@/services/crypto/shared_mailbox", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/shared_mailbox")
  >()),
  generate_rotated_credential: vi.fn(async () => ({
    login_secret: "rotated-secret",
    password_hash: "hash",
    password_hash_v2: "hash-v2",
    password_salt: "salt",
    vault_write: {
      write: async (
        send: (sealed: object, field: object) => Promise<unknown>,
      ) => ({
        response: await send(
          { encrypted_vault: "vault", vault_nonce: "nonce" },
          {},
        ),
      }),
    },
  })),
  get_grant_signing_keys: () => [
    { armored_secret_key: h.own_secret, passphrase: "own passphrase" },
  ],
  get_own_grant_public_key: async () => h.own_public,
}));

vi.mock("@/services/api/keys", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/keys")>()),
  get_recipient_public_key: async (username: string, email: string) => {
    h.looked_up.push(email);

    return {
      data: { public_key: h.owner_keys[username.replace(/\./g, "")] },
    };
  },
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  get_vault_account_epoch: () => 0,
  get_vault_from_memory: () => ({
    identity_key: h.own_secret,
    data_kek: btoa(String.fromCharCode(...new Uint8Array(32).fill(7))),
  }),
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  has_vault_in_memory: () => true,
}));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: vi.fn(async (key: string) =>
    h.store.has(key) ? JSON.parse(JSON.stringify(h.store.get(key))) : undefined,
  ),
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

vi.mock("@/services/shared_mailbox_session", () => ({
  sync_shared_mailbox_grants: vi.fn(async () => undefined),
  clear_shared_mailbox_session: vi.fn(async () => undefined),
  cache_shared_mailbox_secret: vi.fn(async () => undefined),
  ensure_shared_grant_access: vi.fn(async () => "ready"),
}));

vi.mock("@/contexts/auth/session_passphrase", () => ({
  get_session_passphrase: async () => MAILBOX_SECRET,
}));

const { SharedMailboxesTab } = await import("./shared_mailboxes_tab");
const { register_key_publish_prompt } =
  await import("@/services/crypto/key_publish_step_up");
const {
  add_shared_mailbox_grant,
  revoke_shared_mailbox_grant,
  rotate_shared_mailbox,
} = await import("@/services/api/shared_mailboxes");
const { show_toast } = await import("@/components/toast/simple_toast");
const { encrypt_vault } =
  await import("@/services/crypto/key_manager_pgp_vault");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function member(
  user_id: string,
  username: string,
): FamilyGroupResponse["members"][number] {
  return {
    user_id,
    username: h.shown_names[username] ?? username,
    email_domain: "astermail.org",
    role: user_id === OWNER_ID ? "owner" : "member",
    allocated_storage_bytes: 0,
    storage_used_bytes: 0,
    status: "active",
    joined_at: "2026-11-01T00:00:00Z",
  };
}

function group(): FamilyGroupResponse {
  return {
    id: "group-1",
    plan_code: "family",
    plan_name: "Family",
    storage_pool_bytes: 100 * 1024 ** 3,
    storage_used_bytes: 0,
    status: "active",
    grace_period_end: null,
    members: [
      member(OWNER_ID, "owner"),
      member("a", "alice"),
      member("b", "bob"),
    ],
    pending_invites: [],
    max_members: 6,
    viewer_role: "owner",
  };
}

async function listed_mailbox(granted: string[]): Promise<SharedMailboxInfo> {
  const sealed = await encrypt_vault(
    mailbox_vault(),
    MAILBOX_SECRET,
    VAULT_KDF_ITERATIONS_LEVEL2,
  );

  return {
    id: "mailbox-1",
    mailbox_user_id: "mailbox-user-1",
    username: "team",
    email_domain: "astermail.org",
    encrypted_display_name: null,
    display_name_nonce: null,
    status: "active",
    credential_epoch: 1,
    rotation_required: true,
    key_published: true,
    allocated_storage_bytes: 1024,
    storage_used_bytes: 0,
    created_at: "2026-11-01T00:00:00Z",
    my_grant: {
      wrapped_grant: "wrapped",
      credential_epoch: 1,
      encrypted_vault: sealed.encrypted_vault,
      vault_nonce: sealed.vault_nonce,
      vault_updated_at: "2026-11-01T00:00:00Z",
      granted_by: OWNER_ID,
      granted_by_username: "owner",
      granted_by_email_domain: "astermail.org",
    },
    grants: granted.map((username) => ({
      member_user_id: username === "owner" ? OWNER_ID : username[0]!,
      username,
      email_domain: "astermail.org",
      credential_epoch: 1,
      created_at: "2026-11-01T00:00:00Z",
    })),
  };
}

function button_with(text: string): HTMLButtonElement {
  const button = Array.from(
    container!.querySelectorAll<HTMLButtonElement>("button"),
  ).find((candidate) => candidate.textContent?.includes(text));

  if (!button) throw new Error(`no button for ${text}`);

  return button;
}

async function new_key(email: string) {
  const key = await openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email }],
    passphrase: "own passphrase",
    format: "armored",
  });

  return { public_key: key.publicKey, secret_key: key.privateKey };
}

async function open_mailbox() {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(<SharedMailboxesTab group={group()} my_user_id={OWNER_ID} />);
  });
  await vi.waitFor(() => button_with("team@astermail.org"));
  await act(async () => {
    button_with("team@astermail.org").click();
  });
  await vi.waitFor(() => button_with("shared_mailboxes.rotate"));
}

async function press_access(email: string) {
  const row = Array.from(
    container!.querySelectorAll<HTMLElement>("[data-row]"),
  ).find((candidate) => candidate.textContent?.startsWith(email));
  const button = row!.querySelectorAll("button")[1]!;

  await act(async () => button.click());
}

async function press_rotate() {
  await act(async () => button_with("shared_mailboxes.rotate").click());
}

async function answer_dialog(answer: "confirm" | "cancel") {
  const button = await vi.waitFor(() => button_with(`dialog.${answer}`));

  await act(async () => button.click());
}

function dialog_people() {
  return Array.from(container!.querySelectorAll("[data-dialog] li")).map(
    (item) => item.textContent,
  );
}

function drop_grant_on_revoke() {
  vi.mocked(revoke_shared_mailbox_grant).mockImplementationOnce(
    async (_mailbox_id, member_user_id) => {
      listed.mailboxes = listed.mailboxes.map((mailbox) => ({
        ...mailbox,
        grants: mailbox.grants.filter(
          (grant) => grant.member_user_id !== member_user_id,
        ),
      }));

      return { data: { success: true, rotation_required: true } };
    },
  );
}

function renewed_for() {
  const { grants } = vi.mocked(rotate_shared_mailbox).mock.calls[0]![1];

  return grants.map((grant) => grant.member_user_id);
}

async function settled() {
  await vi.waitFor(() => expect(show_toast).toHaveBeenCalled(), {
    timeout: 20000,
  });
}

async function opens_with(wrapped: string, public_key: string) {
  const message = await openpgp.readMessage({ armoredMessage: atob(wrapped) });
  const key = await openpgp.readKey({ armoredKey: public_key });
  const subkey = await key.getEncryptionKey();

  return message
    .getEncryptionKeyIDs()
    .some((id) => id.toHex() === subkey.getKeyID().toHex());
}

async function fingerprint_of(public_key: string) {
  return (await openpgp.readKey({ armoredKey: public_key })).getFingerprint();
}

function watch_prompt(answer: boolean | (() => boolean)) {
  const prompt = vi.fn(async (_changes: KeyFingerprintChange[]) =>
    typeof answer === "function" ? answer() : answer,
  );

  set_key_trust_prompt_handler(prompt);

  return prompt;
}

async function know(email: string) {
  const status = await check_and_pin_identity(
    email,
    btoa(String.fromCharCode(...new Uint8Array(32).fill(9))),
  );

  expect(status).toBe("first");
}

let own: Awaited<ReturnType<typeof new_key>>;
let alice: Awaited<ReturnType<typeof new_key>>;
let bob: Awaited<ReturnType<typeof new_key>>;
let other: Awaited<ReturnType<typeof new_key>>;

beforeAll(async () => {
  own = await new_key("owner@astermail.org");
  alice = await new_key(ALICE);
  bob = await new_key(BOB);
  other = await new_key(ALICE);
});

beforeEach(() => {
  vi.clearAllMocks();
  h.store.clear();
  h.own_secret = own.secret_key;
  h.own_public = own.public_key;
  h.owner_keys = { alice: alice.public_key, bob: bob.public_key };
  h.shown_names = {};
  h.looked_up = [];
});

afterEach(async () => {
  set_key_trust_prompt_handler(null);
  await act(async () => root?.unmount());
  container?.remove();
  root = null;
  container = null;
});

describe("giving a member access", () => {
  beforeEach(async () => {
    listed.mailboxes = [await listed_mailbox(["owner"])];
  });

  it("shows the key of a known member first and sends nothing on cancel", async () => {
    await know(ALICE);
    await check_owner_key_pin(ALICE, alice.public_key);
    const prompt = watch_prompt(() => {
      expect(add_shared_mailbox_grant).not.toHaveBeenCalled();

      return false;
    });

    await open_mailbox();
    await press_access(ALICE);
    await vi.waitFor(() => expect(prompt).toHaveBeenCalledTimes(1), {
      timeout: 20000,
    });
    await act(async () => new Promise((resolve) => setTimeout(resolve, 50)));

    expect(prompt.mock.calls[0]![0]).toHaveLength(1);
    expect(prompt.mock.calls[0]![0][0]).toMatchObject({
      email: ALICE,
      unconfirmed: true,
      prior_fingerprint: "",
      new_fingerprint: await fingerprint_of(alice.public_key),
    });
    expect(add_shared_mailbox_grant).not.toHaveBeenCalled();
    expect(show_toast).not.toHaveBeenCalledWith(
      "shared_mailboxes.grant_added",
      "success",
    );
  });

  it("seals to the accepted key and asks only once", async () => {
    await know(ALICE);
    const prompt = watch_prompt(true);

    await open_mailbox();
    await press_access(ALICE);
    await settled();

    expect(add_shared_mailbox_grant).toHaveBeenCalledTimes(1);
    const wrapped = vi.mocked(add_shared_mailbox_grant).mock.calls[0]![2];

    expect(await opens_with(wrapped, alice.public_key)).toBe(true);

    vi.mocked(show_toast).mockClear();
    await press_access(ALICE);
    await settled();
    expect(add_shared_mailbox_grant).toHaveBeenCalledTimes(2);
    expect(prompt).toHaveBeenCalledTimes(1);
  });

  it("asks again when another key is served after the answer", async () => {
    await know(ALICE);
    let asked = 0;
    const prompt = watch_prompt(() => {
      asked += 1;
      if (asked === 1) h.owner_keys.alice = other.public_key;

      return asked === 1;
    });

    await open_mailbox();
    await press_access(ALICE);
    await vi.waitFor(() => expect(prompt).toHaveBeenCalledTimes(2), {
      timeout: 20000,
    });
    expect(prompt.mock.calls[1]![0][0]!.new_fingerprint).toBe(
      await fingerprint_of(other.public_key),
    );
    expect(add_shared_mailbox_grant).not.toHaveBeenCalled();
  });

  it("shows a first contact's key and sends nothing on cancel", async () => {
    const prompt = watch_prompt(false);

    await open_mailbox();
    await press_access(ALICE);
    await vi.waitFor(() => expect(prompt).toHaveBeenCalledTimes(1), {
      timeout: 20000,
    });
    await act(async () => new Promise((resolve) => setTimeout(resolve, 50)));

    expect(prompt.mock.calls[0]![0].map((change) => change.email)).toEqual([
      ALICE,
    ]);
    expect(add_shared_mailbox_grant).not.toHaveBeenCalled();
  });

  it("gives a first contact access after the key is accepted", async () => {
    const prompt = watch_prompt(true);

    await open_mailbox();
    await press_access(ALICE);
    await vi.waitFor(
      () => expect(add_shared_mailbox_grant).toHaveBeenCalledTimes(1),
      { timeout: 20000 },
    );
    expect(prompt).toHaveBeenCalledTimes(1);
  });

  it("does not ask for a member whose owner key was saved first", async () => {
    await check_owner_key_pin(ALICE, alice.public_key);
    await know(ALICE);
    const prompt = watch_prompt(false);

    await open_mailbox();
    await press_access(ALICE);
    await settled();
    expect(prompt).not.toHaveBeenCalled();
    expect(add_shared_mailbox_grant).toHaveBeenCalledTimes(1);
  });
});

describe("rotating a mailbox", () => {
  beforeEach(async () => {
    listed.mailboxes = [await listed_mailbox(["owner", "alice", "bob"])];
    await know("owner@astermail.org");
    await check_owner_key_pin(BOB, bob.public_key);
    await know(BOB);
  });

  it("writes nothing on cancel and names only the unconfirmed member", async () => {
    await know(ALICE);
    await check_owner_key_pin(ALICE, alice.public_key);
    const prompt = watch_prompt(false);

    await open_mailbox();
    await press_rotate();
    await answer_dialog("confirm");
    await vi.waitFor(() => expect(prompt).toHaveBeenCalledTimes(1), {
      timeout: 20000,
    });
    await act(async () => new Promise((resolve) => setTimeout(resolve, 50)));

    expect(prompt.mock.calls[0]![0].map((change) => change.email)).toEqual([
      ALICE,
    ]);
    expect(rotate_shared_mailbox).not.toHaveBeenCalled();
  });

  it("seals to every member after the key is accepted", async () => {
    await know(ALICE);
    const prompt = watch_prompt(() => {
      expect(rotate_shared_mailbox).not.toHaveBeenCalled();

      return true;
    });

    await open_mailbox();
    await press_rotate();
    await answer_dialog("confirm");
    await settled();

    expect(prompt).toHaveBeenCalledTimes(1);
    expect(rotate_shared_mailbox).toHaveBeenCalledTimes(1);
    const { grants } = vi.mocked(rotate_shared_mailbox).mock.calls[0]![1];

    expect(grants.map((grant) => grant.member_user_id)).toEqual([
      OWNER_ID,
      "a",
      "b",
    ]);
    expect(await opens_with(grants[1]!.wrapped_grant, alice.public_key)).toBe(
      true,
    );
    expect(await opens_with(grants[2]!.wrapped_grant, bob.public_key)).toBe(
      true,
    );
  });

  it("asks after a member is removed, before the others get the new login", async () => {
    await know(ALICE);
    const prompt = watch_prompt(false);

    drop_grant_on_revoke();
    await open_mailbox();
    await press_access(BOB);
    await answer_dialog("confirm");
    await settled();

    expect(revoke_shared_mailbox_grant).toHaveBeenCalledTimes(1);
    expect(prompt).toHaveBeenCalledTimes(1);
    expect(rotate_shared_mailbox).not.toHaveBeenCalled();
    expect(show_toast).toHaveBeenCalledWith(
      "shared_mailboxes.revoke_rotation_pending",
      "error",
    );
  });

  it("asks about a first contact before sealing to them", async () => {
    const prompt = watch_prompt(() => {
      expect(rotate_shared_mailbox).not.toHaveBeenCalled();

      return true;
    });

    await open_mailbox();
    await press_rotate();
    await answer_dialog("confirm");
    await settled();

    expect(prompt).toHaveBeenCalledTimes(1);
    expect(prompt.mock.calls[0]![0].map((change) => change.email)).toEqual([
      ALICE,
    ]);
    expect(renewed_for()).toEqual([OWNER_ID, "a", "b"]);
  });

  it("does not ask about keys when every member is confirmed", async () => {
    await check_owner_key_pin(ALICE, alice.public_key);
    const prompt = watch_prompt(false);

    await open_mailbox();
    await press_rotate();
    await answer_dialog("confirm");
    await settled();
    expect(prompt).not.toHaveBeenCalled();
    expect(rotate_shared_mailbox).toHaveBeenCalledTimes(1);
  });

  it("renews for members shown with a dotted name", async () => {
    h.shown_names = { owner: "ow.ner", alice: "al.ice" };
    await check_owner_key_pin(ALICE, alice.public_key);
    const prompt = watch_prompt(false);

    await open_mailbox();
    await press_rotate();
    await vi.waitFor(() => button_with("dialog.confirm"));
    expect(dialog_people()).toEqual(["al.ice@astermail.org", BOB]);
    await answer_dialog("confirm");
    await settled();

    expect(prompt).not.toHaveBeenCalled();
    expect(h.looked_up).toContain("al.ice@astermail.org");
    expect(renewed_for()).toEqual([OWNER_ID, "a", "b"]);
    const { grants } = vi.mocked(rotate_shared_mailbox).mock.calls[0]![1];

    expect(await opens_with(grants[1]!.wrapped_grant, alice.public_key)).toBe(
      true,
    );
  });

  it("lists everyone who gets the new keys and writes nothing on cancel", async () => {
    const prompt = watch_prompt(true);

    await open_mailbox();
    await press_rotate();
    await vi.waitFor(() => button_with("dialog.cancel"));
    expect(dialog_people()).toEqual([ALICE, BOB]);
    await answer_dialog("cancel");

    expect(prompt).not.toHaveBeenCalled();
    expect(rotate_shared_mailbox).not.toHaveBeenCalled();
    expect(show_toast).not.toHaveBeenCalled();
  });

  it("writes nothing when the list differs from the one shown", async () => {
    listed.mailboxes = [await listed_mailbox(["owner", "alice"])];
    const prompt = watch_prompt(true);

    await open_mailbox();
    listed.mailboxes = [await listed_mailbox(["owner", "alice", "bob"])];
    await press_rotate();
    await vi.waitFor(() => button_with("dialog.confirm"));
    expect(dialog_people()).toEqual([ALICE]);
    await answer_dialog("confirm");
    await settled();

    expect(prompt).not.toHaveBeenCalled();
    expect(rotate_shared_mailbox).not.toHaveBeenCalled();
    expect(show_toast).toHaveBeenCalledWith(
      "shared_mailboxes.rotate_conflict",
      "error",
    );
  });

  it("renews for the remaining members after a removal", async () => {
    await check_owner_key_pin(ALICE, alice.public_key);
    drop_grant_on_revoke();

    await open_mailbox();
    await press_access(BOB);
    await vi.waitFor(() => button_with("dialog.confirm"));
    expect(dialog_people()).toEqual([ALICE]);
    await answer_dialog("confirm");
    await settled();

    expect(renewed_for()).toEqual([OWNER_ID, "a"]);
    expect(show_toast).toHaveBeenCalledWith(
      "shared_mailboxes.grant_revoked_open_mailbox",
      "success",
    );
  });

  it("writes nothing when a removed member is still listed", async () => {
    await check_owner_key_pin(ALICE, alice.public_key);

    await open_mailbox();
    await press_access(BOB);
    await answer_dialog("confirm");
    await settled();

    expect(revoke_shared_mailbox_grant).toHaveBeenCalledTimes(1);
    expect(rotate_shared_mailbox).not.toHaveBeenCalled();
    expect(show_toast).toHaveBeenCalledWith(
      "shared_mailboxes.rotate_conflict",
      "error",
    );
  });

  it("says the renewal is still owed when the list is canceled after a removal", async () => {
    drop_grant_on_revoke();

    await open_mailbox();
    await press_access(BOB);
    await answer_dialog("cancel");
    await settled();

    expect(rotate_shared_mailbox).not.toHaveBeenCalled();
    expect(show_toast).toHaveBeenCalledWith(
      "shared_mailboxes.revoke_rotation_pending",
      "error",
    );
  });

  it("renews without a list when only the owner is left", async () => {
    listed.mailboxes = [await listed_mailbox(["owner", "bob"])];
    drop_grant_on_revoke();

    await open_mailbox();
    await press_access(BOB);
    await settled();

    expect(renewed_for()).toEqual([OWNER_ID]);
  });
});

describe("confirming the password before a mailbox change", () => {
  let asked: string[] = [];
  let unregister: (() => void) | null = null;

  beforeEach(() => {
    asked = [];
    unregister = register_key_publish_prompt(async (purpose, submit) => {
      asked.push(purpose);
      await submit({ password_hash: "owner-proof" });
    });
  });

  afterEach(() => unregister?.());

  it("asks once and sends the renewal again with the proof", async () => {
    listed.mailboxes = [await listed_mailbox(["owner"])];
    vi.mocked(rotate_shared_mailbox).mockResolvedValueOnce({
      server_code: "STEP_UP_REQUIRED",
      error: "confirm",
    });
    await open_mailbox();

    await press_rotate();
    await vi.waitFor(() =>
      expect(rotate_shared_mailbox).toHaveBeenCalledTimes(2),
    );

    const [first, second] = vi.mocked(rotate_shared_mailbox).mock.calls;

    expect(first![1].owner_proof).toBeUndefined();
    expect(second![1].owner_proof).toEqual({ password_hash: "owner-proof" });
    expect(asked).toEqual(["protection_change"]);
  });

  it("asks once when a member is removed and the login is renewed", async () => {
    listed.mailboxes = [await listed_mailbox(["owner", "alice"])];
    drop_grant_on_revoke();
    vi.mocked(rotate_shared_mailbox).mockResolvedValueOnce({
      server_code: "STEP_UP_REQUIRED",
      error: "confirm",
    });
    await open_mailbox();

    await press_access(ALICE);
    await vi.waitFor(() =>
      expect(rotate_shared_mailbox).toHaveBeenCalledTimes(2),
    );

    expect(revoke_shared_mailbox_grant).toHaveBeenCalledTimes(1);
    expect(asked).toEqual(["protection_change"]);
  });
});

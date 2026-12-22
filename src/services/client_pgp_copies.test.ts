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
import type { Attachment } from "@/components/compose/compose_shared";
import type { ExternalKeyInfo } from "./api/keys";

import * as openpgp from "openpgp";
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

const discover = vi.fn();
const signed_payload = vi.fn();
const pin_status = vi.fn();
const saved_key = vi.fn();
const owner_pin = vi.fn();
const saved_recipient_key = vi.fn();
const key_fingerprint = vi.fn();

vi.mock("./crypto/ratchet_identity_pin", () => ({
  check_owner_key_pin: (pin_id: string, key: string) => pin_status(pin_id, key),
  lookup_owner_key_pin: (email: string) => owner_pin(email),
  lookup_saved_key: (email: string) => saved_key(email),
  find_saved_recipient_key: (email: string) => saved_recipient_key(email),
  owner_key_fingerprint: async (key: string) => key_fingerprint(key),
}));

const cached_preferences = vi.fn();

vi.mock("./api/preferences", () => ({
  get_cached_preferences: () => cached_preferences(),
}));

vi.mock("./api/keys", () => ({
  discover_external_keys_batch: (emails: string[]) => discover(emails),
}));

vi.mock("./send_queue_signed_mime", () => ({
  build_signed_mime_payload: (params: unknown) => signed_payload(params),
}));

import {
  build_client_pgp_copies,
  build_signed_mime_entity,
  client_copy_attachments_too_large,
  CLIENT_COPY_ATTACHMENT_LIMIT_MB,
  decide_recipient_encryption,
  resolve_encrypt_by_default,
  type ClientPgpCopyParams,
} from "./client_pgp_copies";

interface TestKey {
  public_key: string;
  private_key: string;
}

let pal: TestKey;
let bob: TestKey;

async function make_key(email: string): Promise<TestKey> {
  const generated = await openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email }],
    format: "armored",
  });

  return {
    public_key: generated.publicKey,
    private_key: generated.privateKey,
  };
}

function key_info(
  email: string,
  key: TestKey | null,
  overrides: Partial<ExternalKeyInfo> = {},
): ExternalKeyInfo {
  return {
    email,
    found: key !== null,
    public_key: key?.public_key ?? null,
    fingerprint: key ? "fp" : null,
    source: key ? "wkd" : null,
    expires_at: null,
    will_encrypt: key !== null,
    fingerprint_change: null,
    ...overrides,
  };
}

function params(
  overrides: Partial<ClientPgpCopyParams> = {},
): ClientPgpCopyParams {
  return {
    outside_recipients: ["pal@example.com", "Bob@Example.org"],
    subject: "Quarterly numbers",
    body: "<p>Here are the numbers</p>",
    from: "me@astermail.org",
    to: ["pal@example.com", "Bob@Example.org"],
    cc: [],
    bcc: [],
    attachments: [],
    encrypt_by_default: true,
    ...overrides,
  };
}

async function decrypt_with(armored: string, key: TestKey): Promise<string> {
  const message = await openpgp.readMessage({ armoredMessage: armored });
  const private_key = await openpgp.readPrivateKey({
    armoredKey: key.private_key,
  });
  const result = await openpgp.decrypt({
    message,
    decryptionKeys: private_key,
    format: "binary",
  });

  return new TextDecoder().decode(result.data as Uint8Array);
}

function attachment(size: number): Attachment {
  return {
    id: "att",
    name: "report.pdf",
    size: `${size}`,
    size_bytes: size,
    mime_type: "application/pdf",
    data: new Uint8Array(Math.min(size, 16)).buffer,
  } as Attachment;
}

beforeAll(async () => {
  pal = await make_key("pal@example.com");
  bob = await make_key("bob@example.org");
}, 60000);

beforeEach(() => {
  discover.mockReset();
  signed_payload.mockReset();
  signed_payload.mockResolvedValue(undefined);
  pin_status.mockReset();
  pin_status.mockResolvedValue("ok");
  owner_pin.mockReset();
  owner_pin.mockResolvedValue({ fingerprint: "", conflict: false });
  saved_key.mockReset();
  saved_key.mockResolvedValue({
    fingerprint: "",
    conflict: false,
    owner: true,
  });
  cached_preferences.mockReset();
  cached_preferences.mockReturnValue(null);
  saved_recipient_key.mockReset();
  saved_recipient_key.mockResolvedValue(null);
  key_fingerprint.mockReset();
  key_fingerprint.mockResolvedValue("");
});

describe("decide_recipient_encryption", () => {
  it("follows the sender's setting and the key source", () => {
    const trusted = key_info("pal@example.com", {
      public_key: "k",
      private_key: "",
    });
    const keyserver = key_info(
      "pal@example.com",
      { public_key: "k", private_key: "" },
      { source: "keyserver", will_encrypt: false },
    );
    const missing = key_info("pal@example.com", null);

    expect(
      decide_recipient_encryption(trusted, { encrypt_by_default: true }),
    ).toBe("encrypt");
    expect(
      decide_recipient_encryption(trusted, { encrypt_by_default: false }),
    ).toBe("plain");
    expect(decide_recipient_encryption(keyserver, {})).toBe("plain");
    expect(decide_recipient_encryption(keyserver, { force_pgp: true })).toBe(
      "encrypt",
    );
    expect(
      decide_recipient_encryption(keyserver, { require_encryption: true }),
    ).toBe("encrypt");
    expect(decide_recipient_encryption(trusted, { force_pgp: false })).toBe(
      "plain",
    );
    expect(decide_recipient_encryption(missing, { force_pgp: true })).toBe(
      "server",
    );
    expect(decide_recipient_encryption(undefined, {})).toBe("plain");
  });

  it("follows the sender's own setting when the server flag says no", () => {
    const withheld = key_info(
      "pal@example.com",
      { public_key: "k", private_key: "" },
      { will_encrypt: false },
    );
    const keyserver = key_info(
      "pal@example.com",
      { public_key: "k", private_key: "" },
      { source: "keyserver", will_encrypt: false },
    );
    const expired = key_info(
      "pal@example.com",
      { public_key: "k", private_key: "" },
      { will_encrypt: false, expires_at: "2001-01-01T00:00:00Z" },
    );

    expect(
      decide_recipient_encryption(withheld, { encrypt_by_default: true }),
    ).toBe("encrypt");
    expect(
      decide_recipient_encryption(withheld, { encrypt_by_default: false }),
    ).toBe("plain");
    expect(
      decide_recipient_encryption(keyserver, { encrypt_by_default: true }),
    ).toBe("plain");
    expect(
      decide_recipient_encryption(expired, { encrypt_by_default: true }),
    ).toBe("plain");
    expect(
      decide_recipient_encryption(withheld, {
        encrypt_by_default: true,
        force_pgp: false,
      }),
    ).toBe("plain");
  });
});

describe("resolve_encrypt_by_default", () => {
  it("uses the last known setting for a send queued without one", () => {
    cached_preferences.mockReturnValue({ encrypt_emails: true });
    expect(resolve_encrypt_by_default(undefined)).toBe(true);
    expect(
      decide_recipient_encryption(key_info("pal@example.com", pal), {
        encrypt_by_default: undefined,
      }),
    ).toBe("encrypt");

    cached_preferences.mockReturnValue({ encrypt_emails: false });
    expect(resolve_encrypt_by_default(undefined)).toBe(false);
  });

  it("keeps a setting the send carries", () => {
    cached_preferences.mockReturnValue({ encrypt_emails: true });
    expect(resolve_encrypt_by_default(false)).toBe(false);
    cached_preferences.mockReturnValue(null);
    expect(resolve_encrypt_by_default(true)).toBe(true);
  });

  it("follows the server answer when no setting is known", () => {
    expect(
      resolve_encrypt_by_default(
        undefined,
        key_info("pal@example.com", pal, { will_encrypt: true }),
      ),
    ).toBe(true);
    expect(
      resolve_encrypt_by_default(
        undefined,
        key_info("pal@example.com", pal, { will_encrypt: false }),
      ),
    ).toBe(false);
  });
});

describe("build_client_pgp_copies", () => {
  it("encrypts one copy per recipient that only that recipient can open", async () => {
    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", bob),
      ],
    });

    const copies = await build_client_pgp_copies(params());

    expect(copies).toBeDefined();
    expect(Object.keys(copies!).sort()).toEqual([
      "Bob@Example.org",
      "pal@example.com",
    ]);

    const pal_plain = await decrypt_with(copies!["pal@example.com"], pal);

    expect(pal_plain).toContain("Subject: Quarterly numbers");
    expect(pal_plain).toContain('protected-headers="v1"');

    await expect(
      decrypt_with(copies!["pal@example.com"], bob),
    ).rejects.toThrow();
    await expect(
      decrypt_with(copies!["Bob@Example.org"], bob),
    ).resolves.toContain("Quarterly numbers");
  });

  it("checks each delivered key against the saved one before encrypting", async () => {
    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", bob),
      ],
    });

    await build_client_pgp_copies(params());

    expect(pin_status.mock.calls).toEqual([
      ["pal@example.com", pal.public_key],
      ["bob@example.org", bob.public_key],
    ]);
  });

  it.each([
    [
      "was saved after the contact was known",
      { fingerprint: "", conflict: false, late: true },
    ],
    ["was never saved for a known contact", null],
  ])("stops the send when the key %s", async (_name, saved) => {
    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", bob),
      ],
    });
    owner_pin.mockImplementation(async (email: string) =>
      email === "bob@example.org"
        ? saved
        : { fingerprint: "", conflict: false },
    );

    await expect(build_client_pgp_copies(params())).rejects.toMatchObject({
      type: "encryption_failed",
    });
  });

  it("stops the send when a delivered key differs from the saved one", async () => {
    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", bob),
      ],
    });
    pin_status.mockImplementation(async (pin_id: string) =>
      pin_id === "bob@example.org" ? "changed" : "ok",
    );

    await expect(build_client_pgp_copies(params())).rejects.toMatchObject({
      type: "encryption_failed",
    });
  });

  it("stops a locked send to a tagged address when the contact's saved key differs", async () => {
    const { get_active_translations } = await import("@/lib/i18n/translations");

    discover.mockResolvedValue({
      data: [key_info("bob+news@example.org", bob)],
    });
    pin_status.mockResolvedValue("first");
    key_fingerprint.mockResolvedValue("served");
    saved_key.mockImplementation(async (email: string) =>
      email === "bob+news@example.org"
        ? { fingerprint: "contact", conflict: false, owner: true }
        : null,
    );

    await expect(
      build_client_pgp_copies(
        params({
          outside_recipients: ["bob+news@example.org"],
          to: ["bob+news@example.org"],
          force_pgp: true,
        }),
      ),
    ).rejects.toMatchObject({
      type: "encryption_failed",
      message: get_active_translations().errors.recipient_key_untrusted,
    });
    expect(pin_status).not.toHaveBeenCalled();
  });

  it.each([
    [
      "only a saved identity",
      { fingerprint: "id", conflict: false, owner: false },
    ],
    ["two saved keys", { fingerprint: "served", conflict: true, owner: true }],
  ])("stops a locked send when the contact has %s", async (_name, saved) => {
    discover.mockResolvedValue({
      data: [key_info("bob+news@example.org", bob)],
    });
    key_fingerprint.mockResolvedValue("served");
    saved_key.mockResolvedValue(saved);

    await expect(
      build_client_pgp_copies(
        params({
          outside_recipients: ["bob+news@example.org"],
          to: ["bob+news@example.org"],
          force_pgp: true,
        }),
      ),
    ).rejects.toMatchObject({ type: "encryption_failed" });
    expect(pin_status).not.toHaveBeenCalled();
  });

  it("stops a locked send when the contact's saved key cannot be read", async () => {
    const { get_active_translations } = await import("@/lib/i18n/translations");

    discover.mockResolvedValue({
      data: [key_info("bob+news@example.org", bob)],
    });
    saved_key.mockResolvedValue("unreadable");

    await expect(
      build_client_pgp_copies(
        params({
          outside_recipients: ["bob+news@example.org"],
          to: ["bob+news@example.org"],
          force_pgp: true,
        }),
      ),
    ).rejects.toMatchObject({
      type: "encryption_failed",
      message: get_active_translations().errors.recipient_key_unreadable,
    });
  });

  it("sends a locked copy to a tagged address when the contact's saved key matches", async () => {
    discover.mockResolvedValue({
      data: [key_info("bob+news@example.org", bob)],
    });
    key_fingerprint.mockResolvedValue("contact");
    saved_key.mockResolvedValue({
      fingerprint: "contact",
      conflict: false,
      owner: true,
    });

    const copies = await build_client_pgp_copies(
      params({
        outside_recipients: ["bob+news@example.org"],
        to: ["bob+news@example.org"],
        force_pgp: true,
      }),
    );

    expect(Object.keys(copies ?? {})).toEqual(["bob+news@example.org"]);
    expect(pin_status).toHaveBeenCalledWith(
      "bob+news@example.org",
      bob.public_key,
    );
  });

  it("stops the send with a readable message when the saved keys cannot be opened", async () => {
    const { KeyPinUnavailableError } = await import("./crypto/ratchet_types");
    const { get_active_translations } = await import("@/lib/i18n/translations");

    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", bob),
      ],
    });
    pin_status.mockRejectedValue(new KeyPinUnavailableError("pal@example.com"));

    await expect(build_client_pgp_copies(params())).rejects.toMatchObject({
      type: "encryption_failed",
      message: get_active_translations().errors.key_trust_check_failed,
    });
  });

  it("leaves the send to the existing path when any recipient lacks a trusted key", async () => {
    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", null),
      ],
    });
    expect(await build_client_pgp_copies(params())).toBeUndefined();

    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", bob, {
          source: "keyserver",
          will_encrypt: false,
        }),
      ],
    });
    expect(await build_client_pgp_copies(params())).toBeUndefined();

    discover.mockResolvedValue({ data: [key_info("pal@example.com", pal)] });
    expect(await build_client_pgp_copies(params())).toBeUndefined();
  });

  it("stops the send when a saved key is left out at send time", async () => {
    saved_recipient_key.mockImplementation(async (email: string) =>
      email === "bob@example.org"
        ? { fingerprint: "FP_BOB", accepted_missing: false, unreadable: false }
        : null,
    );

    discover.mockResolvedValue({ data: [key_info("pal@example.com", pal)] });
    await expect(build_client_pgp_copies(params())).rejects.toMatchObject({
      type: "encryption_failed",
    });

    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", null),
      ],
    });
    await expect(build_client_pgp_copies(params())).rejects.toMatchObject({
      type: "encryption_failed",
    });
  });

  it("sends without a copy once the sender accepted the missing key", async () => {
    saved_recipient_key.mockResolvedValue({
      fingerprint: "FP_BOB",
      accepted_missing: true,
      unreadable: false,
    });
    discover.mockResolvedValue({ data: [key_info("pal@example.com", pal)] });

    expect(await build_client_pgp_copies(params())).toBeUndefined();
  });

  it("encrypts to a saved key whatever source or expiry the server reports", async () => {
    saved_recipient_key.mockImplementation(async (email: string) =>
      email === "bob@example.org"
        ? { fingerprint: "", accepted_missing: false, unreadable: false }
        : null,
    );

    for (const overrides of [
      { source: "hkp" },
      { source: null },
      { expires_at: "2001-01-01T00:00:00Z" },
      { will_encrypt: false },
    ]) {
      discover.mockResolvedValue({
        data: [
          key_info("pal@example.com", pal),
          key_info("bob@example.org", bob, overrides),
        ],
      });

      const copies = await build_client_pgp_copies(
        params({ encrypt_by_default: undefined }),
      );

      expect(Object.keys(copies ?? {}).sort()).toEqual([
        "Bob@Example.org",
        "pal@example.com",
      ]);
      expect(await decrypt_with(copies!["Bob@Example.org"], bob)).toContain(
        "Subject: Quarterly numbers",
      );
    }
  });

  it("stops the send when a saved key arrives found but without a key", async () => {
    saved_recipient_key.mockImplementation(async (email: string) =>
      email === "bob@example.org"
        ? { fingerprint: "", accepted_missing: false, unreadable: false }
        : null,
    );

    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", null, { found: true }),
      ],
    });
    await expect(build_client_pgp_copies(params())).rejects.toMatchObject({
      type: "encryption_failed",
    });

    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", bob),
        key_info("bob@example.org", null, { found: true }),
      ],
    });
    await expect(build_client_pgp_copies(params())).rejects.toMatchObject({
      type: "encryption_failed",
    });
  });

  it("stops the send when duplicate answers for a saved key disagree", async () => {
    const stranger = await make_key("bob@example.org");

    saved_recipient_key.mockImplementation(async (email: string) =>
      email === "bob@example.org"
        ? { fingerprint: "", accepted_missing: false, unreadable: false }
        : null,
    );
    key_fingerprint.mockImplementation(async (key: string) =>
      key === stranger.public_key ? "other" : "",
    );

    for (const order of [
      [bob, stranger],
      [stranger, bob],
    ]) {
      discover.mockResolvedValue({
        data: [
          key_info("pal@example.com", pal),
          ...order.map((key) => key_info("bob@example.org", key)),
        ],
      });
      await expect(build_client_pgp_copies(params())).rejects.toMatchObject({
        type: "encryption_failed",
      });
    }
  });

  it("stops the send when a saved recipient's delivered key changed", async () => {
    saved_recipient_key.mockImplementation(async (email: string) =>
      email === "bob@example.org"
        ? { fingerprint: "saved", accepted_missing: false, unreadable: false }
        : null,
    );
    saved_key.mockImplementation(async (email: string) => ({
      fingerprint: email === "bob@example.org" ? "saved" : "",
      conflict: false,
      owner: true,
    }));
    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", bob),
      ],
    });

    await expect(build_client_pgp_copies(params())).rejects.toMatchObject({
      type: "encryption_failed",
    });
  });

  it("stops the send when a saved key arrives without its encryption subkey", async () => {
    const stripped = await openpgp.readKey({ armoredKey: bob.public_key });

    stripped.subkeys = [];
    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", {
          public_key: stripped.armor(),
          private_key: "",
        }),
      ],
    });

    await expect(build_client_pgp_copies(params())).rejects.toMatchObject({
      type: "encryption_failed",
    });
  });

  it("stops the send when discovery fails for a recipient with a saved key", async () => {
    saved_recipient_key.mockImplementation(async (email: string) =>
      email === "bob@example.org"
        ? { fingerprint: "", accepted_missing: false, unreadable: false }
        : null,
    );

    discover.mockResolvedValue({ error: "unavailable" });
    await expect(build_client_pgp_copies(params())).rejects.toMatchObject({
      type: "encryption_failed",
    });

    discover.mockResolvedValue({
      data: [key_info("pal@example.com", pal)],
      error: "partial",
    });
    await expect(build_client_pgp_copies(params())).rejects.toMatchObject({
      type: "encryption_failed",
    });

    discover.mockRejectedValue(new Error("offline"));
    await expect(build_client_pgp_copies(params())).rejects.toMatchObject({
      type: "encryption_failed",
    });
  });

  it("keeps the existing path for a recipient with no saved key", async () => {
    saved_key.mockImplementation(async (email: string) =>
      email === "bob@example.org"
        ? null
        : { fingerprint: "", conflict: false, owner: true },
    );

    for (const overrides of [
      { source: "hkp" },
      { expires_at: "2001-01-01T00:00:00Z" },
    ]) {
      discover.mockResolvedValue({
        data: [
          key_info("pal@example.com", pal),
          key_info("bob@example.org", bob, overrides),
        ],
      });
      expect(await build_client_pgp_copies(params())).toBeUndefined();
    }
  });

  it("encrypts to the replacement key the sender saved for an expired one", async () => {
    saved_recipient_key.mockResolvedValue({
      fingerprint: "",
      accepted_missing: false,
      unreadable: false,
    });
    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", bob, {
          expires_at: "2099-01-01T00:00:00Z",
        }),
      ],
    });

    const copies = await build_client_pgp_copies(params());

    expect(await decrypt_with(copies!["Bob@Example.org"], bob)).toContain(
      "Subject: Quarterly numbers",
    );
  });

  it("does not encrypt by default to a key that names another address", async () => {
    const stranger = await make_key("stranger@example.net");

    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", stranger),
      ],
    });

    expect(await build_client_pgp_copies(params())).toBeUndefined();
    expect(pin_status).not.toHaveBeenCalled();
  });

  it("does not encrypt by default to a key that is not saved", async () => {
    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", bob),
      ],
    });
    saved_key.mockImplementation(async (email: string) =>
      email === "bob@example.org"
        ? null
        : { fingerprint: "", conflict: false, owner: true },
    );

    expect(await build_client_pgp_copies(params())).toBeUndefined();
    expect(pin_status).not.toHaveBeenCalled();
  });

  it("does not encrypt by default when the saved keys cannot be read", async () => {
    discover.mockResolvedValue({ data: [key_info("pal@example.com", pal)] });
    saved_key.mockResolvedValue("unreadable");

    expect(
      await build_client_pgp_copies(
        params({ outside_recipients: ["pal@example.com"] }),
      ),
    ).toBeUndefined();
  });

  it("encrypts to an unsaved key the sender locked in compose", async () => {
    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", bob),
      ],
    });
    saved_key.mockResolvedValue(null);

    const copies = await build_client_pgp_copies(
      params({ pgp_recipients: ["pal@example.com", "bob@example.org"] }),
    );

    expect(Object.keys(copies ?? {}).sort()).toEqual([
      "Bob@Example.org",
      "pal@example.com",
    ]);
  });

  it("still encrypts to a mismatched key the sender asked to use", async () => {
    const stranger = await make_key("stranger@example.net");

    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", stranger),
      ],
    });

    const copies = await build_client_pgp_copies(params({ force_pgp: true }));

    expect(Object.keys(copies ?? {})).toEqual([
      "pal@example.com",
      "Bob@Example.org",
    ]);
  });

  it("uses a keyserver key when the sender asks for encryption", async () => {
    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal, {
          source: "keyserver",
          will_encrypt: false,
        }),
        key_info("bob@example.org", bob, {
          source: "keyserver",
          will_encrypt: false,
        }),
      ],
    });

    const copies = await build_client_pgp_copies(params({ force_pgp: true }));

    expect(copies && Object.keys(copies)).toHaveLength(2);
  });

  it("refuses to fall back when the sender asked for encryption", async () => {
    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", null),
      ],
    });
    await expect(
      build_client_pgp_copies(params({ force_pgp: true })),
    ).rejects.toMatchObject({ type: "encryption_failed" });
    await expect(
      build_client_pgp_copies(params({ require_encryption: true })),
    ).rejects.toMatchObject({ type: "encryption_failed" });
  });

  it("refuses to fall back when discovery fails and the sender asked for encryption", async () => {
    discover.mockRejectedValue(new Error("offline"));
    await expect(
      build_client_pgp_copies(params({ require_encryption: true })),
    ).rejects.toMatchObject({ type: "encryption_failed" });
    await expect(
      build_client_pgp_copies(params({ force_pgp: true })),
    ).rejects.toMatchObject({ type: "encryption_failed" });

    discover.mockResolvedValue({ data: [], error: "network" });
    await expect(
      build_client_pgp_copies(params({ require_encryption: true })),
    ).rejects.toMatchObject({ type: "encryption_failed" });
    await expect(
      build_client_pgp_copies(params({ pgp_recipients: ["pal@example.com"] })),
    ).rejects.toMatchObject({ type: "encryption_failed" });
  });

  it("refuses to fall back for a key that cannot encrypt when the sender asked for encryption", async () => {
    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", {
          public_key: "not a key",
          private_key: "",
        }),
      ],
    });
    await expect(
      build_client_pgp_copies(params({ force_pgp: true })),
    ).rejects.toMatchObject({ type: "encryption_failed" });
  });

  it("refuses oversized attachments for a locked recipient", async () => {
    await expect(
      build_client_pgp_copies(
        params({
          pgp_recipients: ["pal@example.com"],
          attachments: [attachment(12 * 1024 * 1024)],
        }),
      ),
    ).rejects.toMatchObject({ type: "encryption_failed" });
    expect(discover).not.toHaveBeenCalled();
  });

  it("leaves oversized attachments to the server when no recipient is locked", async () => {
    discover.mockReset();
    expect(
      await build_client_pgp_copies(
        params({
          force_pgp: true,
          attachments: [attachment(12 * 1024 * 1024)],
        }),
      ),
    ).toBeUndefined();
    expect(discover).not.toHaveBeenCalled();
  });

  it("makes no copies and raises nothing when there are no outside recipients", async () => {
    expect(
      await build_client_pgp_copies(
        params({ outside_recipients: [], require_encryption: true }),
      ),
    ).toBeUndefined();
  });

  it("makes no copies when the sender turned encryption off", async () => {
    expect(
      await build_client_pgp_copies(params({ force_pgp: false })),
    ).toBeUndefined();
    expect(discover).not.toHaveBeenCalled();
  });

  it("falls back when discovery fails, even with cached keys", async () => {
    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", bob),
      ],
      error: "network",
    });
    expect(await build_client_pgp_copies(params())).toBeUndefined();

    discover.mockRejectedValue(new Error("offline"));
    expect(await build_client_pgp_copies(params())).toBeUndefined();
  });

  it("falls back for a key that cannot encrypt", async () => {
    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", {
          public_key: "not a key",
          private_key: "",
        }),
      ],
    });
    expect(await build_client_pgp_copies(params())).toBeUndefined();
  });

  it("falls back for attachments larger than the signed limit", async () => {
    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", bob),
      ],
    });
    expect(
      await build_client_pgp_copies(
        params({ attachments: [attachment(12 * 1024 * 1024)] }),
      ),
    ).toBeUndefined();
    expect(discover).not.toHaveBeenCalled();
  });

  it("stops a large send when encryption is required", async () => {
    saved_recipient_key.mockResolvedValue(null);
    owner_pin.mockResolvedValue(null);
    saved_key.mockResolvedValue(null);

    await expect(
      build_client_pgp_copies(
        params({
          require_encryption: true,
          attachments: [attachment(12 * 1024 * 1024)],
        }),
      ),
    ).rejects.toMatchObject({ type: "encryption_failed" });
    expect(discover).not.toHaveBeenCalled();
  });

  it("reports when attachments exceed the copy limit", () => {
    expect(CLIENT_COPY_ATTACHMENT_LIMIT_MB).toBe(11);
    expect(
      client_copy_attachments_too_large([attachment(12 * 1024 * 1024)]),
    ).toBe(true);
    expect(
      client_copy_attachments_too_large([attachment(10 * 1024 * 1024)]),
    ).toBe(false);
    expect(client_copy_attachments_too_large([])).toBe(false);
  });

  it("carries attachments inside the encrypted copy", async () => {
    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", bob),
      ],
    });

    const copies = await build_client_pgp_copies(
      params({ attachments: [attachment(16)] }),
    );
    const plain = await decrypt_with(copies!["pal@example.com"], pal);

    expect(plain).toContain('filename="report.pdf"');
  });

  it("wraps a signed entity exactly like the server", async () => {
    const inner = "Content-Type: text/plain\r\n\r\nhello";

    signed_payload.mockResolvedValue({
      signed_mime: btoa(inner),
      signed_mime_signature:
        "-----BEGIN PGP SIGNATURE-----\n\nabc\n-----END PGP SIGNATURE-----\n",
      signed_mime_micalg: "pgp-sha512",
    });
    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", bob),
      ],
    });

    const copies = await build_client_pgp_copies(params());
    const plain = await decrypt_with(copies!["pal@example.com"], pal);
    const boundary = /boundary="([^"]+)"/.exec(plain)?.[1];

    expect(boundary).toMatch(/^--=_astermail_signed_[0-9a-f]{32}$/);
    expect(plain).toBe(
      `Content-Type: multipart/signed; micalg="pgp-sha512"; protocol="application/pgp-signature"; boundary="${boundary}"\r\n\r\n` +
        `--${boundary}\r\n${inner}\r\n--${boundary}\r\n` +
        'Content-Type: application/pgp-signature; name="signature.asc"\r\n' +
        "Content-Description: OpenPGP digital signature\r\n" +
        'Content-Disposition: attachment; filename="signature.asc"\r\n\r\n' +
        "-----BEGIN PGP SIGNATURE-----\r\n\r\nabc\r\n-----END PGP SIGNATURE-----" +
        `\r\n--${boundary}--\r\n`,
    );
  });

  it("uses a fresh boundary for every signed entity", () => {
    const mime = new TextEncoder().encode("x");
    const first = new TextDecoder().decode(
      build_signed_mime_entity(mime, "s", "pgp-sha256"),
    );
    const second = new TextDecoder().decode(
      build_signed_mime_entity(mime, "s", "pgp-sha256"),
    );

    expect(first).not.toBe(second);
  });

  it("dedupes recipients that differ only by case", async () => {
    discover.mockResolvedValue({ data: [key_info("pal@example.com", pal)] });

    const copies = await build_client_pgp_copies(
      params({ outside_recipients: ["pal@example.com", "PAL@example.com"] }),
    );

    expect(copies && Object.keys(copies)).toEqual(["pal@example.com"]);
    expect(discover).toHaveBeenCalledWith(["pal@example.com"]);
  });

  it("encrypts when the server withholds its flag but the sender encrypts by default", async () => {
    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal, { will_encrypt: false }),
        key_info("bob@example.org", bob, { will_encrypt: false }),
      ],
    });

    const copies = await build_client_pgp_copies(
      params({ encrypt_by_default: true }),
    );

    expect(copies && Object.keys(copies).sort()).toEqual([
      "Bob@Example.org",
      "pal@example.com",
    ]);
    await expect(
      decrypt_with(copies!["pal@example.com"], pal),
    ).resolves.toContain("Quarterly numbers");
  });
});

describe("build_client_pgp_copies with a saved recipient key", () => {
  const bob_saved = async (email: string) =>
    email === "bob@example.org"
      ? { fingerprint: "FP_BOB", accepted_missing: false, unreadable: false }
      : null;

  async function trust_check_message(): Promise<string> {
    const { get_active_translations } = await import("@/lib/i18n/translations");

    return get_active_translations().errors.key_trust_check_failed;
  }

  it("stops the send for a saved key left out while encryption is off", async () => {
    saved_recipient_key.mockImplementation(bob_saved);
    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", pal),
        key_info("bob@example.org", null),
      ],
    });

    await expect(
      build_client_pgp_copies(params({ encrypt_by_default: false })),
    ).rejects.toMatchObject({ type: "encryption_failed" });

    cached_preferences.mockReturnValue({ encrypt_emails: false });
    await expect(
      build_client_pgp_copies(params({ encrypt_by_default: undefined })),
    ).rejects.toMatchObject({ type: "encryption_failed" });
  });

  it("encrypts to the saved key while encryption is off", async () => {
    saved_recipient_key.mockImplementation(bob_saved);
    discover.mockResolvedValue({ data: [key_info("bob@example.org", bob)] });

    const copies = await build_client_pgp_copies(
      params({
        encrypt_by_default: false,
        outside_recipients: ["Bob@Example.org"],
      }),
    );

    expect(copies && Object.keys(copies)).toEqual(["Bob@Example.org"]);
    expect(await decrypt_with(copies!["Bob@Example.org"], bob)).toContain(
      "Subject: Quarterly numbers",
    );
  });

  it("stops the send when another recipient has no key", async () => {
    saved_recipient_key.mockImplementation(bob_saved);

    for (const pal_info of [
      key_info("pal@example.com", null),
      key_info("pal@example.com", pal, {
        source: "keyserver",
        will_encrypt: false,
      }),
    ]) {
      discover.mockResolvedValue({
        data: [pal_info, key_info("bob@example.org", bob)],
      });
      await expect(build_client_pgp_copies(params())).rejects.toMatchObject({
        type: "encryption_failed",
        message: await trust_check_message(),
      });
    }

    discover.mockResolvedValue({ data: [key_info("bob@example.org", bob)] });
    await expect(build_client_pgp_copies(params())).rejects.toMatchObject({
      type: "encryption_failed",
    });
  });

  it("stops the send for oversized attachments when a recipient has a saved key", async () => {
    saved_recipient_key.mockImplementation(bob_saved);

    await expect(
      build_client_pgp_copies(
        params({ attachments: [attachment(12 * 1024 * 1024)] }),
      ),
    ).rejects.toMatchObject({ type: "encryption_failed" });
    expect(discover).not.toHaveBeenCalled();
  });

  it("keeps the send without copies when no recipient has a saved key", async () => {
    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", null),
        key_info("bob@example.org", bob),
      ],
    });
    expect(
      await build_client_pgp_copies(params({ encrypt_by_default: false })),
    ).toBeUndefined();
  });

  it("keeps the send without copies once the sender accepted every missing key", async () => {
    saved_recipient_key.mockResolvedValue({
      fingerprint: "FP_BOB",
      accepted_missing: true,
      unreadable: false,
    });
    discover.mockResolvedValue({
      data: [
        key_info("pal@example.com", null),
        key_info("bob@example.org", null),
      ],
    });

    expect(
      await build_client_pgp_copies(params({ encrypt_by_default: false })),
    ).toBeUndefined();
  });
});

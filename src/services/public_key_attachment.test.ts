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
import { describe, it, expect, vi, beforeAll, beforeEach } from "vitest";
import * as openpgp from "openpgp";

const h = vi.hoisted(() => ({
  vault: null as { identity_key: string } | null,
  toast: vi.fn(),
  alias_pgp_enabled: true,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => h.vault,
}));
vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async () => ({
      data: { alias_pgp_enabled: h.alias_pgp_enabled },
    })),
  },
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: h.toast }));
vi.mock("@/services/current_identity", () => ({
  resolve_current_user: vi.fn(async () => ({ email: "owner@astermail.org" })),
}));

import {
  assert_public_key_only,
  build_public_key_attachment,
  resolve_attach_public_key,
  with_outgoing_public_key,
  PUBLIC_KEY_MIME_TYPE,
} from "./public_key_attachment";

import { MAX_ATTACHMENTS_PER_SEND } from "@/services/attachment_limits";

let private_armored: string;
let public_armored: string;

beforeAll(async () => {
  const pair = await openpgp.generateKey({
    userIDs: [
      { name: "Owner", email: "owner@astermail.org" },
      { name: "Work", email: "work@astermail.org" },
    ],
    format: "armored",
  });

  private_armored = pair.privateKey;
  public_armored = pair.publicKey;
});

beforeEach(() => {
  h.vault = { identity_key: private_armored };
  h.toast.mockClear();
  h.alias_pgp_enabled = true;
});

type Outgoing = Parameters<typeof with_outgoing_public_key>[0] & {
  to?: string[];
};

const text_of = (data: ArrayBuffer) => new TextDecoder().decode(data);

describe("public key attachment", () => {
  it("builds an .asc file that holds only a public key", async () => {
    const attachment = await build_public_key_attachment("owner@astermail.org");
    const armored = text_of(attachment!.data);
    const key = await openpgp.readKey({ armoredKey: armored });

    expect(attachment!.name).toBe(
      `OpenPGP_0x${key.getKeyID().toHex().toUpperCase()}.asc`,
    );
    expect(attachment!.mime_type).toBe(PUBLIC_KEY_MIME_TYPE);
    expect(PUBLIC_KEY_MIME_TYPE).toBe("application/pgp-keys");
    expect(armored).toContain("BEGIN PGP PUBLIC KEY BLOCK");
    expect(armored).not.toContain("PRIVATE KEY");
    expect(key.isPrivate()).toBe(false);
    expect(attachment!.size_bytes).toBe(attachment!.data.byteLength);
  });

  it("exposes only the sending address", async () => {
    const attachment = await build_public_key_attachment("work@astermail.org");
    const key = await openpgp.readKey({
      armoredKey: text_of(attachment!.data),
    });

    expect(key.getUserIDs()).toEqual(["Work <work@astermail.org>"]);
  });

  it("returns nothing for an address the key does not carry", async () => {
    expect(await build_public_key_attachment("ghost@aster.cx")).toBeNull();
  });

  it("returns nothing without a usable key", async () => {
    h.vault = null;
    expect(await build_public_key_attachment("owner@astermail.org")).toBeNull();
    h.vault = { identity_key: "not-a-key" };
    expect(await build_public_key_attachment("owner@astermail.org")).toBeNull();
  });

  it("refuses private key blocks", async () => {
    const disguised = private_armored.replace(/PRIVATE KEY/g, "PUBLIC KEY");

    await expect(assert_public_key_only(private_armored)).rejects.toThrow();
    await expect(assert_public_key_only(disguised)).rejects.toThrow();
    await expect(
      assert_public_key_only(`${public_armored}\n${private_armored}`),
    ).rejects.toThrow();
    await expect(
      assert_public_key_only(public_armored),
    ).resolves.toBeUndefined();
  });

  it("appends the key to the outgoing attachments once", async () => {
    const email: Outgoing = { to: ["a@example.com"], attach_public_key: true };
    const first = await with_outgoing_public_key(email);

    expect(first.attachments).toHaveLength(1);
    expect(first).not.toHaveProperty("attach_public_key");

    const again = await with_outgoing_public_key({
      ...first,
      attach_public_key: true,
    });

    expect(again.attachments).toHaveLength(1);
  });

  it("leaves the email alone when not asked or when no key matches", async () => {
    const off: Outgoing = { to: ["a@example.com"] };

    expect((await with_outgoing_public_key(off)).attachments).toBeUndefined();

    const unmatched = await with_outgoing_public_key<Outgoing>({
      attach_public_key: true,
      sender_email: "ghost@aster.cx",
    });

    expect(unmatched.attachments).toBeUndefined();
  });

  it("does not exceed the attachment limit", async () => {
    const full = Array.from({ length: MAX_ATTACHMENTS_PER_SEND }, (_, i) => ({
      id: String(i),
      name: `${i}.txt`,
      size: "1 B",
      size_bytes: 1,
      mime_type: "text/plain",
      data: new ArrayBuffer(1),
    }));
    const result = await with_outgoing_public_key({
      attach_public_key: true,
      attachments: full,
    });

    expect(result.attachments).toHaveLength(MAX_ATTACHMENTS_PER_SEND);
  });

  it("keeps the key off alias mail when PGP with aliases is off", async () => {
    h.alias_pgp_enabled = false;

    expect(await build_public_key_attachment("work@astermail.org")).toBeNull();
    expect(
      await build_public_key_attachment("owner+tag@astermail.org"),
    ).toBeNull();
    expect(
      await build_public_key_attachment("owner@astermail.org"),
    ).not.toBeNull();
  });

  it("says so when a wanted key can't be attached", async () => {
    await resolve_attach_public_key(undefined, false, "ghost@aster.cx");
    await resolve_attach_public_key(false, true, "ghost@aster.cx");
    await resolve_attach_public_key(true, false, "owner@astermail.org");
    expect(h.toast).not.toHaveBeenCalled();

    await resolve_attach_public_key(undefined, true, "ghost@aster.cx");
    expect(h.toast).toHaveBeenCalledWith(
      "Your public key isn't available for this address, so it wasn't attached",
      "info",
    );
  });

  it("lets the message choice override the default setting", async () => {
    const sender = "owner@astermail.org";

    expect(await resolve_attach_public_key(undefined, false, sender)).toBe(
      false,
    );
    expect(await resolve_attach_public_key(undefined, true, sender)).toBe(true);
    expect(await resolve_attach_public_key(false, true, sender)).toBe(false);
    expect(await resolve_attach_public_key(true, false, sender)).toBe(true);
    expect(await resolve_attach_public_key(true, true, "ghost@aster.cx")).toBe(
      false,
    );
  });
});

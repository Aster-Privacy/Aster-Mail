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
import * as openpgp from "openpgp";
import { describe, it, expect, vi, beforeAll, afterEach } from "vitest";

import {
  decrypt_message_verifiable_with_any_key,
  decrypt_message_with_any_key,
} from "./key_manager_pgp_messages";

let ours: openpgp.PrivateKey;
let other: openpgp.PublicKey;

async function new_key(): Promise<openpgp.PrivateKey> {
  const { privateKey } = await openpgp.generateKey({
    userIDs: [{ email: "self@astermail.org" }],
    format: "object",
  });

  return privateKey;
}

async function encrypt_to(
  recipients: openpgp.PublicKey[],
  wildcard = false,
): Promise<string> {
  return (await openpgp.encrypt({
    message: await openpgp.createMessage({ text: "hello" }),
    encryptionKeys: recipients,
    wildcard,
  })) as string;
}

async function repeat_session_key(
  armored: string,
  copies: number,
): Promise<string> {
  const message = await openpgp.readMessage({ armoredMessage: armored });
  const [session_key] = message.packets.filterByTag(
    openpgp.enums.packet.publicKeyEncryptedSessionKey,
  );
  const packets = new openpgp.PacketList<openpgp.AnyPacket>();

  for (let i = 0; i < copies; i += 1) packets.push(session_key);
  packets.push(
    ...message.packets.filterByTag(
      openpgp.enums.packet.symEncryptedIntegrityProtectedData,
    ),
  );

  return new openpgp.Message(packets).armor();
}

const open = (armored: string) =>
  decrypt_message_with_any_key(armored, [], "", [ours]);

const open_verifiable = (armored: string) =>
  decrypt_message_verifiable_with_any_key(armored, [], "", [ours]);

describe("session key packet limit", () => {
  beforeAll(async () => {
    ours = await new_key();
    other = (await new_key()).toPublic();
  }, 30000);

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("refuses many anonymous session keys without trying any", async () => {
    const armored = await repeat_session_key(
      await encrypt_to([ours.toPublic()], true),
      500,
    );
    const attempt = vi.spyOn(
      openpgp.PublicKeyEncryptedSessionKeyPacket.prototype,
      "decrypt",
    );

    await expect(open(armored)).rejects.toThrow("too many session keys");
    await expect(open_verifiable(armored)).rejects.toThrow(
      "too many session keys",
    );
    expect(attempt).not.toHaveBeenCalled();
  }, 30000);

  it("opens a message with 50 anonymous recipients", async () => {
    const armored = await encrypt_to(Array(50).fill(ours.toPublic()), true);

    await expect(open(armored)).resolves.toBe("hello");
  }, 30000);

  it("ignores named session keys meant for other recipients", async () => {
    const armored = await encrypt_to([
      ...Array(200).fill(other),
      ours.toPublic(),
    ]);

    await expect(open(armored)).resolves.toBe("hello");
    await expect(open_verifiable(armored)).resolves.toMatchObject({
      plaintext: "hello",
    });
  }, 30000);
});

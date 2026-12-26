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
import type { Message, PrivateKey } from "openpgp";

import type { openpgp_module } from "@/services/crypto/openpgp_loader";

export const MAX_SESSION_KEY_ATTEMPTS = 128;

export function assert_session_key_limit(
  openpgp: openpgp_module,
  message: Message<string>,
  private_key?: PrivateKey,
): void {
  const { packet } = openpgp.enums;
  const key_ids = private_key?.getKeyIDs() ?? [];
  const public_key_attempts = message.packets
    .filterByTag(packet.publicKeyEncryptedSessionKey)
    .filter((session_key) => {
      const { publicKeyID } = session_key as unknown as {
        publicKeyID: ReturnType<PrivateKey["getKeyID"]>;
      };

      return (
        /^0+$/.test(publicKeyID.toHex()) ||
        key_ids.some((id) => id.toHex() === publicKeyID.toHex())
      );
    }).length;
  const password_attempts = message.packets.filterByTag(
    packet.symEncryptedSessionKey,
  ).length;
  const attempts = private_key ? public_key_attempts : password_attempts;

  if (attempts > MAX_SESSION_KEY_ATTEMPTS) {
    throw new Error("too many session keys in message");
  }
}

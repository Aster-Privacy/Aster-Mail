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
import { array_to_base64 } from "./envelope";
import {
  decrypt_message_verified,
  derive_public_keys_from_private,
  encrypt_message,
  sign_detached,
} from "./key_manager_pgp_messages";
import { load_openpgp } from "./openpgp_loader";

import { get_account_key_capabilities } from "@/services/api/account_key";

export interface SealedSentEnvelope {
  encrypted_envelope: string;
  envelope_nonce: string;
}

export const SENT_COPY_SIGNATURE_CONTEXT = "aster-sent-copy-v1\n";

export async function with_own_signature<T extends object>(
  envelope: T,
  identity_key: string,
  passphrase: string | null,
): Promise<T & { own_signature?: string }> {
  if (!passphrase || "own_signature" in envelope) return envelope;

  try {
    await load_openpgp();

    const signed = await sign_detached(
      new TextEncoder().encode(
        SENT_COPY_SIGNATURE_CONTEXT + JSON.stringify(envelope),
      ),
      { armored_secret_key: identity_key, passphrase },
    );

    return signed
      ? { ...envelope, own_signature: signed.signature }
      : envelope;
  } catch {
    return envelope;
  }
}

export async function seal_sent_envelope(
  envelope: object,
  identity_key: string,
  passphrase: string,
): Promise<SealedSentEnvelope | null> {
  return seal_sent_plaintext(
    JSON.stringify(envelope),
    identity_key,
    passphrase,
  );
}

export async function seal_sent_plaintext(
  plaintext: string,
  identity_key: string,
  passphrase: string,
): Promise<SealedSentEnvelope | null> {
  await load_openpgp();

  try {
    const [public_key] = await derive_public_keys_from_private([identity_key]);

    if (!public_key) return null;

    const armored = await encrypt_message(plaintext, public_key, {
      armored_secret_key: identity_key,
      passphrase,
    });

    const reopened = await decrypt_message_verified(
      armored,
      identity_key,
      passphrase,
      [public_key],
    );

    if (reopened.plaintext !== plaintext) return null;
    if (reopened.verification !== "verified") return null;

    return {
      encrypted_envelope: array_to_base64(new TextEncoder().encode(armored)),
      envelope_nonce: "",
    };
  } catch {
    return null;
  }
}

export async function seal_sent_envelope_when_enabled(
  envelope: object,
  identity_key: string,
  passphrase: string | null,
): Promise<SealedSentEnvelope | null> {
  if (!passphrase) return null;

  const capabilities = await get_account_key_capabilities();

  if (!capabilities.format_writes) return null;

  return seal_sent_envelope(envelope, identity_key, passphrase);
}

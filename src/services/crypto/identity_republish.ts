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
import type { ReauthProof } from "@/services/api/step_up";

import { load_openpgp } from "@/services/crypto/openpgp_loader";
import { republish_identity_key } from "@/services/api/key_rotation";
import {
  derive_step_up_credentials,
  to_reauth_proof,
} from "@/services/api/step_up";
import {
  is_step_up_refusal,
  with_key_publish_proof,
  type KeyPublishAttempt,
} from "@/services/crypto/key_publish_step_up";
import { publish_owner_is_current } from "@/services/crypto/publish_owner";

export type IdentityRepairOutcome =
  "repaired" | "not_needed" | "unavailable" | "declined" | "failed";

function base64_to_bytes(value: string): Uint8Array | null {
  try {
    const binary = atob(value);
    const bytes = new Uint8Array(binary.length);

    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }

    return bytes;
  } catch {
    return null;
  }
}

export async function is_openpgp_identity_key(
  server_public_key_b64: string,
): Promise<boolean> {
  const bytes = base64_to_bytes(server_public_key_b64);

  if (!bytes || bytes.length === 0) return false;

  const openpgp = await load_openpgp();
  const text = new TextDecoder().decode(bytes);

  try {
    if (text.includes("-----BEGIN PGP PUBLIC KEY BLOCK-----")) {
      await openpgp.readKey({ armoredKey: text });
    } else {
      await openpgp.readKey({ binaryKey: bytes });
    }

    return true;
  } catch {
    return false;
  }
}

async function server_holds_vault_identity(
  server_public_key_b64: string,
  vault_public_key: string,
): Promise<boolean> {
  const bytes = base64_to_bytes(server_public_key_b64);

  if (!bytes) return false;

  const openpgp = await load_openpgp();
  const text = new TextDecoder().decode(bytes);
  const server_key = text.includes("-----BEGIN PGP PUBLIC KEY BLOCK-----")
    ? await openpgp.readKey({ armoredKey: text })
    : await openpgp.readKey({ binaryKey: bytes });
  const vault_key = await openpgp.readKey({ armoredKey: vault_public_key });

  return server_key.getFingerprint() === vault_key.getFingerprint();
}

export async function vault_identity_public_key(
  vault_identity_key: string,
): Promise<string | null> {
  if (!vault_identity_key.includes("-----BEGIN PGP PRIVATE KEY BLOCK-----")) {
    return null;
  }

  const openpgp = await load_openpgp();

  try {
    const private_key = await openpgp.readPrivateKey({
      armoredKey: vault_identity_key,
    });

    return private_key.toPublic().armor();
  } catch {
    return null;
  }
}

export async function repair_identity_key(
  server_public_key_b64: string,
  vault_identity_key: string,
  password: string,
  owner_user_id: string | null,
): Promise<IdentityRepairOutcome> {
  const public_key = await vault_identity_public_key(vault_identity_key);

  if (!public_key) return "unavailable";

  if (
    (await is_openpgp_identity_key(server_public_key_b64)) &&
    (await server_holds_vault_identity(server_public_key_b64, public_key))
  ) {
    return "not_needed";
  }

  if (!(await publish_owner_is_current(owner_user_id))) return "failed";

  const new_identity_key = btoa(public_key);
  const password_proof = to_reauth_proof(
    await derive_step_up_credentials(password),
  );

  const outcome = await with_key_publish_proof<boolean>(
    "identity_repair",
    async (proof?: ReauthProof): Promise<KeyPublishAttempt<boolean>> => {
      if (!(await publish_owner_is_current(owner_user_id))) {
        return { status: "finished", value: false };
      }

      const result = await republish_identity_key(
        new_identity_key,
        proof ?? password_proof,
      );

      if (result.data?.success) return { status: "finished", value: true };
      if (
        is_step_up_refusal({ code: result.code }) &&
        (await publish_owner_is_current(owner_user_id))
      ) {
        return { status: "step_up_refused" };
      }

      return { status: "finished", value: false };
    },
  );

  if (outcome.status !== "finished") return "declined";

  return outcome.value ? "repaired" : "failed";
}

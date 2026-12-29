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

import { get_vault_from_memory } from "@/services/crypto/memory_key_store";
import { load_openpgp } from "@/services/crypto/openpgp_loader";
import { format_bytes } from "@/lib/utils";
import { same_sender_identity } from "@/utils/address_dots";

export const PUBLIC_KEY_MIME_TYPE = "application/pgp-keys";

const PUBLIC_BLOCK_BEGIN = "-----BEGIN PGP PUBLIC KEY BLOCK-----";
const PUBLIC_BLOCK_END = "-----END PGP PUBLIC KEY BLOCK-----";
const PRIVATE_BLOCK_BEGIN = "-----BEGIN PGP PRIVATE KEY";

export async function assert_public_key_only(armored: string): Promise<void> {
  const text = armored.trim();

  if (
    !text.startsWith(PUBLIC_BLOCK_BEGIN) ||
    !text.endsWith(PUBLIC_BLOCK_END) ||
    text.includes("PRIVATE KEY") ||
    text.indexOf("-----BEGIN", PUBLIC_BLOCK_BEGIN.length) !== -1
  ) {
    throw new Error("not a public key block");
  }

  const openpgp = await load_openpgp();
  const keys = await openpgp.readKeys({ armoredKeys: text });

  if (keys.length !== 1 || keys[0].isPrivate()) {
    throw new Error("not a public key block");
  }
}

async function may_link_sender_to_key(sender_email: string): Promise<boolean> {
  const { alias_pgp_allowed, is_primary_sender, is_tagged_primary_sender } =
    await import("@/services/send_queue_signed_mime");
  const { resolve_current_user } = await import("@/services/current_identity");
  const primary_address = (await resolve_current_user())?.email;

  if (
    is_primary_sender(sender_email, primary_address) &&
    !is_tagged_primary_sender(sender_email, primary_address)
  ) {
    return true;
  }

  return alias_pgp_allowed();
}

export async function build_public_key_attachment(
  sender_email: string,
): Promise<Attachment | null> {
  try {
    const identity_key = get_vault_from_memory()?.identity_key;

    if (!identity_key?.trimStart().startsWith(PRIVATE_BLOCK_BEGIN)) {
      return null;
    }

    const openpgp = await load_openpgp();
    const private_key = await openpgp.readPrivateKey({
      armoredKey: identity_key,
    });
    const public_key = private_key.toPublic();

    public_key.users = public_key.users.filter(
      (user) =>
        user.revocationSignatures.length === 0 &&
        same_sender_identity(user.userID?.email, sender_email),
    );

    if (public_key.users.length === 0) return null;
    if (!(await may_link_sender_to_key(sender_email))) return null;

    await public_key.verifyPrimaryKey();

    const armored = public_key.armor();

    await assert_public_key_only(armored);

    const encoded = new TextEncoder().encode(armored);
    const key_id = public_key.getKeyID().toHex().toUpperCase();

    return {
      id: `public_key_${key_id}`,
      name: `OpenPGP_0x${key_id}.asc`,
      size: format_bytes(encoded.byteLength),
      size_bytes: encoded.byteLength,
      mime_type: PUBLIC_KEY_MIME_TYPE,
      data: encoded.slice().buffer,
      is_inline: false,
    };
  } catch {
    return null;
  }
}

export async function resolve_attach_public_key(
  choice: boolean | undefined,
  preference: boolean | undefined,
  sender_email: string | undefined,
): Promise<boolean> {
  if ((choice ?? preference) !== true || !sender_email) return false;
  if ((await build_public_key_attachment(sender_email)) !== null) return true;

  const { show_toast } = await import("@/components/toast/simple_toast");
  const { get_active_translations } = await import("@/lib/i18n/translations");

  show_toast(get_active_translations().common.public_key_not_attached, "info");

  return false;
}

export async function with_outgoing_public_key<
  T extends {
    attach_public_key?: boolean;
    attachments?: Attachment[];
    sender_email?: string;
  },
>(email: T): Promise<T> {
  if (!email.attach_public_key) return email;

  const outgoing: T = { ...email };

  delete outgoing.attach_public_key;

  const { resolve_current_user } = await import("@/services/current_identity");
  const sender_email =
    email.sender_email || (await resolve_current_user())?.email;

  if (!sender_email) return outgoing;

  const attachment = await build_public_key_attachment(sender_email);
  const existing = email.attachments ?? [];
  const { MAX_ATTACHMENTS_PER_SEND } =
    await import("@/services/attachment_limits");

  if (
    !attachment ||
    existing.length >= MAX_ATTACHMENTS_PER_SEND ||
    existing.some(
      (file) =>
        file.name === attachment.name &&
        file.size_bytes === attachment.size_bytes,
    )
  ) {
    return outgoing;
  }

  return { ...outgoing, attachments: [...existing, attachment] };
}

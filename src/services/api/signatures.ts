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
import { api_client, type ApiResponse } from "./client";

import { user_facing_error } from "@/utils/user_facing_error";
import { clean_signature_images } from "@/lib/signature_image";
import { decrypt_aes_gcm_with_fallback } from "@/services/crypto/legacy_keks";
import { get_storage_write_crypto_key } from "@/services/crypto/storage_write_key";
import { get_active_translations } from "@/lib/i18n/translations";
import {
  signature_addresses,
  signature_has_address,
} from "@/lib/signature_addresses";

export type SignaturePlacement = "above" | "below";

export interface SignatureFormData {
  name: string;
  content: string;
  is_html?: boolean;
  alias_id?: string | null;
  address_ids?: string[];
  is_default?: boolean;
  placement?: SignaturePlacement | null;
}

export interface Signature {
  id: string;
  encrypted_name: string;
  name_nonce: string;
  encrypted_content: string;
  content_nonce: string;
  is_default: boolean;
  is_html: boolean;
  alias_id: string | null;
  address_ids?: string[];
  placement: number | null;
  created_at: string;
  updated_at: string;
}

export interface DecryptedSignature {
  id: string;
  name: string;
  content: string;
  is_default: boolean;
  is_html: boolean;
  alias_id: string | null;
  address_ids?: string[];
  placement: SignaturePlacement | null;
  created_at: string;
  updated_at: string;
  has_unchanged_images?: boolean;
}

function placement_to_int(
  p: SignaturePlacement | null | undefined,
): number | null {
  if (p === "above") return 1;
  if (p === "below") return 0;

  return null;
}

function placement_from_int(
  p: number | null | undefined,
): SignaturePlacement | null {
  if (p === 1) return "above";
  if (p === 0) return "below";

  return null;
}

export function get_signature_for_alias(
  alias_id: string | null,
  signatures: DecryptedSignature[],
): DecryptedSignature | null {
  if (alias_id) {
    const bound = signatures.find((s) => signature_has_address(s, alias_id));

    if (bound) return bound;
  }

  return signatures.find((s) => s.is_default) || null;
}

export interface ListSignaturesResponse {
  signatures: Signature[];
  total: number;
  supports_address_lists?: boolean;
}

export interface CreateSignatureRequest {
  encrypted_name: string;
  name_nonce: string;
  encrypted_content: string;
  content_nonce: string;
  is_default: boolean;
  is_html: boolean;
  alias_id?: string | null;
  address_ids?: string[];
  placement?: number | null;
}

export interface CreateSignatureResponse {
  id: string;
  success: boolean;
  created_at: string;
}

export interface UpdateSignatureRequest {
  encrypted_name?: string;
  name_nonce?: string;
  encrypted_content?: string;
  content_nonce?: string;
  is_html?: boolean;
  alias_id?: string | null;
  address_ids?: string[];
  is_default?: boolean;
  placement?: number | null;
}

export interface UpdateSignatureResponse {
  success: boolean;
  updated_at: string;
}

export interface DeleteSignatureResponse {
  success: boolean;
}

export interface SetDefaultResponse {
  success: boolean;
}

function array_to_base64(array: Uint8Array): string {
  let binary = "";

  for (let i = 0; i < array.length; i++) {
    binary += String.fromCharCode(array[i]);
  }

  return btoa(binary);
}

function base64_to_array(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);

  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  return bytes;
}

async function get_encryption_key(): Promise<CryptoKey> {
  const key = await get_storage_write_crypto_key();

  if (!key) {
    throw new Error(
      get_active_translations().errors.encryption_keys_unavailable,
    );
  }

  return key;
}

async function encrypt_string(
  plaintext: string,
): Promise<{ encrypted: string; nonce: string }> {
  const key = await get_encryption_key();
  const encoder = new TextEncoder();
  const data = encoder.encode(plaintext);
  const nonce = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: nonce },
    key,
    data,
  );

  return {
    encrypted: array_to_base64(new Uint8Array(ciphertext)),
    nonce: array_to_base64(nonce),
  };
}

async function decrypt_string(
  encrypted: string,
  nonce: string,
): Promise<string> {
  const key = await get_encryption_key();
  const ciphertext = base64_to_array(encrypted);
  const iv = base64_to_array(nonce);
  const decrypted = await decrypt_aes_gcm_with_fallback(key, ciphertext, iv);
  const decoder = new TextDecoder();

  return decoder.decode(decrypted);
}

export async function decrypt_signature(
  signature: Signature,
): Promise<DecryptedSignature> {
  const [name, content] = await Promise.all([
    decrypt_string(signature.encrypted_name, signature.name_nonce),
    decrypt_string(signature.encrypted_content, signature.content_nonce),
  ]);
  const images = signature.is_html
    ? await clean_signature_images(content)
    : { html: content, all_cleaned: true };

  return {
    id: signature.id,
    name,
    content: images.html,
    is_default:
      signature.is_default &&
      (signature.address_ids !== undefined || !signature.alias_id),
    is_html: signature.is_html,
    alias_id: signature.alias_id ?? null,
    address_ids: signature_addresses(signature),
    placement: placement_from_int(signature.placement),
    created_at: signature.created_at,
    updated_at: signature.updated_at,
    ...(images.all_cleaned ? {} : { has_unchanged_images: true }),
  };
}

export async function decrypt_signatures(
  signatures: Signature[],
): Promise<DecryptedSignature[]> {
  const results = await Promise.allSettled(signatures.map(decrypt_signature));

  return results
    .filter(
      (r): r is PromiseFulfilledResult<DecryptedSignature> =>
        r.status === "fulfilled",
    )
    .map((r) => r.value);
}

export async function list_signatures(): Promise<
  ApiResponse<{
    signatures: DecryptedSignature[];
    total: number;
    supports_address_lists: boolean;
  }>
> {
  const response = await api_client.get<ListSignaturesResponse>(
    "/mail/v1/signatures",
  );

  if (response.error || !response.data) {
    return {
      error: response.error || get_active_translations().errors.load_failed,
    };
  }

  try {
    const decrypted = await decrypt_signatures(response.data.signatures);

    return {
      data: {
        signatures: decrypted,
        total: response.data.total,
        supports_address_lists: response.data.supports_address_lists === true,
      },
    };
  } catch (err) {
    return {
      error: user_facing_error(
        err,
        get_active_translations().errors.load_failed,
      ),
    };
  }
}

export async function get_signature(
  signature_id: string,
): Promise<ApiResponse<DecryptedSignature>> {
  const response = await api_client.get<Signature>(
    `/mail/v1/signatures/${signature_id}`,
  );

  if (response.error || !response.data) {
    return {
      error: response.error || get_active_translations().errors.load_failed,
    };
  }

  try {
    const decrypted = await decrypt_signature(response.data);

    return { data: decrypted };
  } catch (err) {
    return {
      error: user_facing_error(
        err,
        get_active_translations().errors.load_failed,
      ),
    };
  }
}

export async function get_default_signature(): Promise<
  ApiResponse<DecryptedSignature | null>
> {
  const response = await api_client.get<Signature | null>(
    "/mail/v1/signatures/default",
  );

  if (response.error) {
    return { error: response.error };
  }

  if (!response.data) {
    return { data: null };
  }

  try {
    const decrypted = await decrypt_signature(response.data);

    return { data: decrypted };
  } catch (err) {
    return {
      error: user_facing_error(
        err,
        get_active_translations().errors.load_failed,
      ),
    };
  }
}

export async function create_signature(
  data: SignatureFormData,
  is_default: boolean = false,
): Promise<ApiResponse<CreateSignatureResponse>> {
  try {
    const [encrypted_name, encrypted_content] = await Promise.all([
      encrypt_string(data.name),
      encrypt_string(data.content),
    ]);

    const request: CreateSignatureRequest = {
      encrypted_name: encrypted_name.encrypted,
      name_nonce: encrypted_name.nonce,
      encrypted_content: encrypted_content.encrypted,
      content_nonce: encrypted_content.nonce,
      is_default,
      is_html: data.is_html ?? false,
      alias_id: data.alias_id ?? null,
      placement: placement_to_int(data.placement),
      ...(data.address_ids ? { address_ids: data.address_ids } : {}),
    };

    return api_client.post<CreateSignatureResponse>(
      "/mail/v1/signatures",
      request,
    );
  } catch (err) {
    return {
      error: user_facing_error(
        err,
        get_active_translations().common.save_failed,
      ),
    };
  }
}

export async function update_signature(
  signature_id: string,
  data: Partial<SignatureFormData>,
): Promise<ApiResponse<UpdateSignatureResponse>> {
  try {
    const request: UpdateSignatureRequest = {};

    if (data.name !== undefined) {
      const encrypted = await encrypt_string(data.name);

      request.encrypted_name = encrypted.encrypted;
      request.name_nonce = encrypted.nonce;
    }

    if (data.content !== undefined) {
      const encrypted = await encrypt_string(data.content);

      request.encrypted_content = encrypted.encrypted;
      request.content_nonce = encrypted.nonce;
    }

    if (data.is_html !== undefined) {
      request.is_html = data.is_html;
    }

    if (data.alias_id !== undefined) {
      request.alias_id = data.alias_id;
    }

    if (data.address_ids !== undefined) {
      request.address_ids = data.address_ids;
    }

    if (data.is_default) {
      request.is_default = true;
    }

    if (data.placement !== undefined) {
      request.placement = placement_to_int(data.placement);
    }

    return api_client.put<UpdateSignatureResponse>(
      `/mail/v1/signatures/${signature_id}`,
      request,
    );
  } catch (err) {
    return {
      error: user_facing_error(
        err,
        get_active_translations().common.save_failed,
      ),
    };
  }
}

export async function delete_signature(
  signature_id: string,
): Promise<ApiResponse<DeleteSignatureResponse>> {
  return api_client.delete<DeleteSignatureResponse>(
    `/mail/v1/signatures/${signature_id}`,
  );
}

export async function set_default_signature(
  signature_id: string,
): Promise<ApiResponse<SetDefaultResponse>> {
  return api_client.patch<SetDefaultResponse>(
    `/mail/v1/signatures/${signature_id}/default`,
    {},
  );
}

export async function get_signatures_count(): Promise<
  ApiResponse<{ count: number }>
> {
  return api_client.get<{ count: number }>("/mail/v1/signatures/count");
}

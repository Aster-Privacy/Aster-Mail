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
import type { ContactFormData } from "@/types/contacts";
import { array_to_base64 } from "./base64";
import { contact_token_input } from "@/utils/contact_identity";

export interface ContactRekeyPayload {
  id: string;
  encrypted_data: string;
  data_nonce: string;
  contact_token: string;
  data_version?: number;
  integrity_hash?: string;
  name_search_token?: string;
  email_search_token?: string;
  company_search_token?: string;
}

async function sign(key: CryptoKey, value: string): Promise<string> {
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value));

  return array_to_base64(new Uint8Array(signature));
}

export async function build_contact_rekey(
  id: string,
  data_version: number,
  ciphertext: ArrayBuffer,
  nonce: Uint8Array,
  contact: ContactFormData,
  hmac: CryptoKey,
  search: CryptoKey,
): Promise<ContactRekeyPayload> {
  if (!Number.isSafeInteger(data_version) || data_version < 1 || data_version > 1000) {
    throw new Error("Invalid contact version");
  }

  const encrypted_data = array_to_base64(new Uint8Array(ciphertext));
  const data_nonce = array_to_base64(nonce);
  const { first_name, last_name, emails, company } = contact;
  const name = first_name + " " + last_name;
  const contact_token = await sign(hmac, contact_token_input(contact));
  const integrity_hash = await sign(hmac, [encrypted_data, data_nonce, data_version].join(":"));
  const result: ContactRekeyPayload = {
    id, encrypted_data, data_nonce, contact_token, data_version, integrity_hash,
  };

  if (name.trim()) result.name_search_token = await sign(search, name.toLowerCase().trim());
  if (emails[0]) result.email_search_token = await sign(search, emails[0].toLowerCase().trim());
  if (company) result.company_search_token = await sign(search, company.toLowerCase().trim());

  return result;
}

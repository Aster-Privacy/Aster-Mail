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
import type {} from "../key_manager";
import type {} from "@/services/api/signatures";
import type {} from "@/services/api/templates";
import type {} from "@/services/api/blocked_senders";
import type {} from "@/services/api/allowed_senders";
import { array_to_base64, base64_to_array } from "../base64";
import {
  type ReEncryptedAlias,
  type ReEncryptedContact,
  type ReEncryptedPin,
  type ReEncryptedAliasContact,
  type ReEncryptedDestination,
  type ReEncryptedDirectory,
  type ReEncryptedDomainAddress,
} from "../reencrypt_shared";
import {
  held_own_address_check,
  open_resealed_or_legacy,
  reseal_write,
  encrypt_resealed_field,
} from "../reseal_mark";

import {
  derive_hmac_key,
  import_aes_key,
  re_encrypt_field,
} from "./key_helpers";

import { list_aliases } from "@/services/api/aliases";
import { account_row_aad, open_account_record, rotate_account_record } from "../account_row_field";
import { api_client } from "@/services/api/client";
import { build_contact_rekey } from "../contact_rekey";
import { parse_contact_payload } from "@/services/api/contact_payload";
import { list_contacts } from "@/services/api/contacts";
import { list_alias_pins } from "@/services/api/alias_pins";
import { list_alias_contacts } from "@/services/api/alias_contacts";
import { list_alias_destinations } from "@/services/api/alias_destinations";
import { list_alias_directories } from "@/services/api/alias_directories";
import { list_domains, list_domain_addresses } from "@/services/api/domains";
import {
  type RekeyRow,
  type StepResult,
  result_of_status,
  send_rekey_rows,
  worst_result,
} from "./rekey_rows";

type OptionalField = { encrypted: string; nonce: string } | null;

async function move_optional_field(
  encrypted: string,
  nonce: string,
  old_aes: CryptoKey,
  new_aes: CryptoKey,
): Promise<OptionalField> {
  return re_encrypt_field(encrypted, nonce, old_aes, new_aes).catch(() => null);
}

function owner_check(owner_id: string | null | undefined): () => boolean {
  return () => !owner_id || api_client.get_expected_user_id() === owner_id;
}

export async function re_encrypt_aliases_contacts(
  old_raw: Uint8Array,
  new_raw: Uint8Array,
  owner_id?: string | null,
): Promise<StepResult> {
  const results: StepResult[] = [];
  const [old_aes, new_aes, new_alias_hmac, new_contacts_hmac, new_contacts_search] =
    await Promise.all([
      import_aes_key(old_raw, ["decrypt"]),
      import_aes_key(new_raw, ["encrypt"]),
      derive_hmac_key(new_raw, "astermail-alias-hmac-v1"),
      derive_hmac_key(new_raw, "contacts-hmac-v2"),
      derive_hmac_key(new_raw, "contacts-search-v2"),
    ]);
  const held = await held_own_address_check();

  const re_encrypted_aliases: ReEncryptedAlias[] = [];
  let alias_offset = 0;

  while (true) {
    const resp = await list_aliases({ limit: 100, offset: alias_offset });

    if (resp.error || !resp.data) {
      results.push(result_of_status(resp.status));
      break;
    }

    for (const alias of resp.data.aliases) {
      if (!alias.encrypted_local_part || !alias.local_part_nonce) continue;

      try {
        const lp_ct = base64_to_array(alias.encrypted_local_part);
        const lp_iv = base64_to_array(alias.local_part_nonce);
        const opened = await open_account_record(
          old_aes, lp_iv, lp_ct,
          owner_id ? account_row_aad(owner_id, alias.id, "local_part") : undefined,
        );
        const local_part = new TextDecoder().decode(opened.plaintext);
        const full_address = `${local_part.toLowerCase().replace(/\./g, "")}@${alias.domain}`;
        const own_before = held(`${local_part}@${alias.domain}`);
        const { nonce: new_lp_iv, ciphertext: new_lp_ct } =
          await rotate_account_record(new_aes, opened, !own_before);

        const addr_sig = await crypto.subtle.sign(
          "HMAC",
          new_alias_hmac,
          new TextEncoder().encode(full_address),
        );

        const entry: ReEncryptedAlias = {
          id: alias.id,
          encrypted_local_part: array_to_base64(new Uint8Array(new_lp_ct)),
          local_part_nonce: array_to_base64(new_lp_iv),
          alias_address_hash: array_to_base64(new Uint8Array(addr_sig)),
        };

        if (alias.encrypted_display_name && alias.display_name_nonce) {
          const display = await open_account_record(
            old_aes,
            base64_to_array(alias.display_name_nonce),
            base64_to_array(alias.encrypted_display_name),
            owner_id ? account_row_aad(owner_id, alias.id, "display_name") : undefined,
          ).catch(() => null);

          if (display) {
            const rotated = await rotate_account_record(new_aes, display);

            entry.encrypted_display_name = array_to_base64(new Uint8Array(rotated.ciphertext));
            entry.display_name_nonce = array_to_base64(rotated.nonce);
          }
        }

        if (alias.encrypted_note && alias.note_nonce) {
          const moved = await move_optional_field(
            alias.encrypted_note,
            alias.note_nonce,
            old_aes,
            new_aes,
          );

          if (moved) {
            entry.encrypted_note = moved.encrypted;
            entry.note_nonce = moved.nonce;
          }
        }

        if (alias.encrypted_websites && alias.websites_nonce) {
          const moved = await move_optional_field(
            alias.encrypted_websites,
            alias.websites_nonce,
            old_aes,
            new_aes,
          );

          if (moved) {
            entry.encrypted_websites = moved.encrypted;
            entry.websites_nonce = moved.nonce;
          }
        }

        re_encrypted_aliases.push(entry);
      } catch {
        continue;
      }
    }

    if (!resp.data.has_more) break;

    alias_offset += resp.data.aliases.length;
  }

  const re_encrypted_contacts: ReEncryptedContact[] = [];
  let contact_cursor: string | undefined;

  while (true) {
    const params: { limit: number; cursor?: string } = { limit: 100 };

    if (contact_cursor) params.cursor = contact_cursor;

    const resp = await list_contacts(params);

    if (resp.error || !resp.data) {
      results.push(result_of_status(resp.status));
      break;
    }

    for (const contact of resp.data.items) {
      try {
        const ct = base64_to_array(contact.encrypted_data);
        const iv = base64_to_array(contact.data_nonce);
        const opened = await open_account_record(
          old_aes, iv, ct,
          owner_id ? account_row_aad(owner_id, contact.id, "data") : undefined,
        );
        const { nonce: new_ct_iv, ciphertext: new_ct } =
          await rotate_account_record(new_aes, opened);
        const parsed = parse_contact_payload(new TextDecoder().decode(opened.plaintext));
        re_encrypted_contacts.push(await build_contact_rekey(
          contact.id, contact.data_version, new_ct, new_ct_iv, parsed,
          new_contacts_hmac, new_contacts_search,
        ));
      } catch {
        continue;
      }
    }

    if (!resp.data.has_more || !resp.data.next_cursor) break;

    contact_cursor = resp.data.next_cursor;
  }

  const rows: RekeyRow[] = [
    ...re_encrypted_aliases.map((row): RekeyRow => ({
      list: "re_encrypted_aliases",
      row,
    })),
    ...re_encrypted_contacts.map((row): RekeyRow => ({
      list: "re_encrypted_contacts",
      row,
    })),
  ];

  results.push(await send_rekey_rows(rows, owner_check(owner_id)));

  return worst_result(results);
}

export async function re_encrypt_alias_sub_items_recovery(
  old_raw: Uint8Array,
  new_raw: Uint8Array,
  owner_id?: string | null,
): Promise<StepResult> {
  const results: StepResult[] = [];
  const note = (resp: { error?: string; status?: number }): void => {
    if (resp.error) results.push(result_of_status(resp.status));
  };
  const [old_aes, new_aes, new_domain_hmac] = await Promise.all([
    import_aes_key(old_raw, ["decrypt"]),
    import_aes_key(new_raw, ["encrypt"]),
    derive_hmac_key(new_raw, "astermail-domain-address-hmac-v1"),
  ]);

  const re_encrypted_pins: ReEncryptedPin[] = [];
  const re_encrypted_alias_contacts: ReEncryptedAliasContact[] = [];
  const re_encrypted_destinations: ReEncryptedDestination[] = [];
  const re_encrypted_directories: ReEncryptedDirectory[] = [];
  const re_encrypted_domain_addresses: ReEncryptedDomainAddress[] = [];

  let alias_offset = 0;

  while (true) {
    const resp = await list_aliases({ limit: 100, offset: alias_offset });

    if (resp.error || !resp.data) {
      results.push(result_of_status(resp.status));
      break;
    }

    for (const alias of resp.data.aliases) {
      if (!alias.encrypted_local_part || !alias.local_part_nonce) continue;

      const [pins_resp, contacts_resp, destinations_resp] = await Promise.all([
        list_alias_pins(alias.id),
        list_alias_contacts(alias.id),
        list_alias_destinations(alias.id),
      ]);

      [pins_resp, contacts_resp, destinations_resp].forEach(note);

      if (!pins_resp.error && pins_resp.data) {
        for (const pin of pins_resp.data.pins) {
          if (!pin.encrypted_sender || !pin.sender_nonce) continue;

          try {
            const { encrypted, nonce } = await re_encrypt_field(
              pin.encrypted_sender,
              pin.sender_nonce,
              old_aes,
              new_aes,
            );

            re_encrypted_pins.push({
              id: pin.id,
              encrypted_sender: encrypted,
              sender_nonce: nonce,
            });
          } catch {
            continue;
          }
        }
      }

      if (!contacts_resp.error && contacts_resp.data) {
        for (const c of contacts_resp.data.contacts) {
          if (!c.encrypted_contact || !c.contact_nonce) continue;

          try {
            const { encrypted, nonce } = await re_encrypt_field(
              c.encrypted_contact,
              c.contact_nonce,
              old_aes,
              new_aes,
            );

            re_encrypted_alias_contacts.push({
              id: c.id,
              encrypted_contact: encrypted,
              contact_nonce: nonce,
            });
          } catch {
            continue;
          }
        }
      }

      if (!destinations_resp.error && destinations_resp.data) {
        for (const dest of destinations_resp.data.destinations) {
          if (!dest.encrypted_destination || !dest.destination_nonce) continue;

          try {
            const { encrypted, nonce } = await re_encrypt_field(
              dest.encrypted_destination,
              dest.destination_nonce,
              old_aes,
              new_aes,
            );

            re_encrypted_destinations.push({
              id: dest.id,
              encrypted_destination: encrypted,
              destination_nonce: nonce,
            });
          } catch {
            continue;
          }
        }
      }
    }

    if (!resp.data.has_more) break;

    alias_offset += resp.data.aliases.length;
  }

  const dirs_resp = await list_alias_directories();

  note(dirs_resp);

  if (!dirs_resp.error && dirs_resp.data) {
    for (const dir of dirs_resp.data.directories) {
      if (!dir.encrypted_label || !dir.label_nonce) continue;

      try {
        const { encrypted, nonce } = await re_encrypt_field(
          dir.encrypted_label,
          dir.label_nonce,
          old_aes,
          new_aes,
        );

        re_encrypted_directories.push({
          id: dir.id,
          encrypted_label: encrypted,
          label_nonce: nonce,
        });
      } catch {
        continue;
      }
    }
  }

  const domains_resp = await list_domains();

  note(domains_resp);
  let held: ((address: string) => boolean) | null = null;

  if (!domains_resp.error && domains_resp.data) {
    for (const domain of domains_resp.data.domains) {
      const addrs_resp = await list_domain_addresses(domain.id);

      note(addrs_resp);

      if (addrs_resp.error || !addrs_resp.data) continue;

      for (const address of addrs_resp.data.addresses) {
        try {
          const lp_iv = base64_to_array(address.local_part_nonce);
          const lp_pt = new Uint8Array(
            await open_resealed_or_legacy(
              old_aes, lp_iv,
              base64_to_array(address.encrypted_local_part),
            ),
          );
          const local_part = new TextDecoder().decode(lp_pt);
          const full_address = `${local_part.toLowerCase().replace(/\./g, "")}@${domain.domain_name.toLowerCase()}`;

          held ??= await held_own_address_check();
          const own_before = held(`${local_part}@${domain.domain_name}`);
          const { nonce: new_lp_iv, params } = await reseal_write(new_aes, lp_pt, !own_before);
          const new_lp_ct = await encrypt_resealed_field(
            params,
            new_aes,
            lp_pt,
          );
          const hash_sig = await crypto.subtle.sign(
            "HMAC",
            new_domain_hmac,
            new TextEncoder().encode(full_address),
          );

          const entry: ReEncryptedDomainAddress = {
            id: address.id,
            encrypted_local_part: array_to_base64(new Uint8Array(new_lp_ct)),
            local_part_nonce: array_to_base64(new_lp_iv),
            local_part_hash: array_to_base64(new Uint8Array(hash_sig)),
          };

          if (address.encrypted_display_name && address.display_name_nonce) {
            const moved = await move_optional_field(
              address.encrypted_display_name,
              address.display_name_nonce,
              old_aes,
              new_aes,
            );

            entry.encrypted_display_name =
              moved?.encrypted ?? address.encrypted_display_name;
            entry.display_name_nonce =
              moved?.nonce ?? address.display_name_nonce;
          }

          if (address.encrypted_note && address.note_nonce) {
            const moved = await move_optional_field(
              address.encrypted_note,
              address.note_nonce,
              old_aes,
              new_aes,
            );

            if (moved) {
              entry.encrypted_note = moved.encrypted;
              entry.note_nonce = moved.nonce;
            }
          }

          if (address.encrypted_websites && address.websites_nonce) {
            const moved = await move_optional_field(
              address.encrypted_websites,
              address.websites_nonce,
              old_aes,
              new_aes,
            );

            if (moved) {
              entry.encrypted_websites = moved.encrypted;
              entry.websites_nonce = moved.nonce;
            }
          }

          re_encrypted_domain_addresses.push(entry);
        } catch {
          continue;
        }
      }
    }
  }

  const rows: RekeyRow[] = [
    ...re_encrypted_pins.map((row): RekeyRow => ({
      list: "re_encrypted_pins",
      row,
    })),
    ...re_encrypted_alias_contacts.map((row): RekeyRow => ({
      list: "re_encrypted_alias_contacts",
      row,
    })),
    ...re_encrypted_destinations.map((row): RekeyRow => ({
      list: "re_encrypted_destinations",
      row,
    })),
    ...re_encrypted_directories.map((row): RekeyRow => ({
      list: "re_encrypted_directories",
      row,
    })),
    ...re_encrypted_domain_addresses.map((row): RekeyRow => ({
      list: "re_encrypted_domain_addresses",
      row,
    })),
  ];

  results.push(await send_rekey_rows(rows, owner_check(owner_id)));

  return worst_result(results);
}

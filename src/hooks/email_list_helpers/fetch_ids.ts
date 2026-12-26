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
import type {
  InboxEmail,
  DecryptedEnvelope,
  MailItemMetadata,
} from "@/types/email";

import { decrypt_envelope } from "./decrypt";
import { decrypt_list_item_cached } from "./decrypt_cache";
import { mail_to_email_safe } from "./mapping";

import { list_mail_items } from "@/services/api/mail";
import { map_sync_in_chunks } from "@/lib/scheduling";
import { capture_session_owner } from "@/services/crypto/ratchet_session_owner";
import { decrypt_mail_metadata } from "@/services/crypto/mail_metadata";
import { type FormatOptions } from "@/utils/date_format";
import { decrypt_body_text_with_bundle } from "@/utils/email_crypto";
import {
  is_pending_decrypt_body,
  RATCHET_PENDING_SENTINEL,
} from "@/utils/undecryptable_body";
import {
  is_decrypt_pending,
  note_decrypt_ready,
} from "@/services/crypto/decrypt_readiness";
import { settle_bundle_subject } from "@/services/crypto/sealed_message_fields";
import { apply_flag_intents } from "@/services/read_intent";

const MAP_CHUNK_SIZE = 25;
const SLOW_ROW_GRACE_MS = 1000;

interface OpenedRow {
  envelope: DecryptedEnvelope;
  metadata: MailItemMetadata | null;
}

const opened_rows = new Map<string, OpenedRow>();

function settle_page_rows<T>(
  tasks: Promise<T>[],
  on_slow: (index: number) => T,
  on_late: (index: number) => void,
): Promise<PromiseSettledResult<T>[]> {
  const quorum = Math.ceil(tasks.length / 2);

  return new Promise((resolve) => {
    const settled = new Map<number, PromiseSettledResult<T>>();
    let grace: ReturnType<typeof setTimeout> | null = null;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      if (grace) clearTimeout(grace);
      resolve(
        tasks.map(
          (_, index) =>
            settled.get(index) ?? {
              status: "fulfilled",
              value: on_slow(index),
            },
        ),
      );
    };
    const record = (index: number, result: PromiseSettledResult<T>) => {
      if (finished) {
        if (result.status === "fulfilled") on_late(index);

        return;
      }
      settled.set(index, result);
      if (settled.size === tasks.length) {
        finish();
      } else if (settled.size >= quorum && !grace) {
        grace = setTimeout(finish, SLOW_ROW_GRACE_MS);
      }
    };

    if (tasks.length === 0) finish();
    tasks.forEach((task, index) => {
      task.then(
        (value) => record(index, { status: "fulfilled", value }),
        (reason: unknown) => record(index, { status: "rejected", reason }),
      );
    });
  });
}

export interface FetchByIdsResult {
  emails: InboxEmail[];
  missing_ids: string[];
  unrenderable_ids: string[];
  request_ok: boolean;
}

export async function fetch_mail_by_ids_reconciled(
  ids: string[],
  format_options: FormatOptions,
  user_email = "",
): Promise<FetchByIdsResult> {
  if (ids.length === 0) {
    return {
      emails: [],
      missing_ids: [],
      unrenderable_ids: [],
      request_ok: true,
    };
  }

  const owner = await capture_session_owner();
  const fetched_at = Date.now();
  const response = await list_mail_items({ ids });

  if (!response.data) {
    return {
      emails: [],
      missing_ids: [],
      unrenderable_ids: [],
      request_ok: false,
    };
  }

  const server_ids = new Set(response.data.items.map((item) => item.id));
  const missing_ids = ids.filter((id) => !server_ids.has(id));

  const items = response.data.items;
  const known_metadata = new Map<string, MailItemMetadata | null>();
  const results = await settle_page_rows(
    items.map(async (item) => {
      const { envelope, metadata, body_summary } =
        await decrypt_list_item_cached(item, user_email, async () => {
          let cacheable = true;
          const has_metadata = !!(
            item.encrypted_metadata && item.metadata_nonce
          );

          let envelope: DecryptedEnvelope | null = null;
          let metadata: MailItemMetadata | null = null;

          try {
            [envelope, metadata] = await Promise.all([
              decrypt_envelope(
                item.encrypted_envelope,
                item.envelope_nonce,
                item.id,
              ),
              has_metadata
                ? decrypt_mail_metadata(
                    item.encrypted_metadata!,
                    item.metadata_nonce!,
                    item.metadata_version,
                  ).then((opened) => {
                    known_metadata.set(item.id, opened);

                    return opened;
                  })
                : Promise.resolve(null),
            ]);
          } catch {
            envelope = null;
            metadata = null;
          }

          if (envelope?.body_text) {
            opened_rows.set(item.id, {
              envelope: { ...envelope, body_text: RATCHET_PENDING_SENTINEL },
              metadata,
            });
            try {
              const bundle = await decrypt_body_text_with_bundle(
                envelope.body_text,
                user_email,
                envelope.from?.email || "",
                item.id,
                item.created_at,
                owner,
              );

              envelope.body_text = bundle.body;
              settle_bundle_subject(envelope, bundle);
              if (
                bundle.pgp_undecrypted ||
                is_pending_decrypt_body(bundle.body)
              ) {
                cacheable = false;
              }
            } catch {
              envelope.body_text = "";
              cacheable = false;
            } finally {
              opened_rows.delete(item.id);
            }
          }

          return { envelope, metadata, cacheable };
        });

      return {
        item,
        envelope,
        metadata,
        body_summary,
        decrypt_pending: !envelope && is_decrypt_pending(item.id),
      };
    }),
    (index) => {
      const id = items[index].id;
      const opened = opened_rows.get(id);

      return {
        item: items[index],
        envelope: opened ? { ...opened.envelope } : null,
        metadata: opened?.metadata ?? known_metadata.get(id) ?? null,
        body_summary: undefined,
        decrypt_pending: true,
      };
    },
    (index) => note_decrypt_ready([items[index].id]),
  );

  const decrypted = results.flatMap((result) =>
    result.status === "fulfilled" ? [result.value] : [],
  );
  const mapped = await map_sync_in_chunks(
    decrypted,
    ({ item, envelope, metadata, body_summary, decrypt_pending }) =>
      mail_to_email_safe(item, envelope, metadata, format_options, {
        body_summary,
        decrypt_pending,
      }),
    MAP_CHUNK_SIZE,
  );
  const by_id = new Map<string, InboxEmail>();

  for (const email of mapped) {
    if (email) by_id.set(email.id, email);
  }

  const emails = ids
    .map((id) => by_id.get(id))
    .filter((email): email is InboxEmail => email !== undefined);

  const unrenderable_ids = ids.filter(
    (id) => server_ids.has(id) && !by_id.has(id),
  );

  return {
    emails: apply_flag_intents(emails, fetched_at),
    missing_ids,
    unrenderable_ids,
    request_ok: true,
  };
}

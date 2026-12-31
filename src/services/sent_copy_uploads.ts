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
import type { Attachment } from "@/components/compose/compose_shared_core";

import {
  create_attachment,
  list_attachments,
  type CreateAttachmentRequest,
} from "./api/attachments";
import { request_cache } from "./api/request_cache";
import { encrypt_attachments_for_send } from "./crypto/attachment_crypto";
import { resolve_current_user } from "./current_identity";

import { emit_mail_soft_refresh } from "@/hooks/mail_events";
import { device_traces_erased } from "@/lib/device_erase_latch";
import { get_active_translations } from "@/lib/i18n/translations";
import { release_on_version_change } from "@/lib/idb_release";
import { ignore_error } from "@/lib/ignore_error";

export const SENT_COPY_UPLOAD_DB_NAME = "astermail_sent_copy_uploads";

const STORE_NAME = "uploads";
const LOCK_PREFIX = "astermail_sent_copy_upload_";
const ATTEMPTS_PER_RUN = 3;
const RETRY_DELAY_MS = 200;
const MAX_FAILED_RUNS = 20;
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
const WARNING_DURATION_MS = 10_000;
const REJECTED_SERVER_CODES = [
  "STORAGE_QUOTA_EXCEEDED",
  "PAYLOAD_TOO_LARGE",
  "PLAN_LIMIT_EXCEEDED",
];

interface SentCopyUpload {
  mail_item_id: string;
  account_id: string;
  created_at: number;
  failed_runs: number;
  files: CreateAttachmentRequest[];
}

type RunOutcome = "done" | "retry" | "gone" | "rejected";

const active_uploads = new Set<string>();
const warned_uploads = new Set<string>();

function open_db(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(SENT_COPY_UPLOAD_DB_NAME, 1);

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () =>
      resolve(release_on_version_change(request.result));
    request.onerror = () => reject(request.error);
  });
}

async function run_on_store<T>(
  mode: IDBTransactionMode,
  operate: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const db = await open_db();

  try {
    return await new Promise<T>((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, mode);
      const request = operate(transaction.objectStore(STORE_NAME));

      transaction.oncomplete = () => resolve(request.result);
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    });
  } finally {
    db.close();
  }
}

async function save_record(record: SentCopyUpload): Promise<boolean> {
  if (device_traces_erased()) return false;

  try {
    await run_on_store("readwrite", (store) =>
      store.put(record, record.mail_item_id),
    );

    return true;
  } catch (caught) {
    ignore_error("services/sent_copy_uploads:save_record", caught);

    return false;
  }
}

async function delete_record(mail_item_id: string): Promise<void> {
  try {
    await run_on_store("readwrite", (store) => store.delete(mail_item_id));
  } catch (caught) {
    ignore_error("services/sent_copy_uploads:delete_record", caught);
  }
}

async function read_record(
  mail_item_id: string,
): Promise<SentCopyUpload | undefined> {
  return run_on_store<SentCopyUpload | undefined>("readonly", (store) =>
    store.get(mail_item_id),
  );
}

async function record_ids(): Promise<string[]> {
  const keys = await run_on_store("readonly", (store) => store.getAllKeys());

  return keys.filter((key): key is string => typeof key === "string");
}

async function with_upload_lock(
  mail_item_id: string,
  task: () => Promise<void>,
): Promise<void> {
  if (active_uploads.has(mail_item_id)) return;
  active_uploads.add(mail_item_id);

  try {
    const locks = typeof navigator !== "undefined" ? navigator.locks : null;

    if (!locks) {
      await task();

      return;
    }

    await locks.request(
      `${LOCK_PREFIX}${mail_item_id}`,
      { ifAvailable: true },
      async (lock) => {
        if (lock) await task();
      },
    );
  } finally {
    active_uploads.delete(mail_item_id);
  }
}

async function is_current_account(account_id: string): Promise<boolean> {
  const user = await resolve_current_user({ allow_network: false });

  return user?.id === account_id;
}

async function stored_positions(
  mail_item_id: string,
): Promise<Set<number> | "gone" | null> {
  request_cache.invalidate(`GET:/mail/v1/attachments/by-mail/${mail_item_id}`);

  const response = await list_attachments(mail_item_id);

  if (response.code === "NOT_FOUND") return "gone";
  if (!response.data?.attachments) return null;

  return new Set(response.data.attachments.map((item) => item.seq_num));
}

async function upload_once(
  record: SentCopyUpload,
  check_stored: boolean,
): Promise<RunOutcome> {
  if (!(await is_current_account(record.account_id))) return "retry";

  const stored = check_stored
    ? await stored_positions(record.mail_item_id)
    : new Set<number>();

  if (stored === null) return "retry";
  if (stored === "gone") return "gone";

  for (let position = 0; position < record.files.length; position++) {
    if (stored.has(position)) continue;
    if (!(await is_current_account(record.account_id))) return "retry";

    const response = await create_attachment(
      record.mail_item_id,
      record.files[position],
    );

    if (response.data && !response.error) continue;
    if (response.code === "NOT_FOUND") return "gone";
    if (
      response.code === "VALIDATION_ERROR" ||
      REJECTED_SERVER_CODES.includes(response.server_code ?? "")
    ) {
      return "rejected";
    }

    return "retry";
  }

  return "done";
}

async function upload_with_retry(
  record: SentCopyUpload,
  resumed: boolean,
): Promise<RunOutcome> {
  let outcome: RunOutcome = "retry";

  for (let attempt = 0; attempt < ATTEMPTS_PER_RUN; attempt++) {
    if (attempt > 0) {
      await new Promise((resolve) =>
        setTimeout(resolve, RETRY_DELAY_MS * attempt),
      );
    }

    try {
      outcome = await upload_once(record, resumed || attempt > 0);
    } catch (caught) {
      ignore_error("services/sent_copy_uploads:upload_with_retry", caught);
      outcome = "retry";
    }

    if (outcome !== "retry") break;
  }

  return outcome;
}

async function show_warning(
  message: string,
  kind: "error" | "warning",
): Promise<void> {
  try {
    const { show_toast } = await import("@/components/toast/simple_toast");

    show_toast(message, kind, WARNING_DURATION_MS);
  } catch (caught) {
    ignore_error("services/sent_copy_uploads:show_warning", caught);
  }
}

function warn_failed(): Promise<void> {
  return show_warning(
    get_active_translations().errors.sent_copy_files_failed,
    "error",
  );
}

async function warn_pending(mail_item_id: string): Promise<void> {
  if (warned_uploads.has(mail_item_id)) return;
  warned_uploads.add(mail_item_id);
  await show_warning(
    get_active_translations().errors.sent_copy_files_pending,
    "warning",
  );
}

async function run_upload(
  record: SentCopyUpload,
  resumed: boolean,
  persisted: boolean,
): Promise<void> {
  const outcome = await upload_with_retry(record, resumed);

  if (outcome === "done") {
    await delete_record(record.mail_item_id);
    emit_mail_soft_refresh();

    return;
  }

  if (outcome === "gone") {
    await delete_record(record.mail_item_id);

    return;
  }

  const failed_runs = record.failed_runs + 1;
  const give_up =
    outcome === "rejected" ||
    !persisted ||
    failed_runs >= MAX_FAILED_RUNS ||
    Date.now() - record.created_at > MAX_AGE_MS;

  if (give_up) {
    await delete_record(record.mail_item_id);
    await warn_failed();

    return;
  }

  await save_record({ ...record, failed_runs });
  await warn_pending(record.mail_item_id);
}

export async function prepare_sent_copy(
  attachments: Attachment[],
  session_keys: Uint8Array[] | null = null,
): Promise<CreateAttachmentRequest[] | null> {
  try {
    const encrypted = await encrypt_attachments_for_send(
      attachments,
      undefined,
      false,
      {},
      null,
      session_keys,
    );

    return encrypted.map((file, position) => ({
      encrypted_data: file.encrypted_data,
      data_nonce: file.data_nonce,
      encrypted_meta: file.sender_encrypted_meta,
      meta_nonce: file.sender_meta_nonce,
      seq_num: position,
    }));
  } catch (caught) {
    ignore_error("services/sent_copy_uploads:prepare_sent_copy", caught);

    return null;
  }
}

export async function save_sent_copy(
  mail_item_id: string,
  files: CreateAttachmentRequest[] | null,
): Promise<void> {
  try {
    const user = await resolve_current_user({ allow_network: false });

    if (!files || !user?.id) {
      await warn_failed();

      return;
    }

    const record: SentCopyUpload = {
      mail_item_id,
      account_id: user.id,
      created_at: Date.now(),
      failed_runs: 0,
      files,
    };

    await with_upload_lock(mail_item_id, async () => {
      const persisted = await save_record(record);

      await run_upload(record, false, persisted);
    });
  } catch (caught) {
    ignore_error("services/sent_copy_uploads:save_sent_copy", caught);
    await warn_failed();
  }
}

export async function resume_sent_copy_uploads(): Promise<void> {
  try {
    for (const mail_item_id of await record_ids()) {
      await with_upload_lock(mail_item_id, async () => {
        const record = await read_record(mail_item_id);

        if (!record || !(await is_current_account(record.account_id))) return;

        await run_upload(record, true, true);
      });
    }
  } catch (caught) {
    ignore_error("services/sent_copy_uploads:resume", caught);
  }
}

export async function forget_sent_copy_uploads(
  account_id: string,
): Promise<void> {
  try {
    for (const mail_item_id of await record_ids()) {
      const record = await read_record(mail_item_id);

      if (record?.account_id === account_id) await delete_record(mail_item_id);
    }
  } catch (caught) {
    ignore_error("services/sent_copy_uploads:forget", caught);
  }
}

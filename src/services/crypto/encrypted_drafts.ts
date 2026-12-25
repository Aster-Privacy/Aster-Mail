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
import type { EncryptedVault } from "./key_manager";

import { user_facing_error } from "@/utils/user_facing_error";
import { HASH_ALG } from "@/services/crypto/constants";
import {
  create_draft,
  update_draft,
  delete_draft,
  type DraftContent,
  type DraftAttachmentData,
  type DraftType,
} from "@/services/api/multi_drafts";
import { emit_drafts_changed, emit_draft_updated } from "@/hooks/mail_events";
import { get_active_translations } from "@/lib/i18n/translations";
import { register_open_draft_check } from "@/services/draft_activity";
import { live_account_id, owner_is_live } from "@/services/compose_owner";
import {
  HELD_DRAFT_ID_PREFIX,
  forget_held_compose,
  keep_held_compose,
} from "@/services/held_compose_store";
import { settle_saved_draft_options } from "@/services/draft_options_record";
import {
  carried_draft_fields,
  draft_option_kinds,
  read_draft_send_options,
  type DraftOptionKinds,
  type DraftSendOptions,
} from "@/services/draft_send_options";
import { base64_to_array } from "@/services/crypto/base64";
import { ignore_error } from "@/lib/ignore_error";

export const HELD_DRAFT_PREFIX = HELD_DRAFT_ID_PREFIX;

export function held_draft_key(context_id: string): string {
  return `${HELD_DRAFT_PREFIX}${context_id}`;
}

function draft_attachment_buffer(data_base64: string): ArrayBuffer {
  const bytes = base64_to_array(data_base64);

  return bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength,
  ) as ArrayBuffer;
}

export interface DraftData extends DraftSendOptions {
  to_recipients: string[];
  cc_recipients: string[];
  bcc_recipients: string[];
  subject: string;
  message: string;
  from_email?: string;
  attachments?: DraftAttachmentData[];
  is_plain_text?: boolean;
}

export class DraftServiceError extends Error {
  constructor(
    message: string,
    public readonly cause?: Error,
  ) {
    super(message);
    this.name = "DraftServiceError";
  }
}

export class DraftConflictError extends DraftServiceError {
  constructor() {
    super("Draft version conflict occurred");
    this.name = "DraftConflictError";
  }
}

interface DraftContext {
  id: string | null;
  version: number;
  draft_type: DraftType;
  reply_to_id?: string;
  forward_from_id?: string;
  pending_save: Promise<void> | null;
  save_seq: number;
  last_content_hash: string | null;
  is_deleted: boolean;
  owner?: string;
  account_id: string | null;
  known_options: DraftOptionKinds;
}

export interface SaveResult {
  success: boolean;
  id?: string;
  version?: number;
  error?: string;
  held?: boolean;
}

interface HeldSave {
  account_id: string;
  data: DraftData;
  id: string | null;
  version: number;
  draft_type: DraftType;
  reply_to_id?: string;
  forward_from_id?: string;
}

class AccountNotLiveError extends Error {
  constructor() {
    super("Draft account is not active");
    this.name = "AccountNotLiveError";
  }
}

const DEFAULT_VERSION = 1;

function generate_context_id(): string {
  const bytes = new Uint8Array(8);

  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  return `ctx_${hex}`;
}

async function compute_content_hash(data: DraftData): Promise<string> {
  const content_string = JSON.stringify({
    to: data.to_recipients,
    cc: data.cc_recipients,
    bcc: data.bcc_recipients,
    subject: data.subject,
    message: data.message,
    from: data.from_email || "",
    att: (data.attachments || []).map((a) => a.id).sort(),
    plain: data.is_plain_text === true,
    ...read_draft_send_options(data),
  });
  const encoder = new TextEncoder();
  const data_buffer = encoder.encode(content_string);
  const hash_buffer = await crypto.subtle.digest(HASH_ALG, data_buffer);
  const hash_array = Array.from(new Uint8Array(hash_buffer));

  return hash_array.map((b) => b.toString(16).padStart(2, "0")).join("");
}

class DraftManager {
  private contexts: Map<string, DraftContext> = new Map();
  private held_saves: Map<string, HeldSave> = new Map();

  create_context(
    draft_type: DraftType = "new",
    reply_to_id?: string,
    forward_from_id?: string,
    account_id: string | null = live_account_id(),
  ): string {
    const context_id = generate_context_id();

    this.contexts.set(context_id, {
      id: null,
      version: DEFAULT_VERSION,
      draft_type,
      reply_to_id,
      forward_from_id,
      pending_save: null,
      save_seq: 0,
      last_content_hash: null,
      is_deleted: false,
      account_id,
      known_options: draft_option_kinds({}),
    });

    return context_id;
  }

  load_context(
    draft_id: string,
    version: number,
    draft_type: DraftType = "new",
    reply_to_id?: string,
    forward_from_id?: string,
    account_id: string | null = live_account_id(),
    options: DraftSendOptions = {},
  ): string {
    const context_id = generate_context_id();

    this.contexts.set(context_id, {
      id: draft_id,
      version,
      draft_type,
      reply_to_id,
      forward_from_id,
      pending_save: null,
      save_seq: 0,
      last_content_hash: null,
      is_deleted: false,
      account_id,
      known_options: draft_option_kinds(options),
    });

    return context_id;
  }

  get_context(context_id: string): DraftContext | undefined {
    return this.contexts.get(context_id);
  }

  get_context_account(context_id: string): string | null {
    return this.contexts.get(context_id)?.account_id ?? null;
  }

  has_held_save(context_id: string): boolean {
    return this.held_saves.has(context_id);
  }

  held_save_count(): number {
    return this.held_saves.size;
  }

  held_save_count_for(account_id: string): number {
    let count = 0;

    for (const held of this.held_saves.values()) {
      if (held.account_id === account_id) count++;
    }

    return count;
  }

  private forget_held(context_id: string): void {
    const held = this.held_saves.get(context_id);

    this.held_saves.delete(context_id);
    if (!held) return;

    forget_held_compose(held.account_id, held_draft_key(context_id)).catch(
      (caught) => ignore_error("services/encrypted_drafts:forget_held", caught),
    );
  }

  private keep_held(context_id: string, held: HeldSave): void {
    const { data } = held;
    const key = held_draft_key(context_id);

    keep_held_compose(held.account_id, {
      id: key,
      pending: {
        id: key,
        to: data.to_recipients,
        cc: data.cc_recipients,
        bcc: data.bcc_recipients,
        subject: data.subject,
        body: data.message,
        sender_email: data.from_email,
        scheduled_time: Date.now(),
        total_seconds: 0,
        is_restored: false,
        owner_account_id: held.account_id,
      },
      payload: {
        to: data.to_recipients,
        cc: data.cc_recipients,
        bcc: data.bcc_recipients,
        subject: data.subject,
        body: data.message,
        sender_email: data.from_email,
        draft_type: held.draft_type,
        reply_to_id: held.reply_to_id,
        forward_from_id: held.forward_from_id,
        draft_id: held.id ?? undefined,
        draft_version: held.id ? held.version : undefined,
        is_plain_text: data.is_plain_text,
        expires_at: data.message_expires_at,
        expiry_password: data.message_password,
        ...carried_draft_fields(data),
        restore_verbatim: true,
        attachments: data.attachments?.map((attachment) => ({
          id: attachment.id,
          name: attachment.name,
          size: attachment.size,
          size_bytes: attachment.size_bytes,
          mime_type: attachment.mime_type,
          content_id: attachment.content_id,
          data: draft_attachment_buffer(attachment.data_base64),
        })),
      },
    }).catch((caught) =>
      ignore_error("services/encrypted_drafts:keep_held", caught),
    );
  }

  private hold_save(
    context_id: string,
    context: DraftContext,
    data: DraftData,
  ): SaveResult {
    if (!context.account_id) {
      return {
        success: false,
        error: get_active_translations().common.draft_account_unknown,
      };
    }

    const held: HeldSave = {
      account_id: context.account_id,
      data,
      id: context.id,
      version: context.version,
      draft_type: context.draft_type,
      reply_to_id: context.reply_to_id,
      forward_from_id: context.forward_from_id,
    };

    this.held_saves.set(context_id, held);
    this.keep_held(context_id, held);

    return {
      success: false,
      held: true,
      error: get_active_translations().common.draft_held_for_account,
    };
  }

  async release_held_saves(vault: EncryptedVault): Promise<number> {
    let released = 0;

    for (const [context_id, held] of Array.from(this.held_saves.entries())) {
      if (live_account_id() !== held.account_id) continue;
      if (this.held_saves.get(context_id) !== held) continue;

      const existing = this.contexts.get(context_id);

      if (existing?.is_deleted) {
        this.forget_held(context_id);
        continue;
      }

      this.held_saves.delete(context_id);

      if (existing) {
        const result = await this.save_draft(context_id, held.data, vault);

        if (this.settle_release(context_id, held, result)) released++;
        continue;
      }

      const temp_id = held.id
        ? this.load_context(
            held.id,
            held.version,
            held.draft_type,
            held.reply_to_id,
            held.forward_from_id,
            held.account_id,
          )
        : this.create_context(
            held.draft_type,
            held.reply_to_id,
            held.forward_from_id,
            held.account_id,
          );
      const result = await this.save_draft(temp_id, held.data, vault);

      this.contexts.delete(temp_id);
      if (this.held_saves.has(temp_id)) this.forget_held(temp_id);
      if (this.settle_release(context_id, held, result)) released++;
    }

    return released;
  }

  private settle_release(
    context_id: string,
    held: HeldSave,
    result: SaveResult,
  ): boolean {
    if (result.success) {
      if (!this.held_saves.has(context_id)) {
        forget_held_compose(held.account_id, held_draft_key(context_id)).catch(
          (caught) =>
            ignore_error("services/encrypted_drafts:settle_release", caught),
        );
      }

      return true;
    }

    if (!this.held_saves.has(context_id)) {
      this.held_saves.set(context_id, held);
    }

    return false;
  }

  drop_account_holds(account_id: string): void {
    for (const [context_id, held] of Array.from(this.held_saves.entries())) {
      if (held.account_id === account_id) this.held_saves.delete(context_id);
    }
  }

  set_context_owner(context_id: string, owner: string): void {
    const context = this.contexts.get(context_id);

    if (context) {
      context.owner = owner;
    }
  }

  has_open_draft(draft_id: string): boolean {
    for (const context of this.contexts.values()) {
      if (context.id === draft_id && !context.is_deleted) return true;
    }

    return false;
  }

  find_draft_owner(draft_id: string): string | undefined {
    for (const context of this.contexts.values()) {
      if (context.id === draft_id && !context.is_deleted && context.owner) {
        return context.owner;
      }
    }

    return undefined;
  }

  async await_pending_save(context_id: string): Promise<void> {
    const context = this.contexts.get(context_id);

    if (!context?.pending_save) {
      return;
    }

    try {
      await context.pending_save;
    } catch (e) {
      if (import.meta.env.DEV) console.error(e);
    }
  }

  async await_all_pending_saves(): Promise<void> {
    const pending = Array.from(this.contexts.values())
      .map((context) => context.pending_save)
      .filter((save): save is Promise<void> => save !== null);

    await Promise.all(pending.map((save) => save.catch(() => undefined)));
  }

  drop_queued_saves(context_id: string): void {
    const context = this.contexts.get(context_id);

    if (context) {
      context.save_seq++;
    }
    this.forget_held(context_id);
  }

  async save_draft(
    context_id: string,
    data: DraftData,
    vault: EncryptedVault,
  ): Promise<SaveResult> {
    const context = this.contexts.get(context_id);

    if (!context) {
      return { success: false, error: "Draft context not found" };
    }

    if (context.is_deleted) {
      return { success: false, error: "Draft was deleted" };
    }

    if (!owner_is_live(context.account_id)) {
      return this.hold_save(context_id, context, data);
    }

    if (!context.account_id) {
      context.account_id = live_account_id();
    }

    const ensure_owner_live = (): void => {
      if (!owner_is_live(context.account_id)) {
        throw new AccountNotLiveError();
      }
    };

    const held_before = this.held_saves.get(context_id);
    const previous_save = context.pending_save;
    const save_seq = ++context.save_seq;

    const save_promise = (async (): Promise<void> => {
      if (previous_save) {
        await previous_save.catch(() => undefined);

        if (context.save_seq !== save_seq) {
          return;
        }
      }

      if (context.is_deleted) {
        return;
      }

      const content_hash = await compute_content_hash(data);

      if (context.last_content_hash === content_hash) {
        return;
      }

      const content: DraftContent = {
        to_recipients: data.to_recipients,
        cc_recipients: data.cc_recipients,
        bcc_recipients: data.bcc_recipients,
        subject: data.subject,
        message: data.message,
        from_email: data.from_email || undefined,
        attachments:
          data.attachments && data.attachments.length > 0
            ? data.attachments
            : undefined,
        is_plain_text: data.is_plain_text === true ? true : undefined,
        ...read_draft_send_options(data),
      };
      const previous_id = context.id;
      const settle_options = () => {
        if (!context.id) return;

        const saved = draft_option_kinds(content);

        void settle_saved_draft_options({
          draft_id: context.id,
          previous_id,
          known: context.known_options,
          saved,
          owner: context.account_id,
        });
        context.known_options = saved;
      };

      if (context.is_deleted) {
        return;
      }

      if (context.id) {
        ensure_owner_live();
        const response = await update_draft(
          context.id,
          content,
          context.version,
          vault,
          context.draft_type,
          context.reply_to_id,
          context.forward_from_id,
          undefined,
          context.account_id,
        );

        if (response.owner_refused) throw new AccountNotLiveError();

        if (context.is_deleted) {
          return;
        }

        if (response.code === "CONFLICT" || response.code === "NOT_FOUND") {
          if (
            response.code === "CONFLICT" &&
            response.data?.version !== undefined
          ) {
            context.version = response.data.version;

            if (context.is_deleted) {
              return;
            }

            ensure_owner_live();
            const retry_response = await update_draft(
              context.id,
              content,
              context.version,
              vault,
              context.draft_type,
              context.reply_to_id,
              context.forward_from_id,
              undefined,
              context.account_id,
            );

            if (retry_response.owner_refused) throw new AccountNotLiveError();

            if (context.is_deleted) {
              return;
            }

            if (!retry_response.data) {
              throw new DraftServiceError(
                retry_response.error ??
                  get_active_translations().common.save_failed,
              );
            }

            context.version = retry_response.data.version;
            settle_options();
            context.last_content_hash = content_hash;
            emit_draft_updated({
              id: context.id,
              version: retry_response.data.version,
              to_recipients: content.to_recipients,
              cc_recipients: content.cc_recipients,
              bcc_recipients: content.bcc_recipients,
              subject: content.subject,
              message: content.message,
              attachments: content.attachments ?? [],
              is_plain_text: content.is_plain_text,
              ...read_draft_send_options(content),
            });

            return;
          }

          ensure_owner_live();
          const new_response = await create_draft(
            content,
            vault,
            context.draft_type,
            context.reply_to_id,
            context.forward_from_id,
            undefined,
            context.account_id,
          );

          if (new_response.owner_refused) throw new AccountNotLiveError();

          if (context.is_deleted) {
            if (new_response.data) {
              delete_draft(new_response.data.id).catch((error: unknown) => {
                if (import.meta.env.DEV) console.error(error);
              });
            }

            return;
          }

          if (!new_response.data) {
            throw new DraftServiceError(
              new_response.error ??
                get_active_translations().common.save_failed,
            );
          }

          context.id = new_response.data.id;
          context.version = new_response.data.version;
          settle_options();
          context.last_content_hash = content_hash;
          emit_drafts_changed();

          return;
        }

        if (response.data) {
          context.version = response.data.version;
          settle_options();
          context.last_content_hash = content_hash;
          emit_draft_updated({
            id: context.id,
            version: response.data.version,
            to_recipients: content.to_recipients,
            cc_recipients: content.cc_recipients,
            bcc_recipients: content.bcc_recipients,
            subject: content.subject,
            message: content.message,
            attachments: content.attachments ?? [],
            is_plain_text: content.is_plain_text,
            ...read_draft_send_options(content),
          });
        } else if (response.error) {
          throw new DraftServiceError(response.error);
        }
      } else {
        ensure_owner_live();
        const response = await create_draft(
          content,
          vault,
          context.draft_type,
          context.reply_to_id,
          context.forward_from_id,
          undefined,
          context.account_id,
        );

        if (response.owner_refused) throw new AccountNotLiveError();

        if (context.is_deleted) {
          if (response.data) {
            delete_draft(response.data.id).catch((error: unknown) => {
              if (import.meta.env.DEV) console.error(error);
            });
          }

          return;
        }

        if (response.data) {
          context.id = response.data.id;
          context.version = response.data.version;
          settle_options();
          context.last_content_hash = content_hash;
          emit_drafts_changed();
        } else {
          throw new DraftServiceError(
            response.error ?? "Failed to create draft",
          );
        }
      }
    })();

    context.pending_save = save_promise;

    try {
      await save_promise;

      if (held_before && this.held_saves.get(context_id) === held_before) {
        this.forget_held(context_id);
      }

      return {
        success: true,
        id: context.id ?? undefined,
        version: context.version,
      };
    } catch (error) {
      if (error instanceof AccountNotLiveError) {
        return this.hold_save(context_id, context, data);
      }

      return {
        success: false,
        error: user_facing_error(error, "Failed to save draft"),
      };
    } finally {
      if (context.save_seq === save_seq) {
        context.pending_save = null;
      }
    }
  }

  async delete_draft(context_id: string): Promise<boolean> {
    const context = this.contexts.get(context_id);

    this.forget_held(context_id);

    if (!context) {
      return true;
    }

    context.is_deleted = true;

    if (context.pending_save) {
      await context.pending_save.catch(() => undefined);
    }

    if (!context.id) {
      return true;
    }

    const draft_id = context.id;
    const previous_version = context.version;
    const previous_hash = context.last_content_hash;

    context.id = null;
    context.version = DEFAULT_VERSION;
    context.last_content_hash = null;

    const restore = () => {
      context.is_deleted = false;
      context.id = draft_id;
      context.version = previous_version;
      context.last_content_hash = previous_hash;
    };

    try {
      const response = await delete_draft(draft_id);
      const deleted = response.data?.success ?? false;

      if (!deleted) restore();
      emit_drafts_changed();

      return deleted;
    } catch {
      restore();
      emit_drafts_changed();

      return false;
    }
  }

  revive_context(context_id: string): void {
    const context = this.contexts.get(context_id);

    if (context && !context.id) {
      context.is_deleted = false;
    }
  }

  clear_context(context_id: string): void {
    this.contexts.delete(context_id);
  }

  clear_all_contexts(): void {
    this.contexts.clear();
    this.held_saves.clear();
  }

  get_draft_id(context_id: string): string | null {
    return this.contexts.get(context_id)?.id ?? null;
  }
}

export const draft_manager = new DraftManager();

register_open_draft_check((draft_id) => draft_manager.has_open_draft(draft_id));

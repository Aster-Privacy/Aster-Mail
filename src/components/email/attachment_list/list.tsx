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
import type { PendingSendAttachment } from "@/services/pending_send_attachments";

import {
  useState,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
import { AnimatePresence } from "framer-motion";
import { PaperClipIcon } from "@heroicons/react/24/solid";

import { AttachmentCard, AttachmentGrid } from "./card";
import { AttachmentCardSkeleton } from "./icons";
import { PendingAttachmentList } from "./pending_list";
import { ImagePreviewModal } from "./preview_modal";
import {
  AttachmentListProps,
  DecryptedAttachmentInfo,
  PREVIEW_READY_TIMEOUT_MS,
  build_cards_from_cached_meta,
} from "./types";

import { use_preferences } from "@/contexts/preferences_context";
import { use_auth } from "@/contexts/auth/use_auth_hook";
import { EncryptionInfoDropdown } from "@/components/common/encryption_info_dropdown";
import { show_toast } from "@/components/toast/simple_toast";
import { use_i18n } from "@/lib/i18n/context";
import { use_should_reduce_motion } from "@/provider";
import {
  list_attachments,
  batch_attachment_meta,
  type AttachmentMetaItem,
} from "@/services/api/attachments";
import {
  decrypt_attachment_meta,
  decrypt_attachment_data,
  download_decrypted_attachment,
} from "@/services/crypto/attachment_crypto";
import { get_cached_attachment_meta } from "@/services/attachment_meta_cache";
import { stored_attachment_encryption } from "./encryption_state";
import { listed_attachment_rows } from "@/services/crypto/inbound_attachment_keys";
import {
  has_sent_file_list,
  is_off_sent_file_list,
} from "@/services/crypto/sent_file_list";
import { is_sent_file_row } from "@/services/crypto/sent_file_rows";
import { use_changed_file_warning } from "@/hooks/use_changed_file_warning";
import { is_unverified_attachment } from "@/services/crypto/unverified_attachment";
import { attachment_row_key } from "@/lib/attachment_row_owner";
import { without_pgp_mime_placeholders } from "@/lib/pgp_mime_placeholders";
import { use_attachment_keys_version } from "@/hooks/use_attachment_keys_version";
import {
  attachment_preview_slot,
  fetch_attachment_bytes,
  get_cached_preview_url,
  set_cached_preview_url,
} from "@/services/attachment_preview_cache";
import {
  is_previewable_image,
  is_previewable_pdf,
  is_pdf_content_type,
  build_previewable_image_blob,
} from "@/lib/attachment_utils";
import { PdfPreviewModal } from "@/components/email/pdf_preview_modal";
import { LoadFailedNotice } from "@/components/settings/load_failed_notice";
import { use_delayed_flag } from "@/hooks/use_delayed_flag";
import { VIEWER_AUTO_RETRY_DELAYS_MS } from "@/services/load_deadline";
import { ignore_error } from "@/lib/ignore_error";
import { format_bytes } from "@/lib/utils";
import { without_body_inline_images } from "@/lib/cid_resolver";
import { UNDO_SEND_PREVIEW_ID } from "@/components/email/email_viewer_types";
import { sniff_pdf } from "@/lib/secure_view_attachment_preview";
import {
  AttachmentTemporarilyUnavailableError,
  attachment_error_key,
  fetch_attachment_for_download,
} from "@/utils/attachment_download";
import { get_pending_send_attachments } from "@/services/pending_send_attachments";
import {
  get_shown_decrypted_mime_attachments,
  mime_attachment_bytes,
  retain_decrypted_mime_attachments,
  subscribe_decrypted_mime_attachments,
} from "@/services/decrypted_mime_attachments";

import {
  is_locked_attachment_error,
  show_locked_attachment_notice,
} from "@/utils/locked_attachment_notice";
import {
  note_attachment_opened,
  note_locked_attachment,
} from "@/services/locked_attachment_store";

function changed_file_key(att: DecryptedAttachmentInfo): string {
  return `${attachment_row_key(att)}:${att.meta_nonce}:${att.encrypted_meta}`;
}

const UNKNOWN_COUNT_LOADING_DELAY_MS = 400;

const UNAVAILABLE_TOAST_MS = 8000;

function use_decrypted_mime_files(
  mail_item_id: string,
  content_tag: string | undefined,
  inline_refs: AttachmentListProps["inline_refs"],
): PendingSendAttachment[] {
  useEffect(
    () =>
      content_tag ? retain_decrypted_mime_attachments(mail_item_id) : undefined,
    [mail_item_id, content_tag],
  );

  const parts = useSyncExternalStore(subscribe_decrypted_mime_attachments, () =>
    get_shown_decrypted_mime_attachments(mail_item_id, content_tag),
  );

  return useMemo(
    () =>
      without_body_inline_images(parts, inline_refs).map((part, index) => ({
        id: `${mail_item_id}:mime:${index}`,
        filename: part.filename,
        content_type: part.content_type,
        size_bytes: part.data.byteLength,
        data: mime_attachment_bytes(part),
      })),
    [parts, inline_refs, mail_item_id],
  );
}

export function AttachmentList(
  props: AttachmentListProps,
): React.ReactElement | null {
  const { mail_item_id } = props;
  const decrypted_files = use_decrypted_mime_files(
    mail_item_id,
    props.decrypted_content_tag,
    props.inline_refs,
  );
  const kept_ref = useRef<{
    mail_item_id: string;
    files: PendingSendAttachment[];
  } | null>(null);
  const stored = get_pending_send_attachments(mail_item_id);

  if (stored && stored.length > 0) {
    kept_ref.current = { mail_item_id, files: stored };
  } else if (
    mail_item_id === UNDO_SEND_PREVIEW_ID ||
    kept_ref.current?.mail_item_id !== mail_item_id
  ) {
    kept_ref.current = null;
  }

  const files = kept_ref.current?.files;

  if (files && files.length > 0) {
    return <PendingAttachmentList files={files} mail_item_id={mail_item_id} />;
  }

  if (decrypted_files.length > 0) {
    return (
      <PendingAttachmentList
        files={decrypted_files}
        mail_item_id={mail_item_id}
      />
    );
  }

  return <ServerAttachmentList {...props} />;
}

function ServerAttachmentList({
  mail_item_id,
  envelope_source,
  is_external = false,
  has_recipient_key = false,
  is_received = false,
  e2e_verified = false,
  sent_encryption_scope,
  is_local = false,
  is_unopened = false,
  hint_attachment_count = 0,
  inline_refs,
  decrypted_content_tag,
}: AttachmentListProps): React.ReactElement | null {
  const { t } = use_i18n();

  const keys_version = use_attachment_keys_version(mail_item_id);
  const { preferences } = use_preferences();
  const account_id = use_auth().user?.id ?? null;
  const account_id_ref = useRef(account_id);

  account_id_ref.current = account_id;
  const reduce_motion = use_should_reduce_motion();
  const [attachments, set_attachments] = useState<DecryptedAttachmentInfo[]>(
    () => {
      if (is_local || preferences.low_network_mode) return [];

      const cached = get_cached_attachment_meta(mail_item_id);

      return cached
        ? build_cards_from_cached_meta(
            listed_attachment_rows(cached, mail_item_id),
            t("common.encrypted_attachment"),
          )
        : [];
    },
  );
  const [loading, set_loading] = useState(
    () =>
      !preferences.low_network_mode &&
      !is_local &&
      get_cached_attachment_meta(mail_item_id) === null,
  );
  const [user_expanded, set_user_expanded] = useState(false);
  const [downloading, set_downloading] = useState<string | null>(null);
  const [preview_state, set_preview_state] = useState<{
    type: "image" | "pdf";
    src: string;
    filename: string;
    att: DecryptedAttachmentInfo;
  } | null>(null);
  const [preparing, set_preparing] = useState(
    () => !preferences.low_network_mode && !is_local,
  );
  const [load_failed, set_load_failed] = useState(false);
  const [reload_token, set_reload_token] = useState(0);
  const auto_retry_ref = useRef(0);
  const is_awaiting_list =
    attachments.length === 0 && (loading || preparing);
  const show_unknown_loading = use_delayed_flag(
    loading && attachments.length === 0 && hint_attachment_count === 0,
    UNKNOWN_COUNT_LOADING_DELAY_MS,
    0,
  );
  const [locked_pdf_ids, set_locked_pdf_ids] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  const bytes_fetch_ref = useRef<Promise<
    Map<string, { encrypted_data: string; data_nonce: string }>
  > | null>(null);
  const pdf_attempted_ref = useRef<Set<string>>(new Set());
  const [prepared_version, set_prepared_version] = useState(keys_version);

  if (prepared_version !== keys_version) {
    set_prepared_version(keys_version);
    set_attachments((prev) =>
      listed_attachment_rows(prev, mail_item_id).map((a) => ({
        ...a,
        preview_url: undefined,
      })),
    );
    set_preview_state(null);
    set_locked_pdf_ids(new Set());
    set_preparing(true);
  }

  const decrypt_image_previews = useCallback(
    async (
      infos: DecryptedAttachmentInfo[],
      is_cancelled: () => boolean,
    ): Promise<void> => {
      await Promise.all(
        infos.map(async (info) => {
          if (!is_previewable_image(info.content_type)) return;

          const slot = attachment_preview_slot(info);

          if (get_cached_preview_url(slot)) return;
          if (!info.encrypted_data) return;

          try {
            const meta = await decrypt_attachment_meta(
              info.encrypted_meta,
              info.meta_nonce,
              info.mail_item_id,
              info.seq_num,
            );

            if (!(await is_sent_file_row(mail_item_id, info, meta))) return;

            const data = await decrypt_attachment_data(
              info.encrypted_data,
              info.data_nonce,
              meta.session_key,
              info.mail_item_id,
              info.seq_num,
              meta.data_version,
            );

            if (attachment_preview_slot(info) !== slot) return;

            const blob = build_previewable_image_blob(data, info.content_type);
            const url = set_cached_preview_url(slot, URL.createObjectURL(blob));

            if (is_cancelled()) return;

            set_attachments((prev) =>
              prev.map((a) =>
                attachment_row_key(a) === attachment_row_key(info) &&
                !a.preview_url
                  ? { ...a, preview_url: url }
                  : a,
              ),
            );
          } catch {
            /* preview generation failed */
          }
        }),
      );
    },
    [mail_item_id],
  );

  const generate_pdf_thumbnails = useCallback(
    async (
      infos: DecryptedAttachmentInfo[],
      is_cancelled: () => boolean,
    ): Promise<void> => {
      const attempted = pdf_attempted_ref.current;
      const pdf_atts = infos.filter(
        (a) =>
          is_previewable_pdf(a.content_type, a.filename) &&
          !a.preview_url &&
          !get_cached_preview_url(attachment_preview_slot(a)) &&
          a.encrypted_data &&
          !attempted.has(attachment_row_key(a)),
      );

      if (pdf_atts.length === 0) return;

      let render_pdf_thumbnail: (typeof import("@/lib/pdf_utils"))["render_pdf_thumbnail"];
      let is_pdf_password_error: (typeof import("@/lib/pdf_utils"))["is_pdf_password_error"];

      try {
        const pdf_mod = await import("@/lib/pdf_utils");

        if (!pdf_mod.can_render_pdf_thumbnails()) return;

        render_pdf_thumbnail = pdf_mod.render_pdf_thumbnail;
        is_pdf_password_error = pdf_mod.is_pdf_password_error;
      } catch {
        return;
      }

      for (const att of pdf_atts) {
        if (is_cancelled()) return;

        const slot = attachment_preview_slot(att);
        const row_key = attachment_row_key(att);
        const is_stale = () =>
          is_cancelled() || attachment_preview_slot(att) !== slot;

        attempted.add(row_key);

        try {
          const meta = await decrypt_attachment_meta(
            att.encrypted_meta,
            att.meta_nonce,
            att.mail_item_id,
            att.seq_num,
          );

          if (!(await is_sent_file_row(mail_item_id, att, meta))) continue;

          const data = await decrypt_attachment_data(
            att.encrypted_data,
            att.data_nonce,
            meta.session_key,
            att.mail_item_id,
            att.seq_num,
            meta.data_version,
          );

          const thumbnail_promise = render_pdf_thumbnail(data, 480, 960);
          let timed_out = false;
          const timeout_promise = new Promise<never>((_, reject) =>
            setTimeout(() => {
              timed_out = true;
              reject(new Error("timeout"));
            }, 8000),
          );

          thumbnail_promise
            .then((late_url) => {
              if (timed_out || is_stale()) URL.revokeObjectURL(late_url);
            })
            .catch((caught) =>
              ignore_error(
                "components/email/attachment_list/list:AttachmentList",
                caught,
              ),
            );

          const raw_url = await Promise.race([
            thumbnail_promise,
            timeout_promise,
          ]);

          if (is_stale()) {
            attempted.delete(row_key);

            return;
          }

          const url = set_cached_preview_url(slot, raw_url);

          set_attachments((prev) =>
            prev.map((a) =>
              attachment_row_key(a) === row_key
                ? { ...a, preview_url: url }
                : a,
            ),
          );
        } catch (caught) {
          if (is_stale()) {
            attempted.delete(row_key);
          } else if (is_pdf_password_error(caught)) {
            set_locked_pdf_ids((prev) =>
              prev.has(row_key) ? prev : new Set(prev).add(row_key),
            );
          }
        }
      }
    },
    [mail_item_id],
  );

  const ensure_attachment_bytes = useCallback(
    async (att: DecryptedAttachmentInfo): Promise<DecryptedAttachmentInfo> => {
      if (att.encrypted_data) return att;

      const pending = bytes_fetch_ref.current;

      if (pending) {
        const byte_map = await pending;
        const bytes = byte_map.get(attachment_row_key(att));

        if (bytes?.encrypted_data) return { ...att, ...bytes };
      }

      const file = await fetch_attachment_for_download(
        att.id,
        att.mail_item_id,
        att.seq_num,
      );

      return {
        ...att,
        encrypted_data: file.encrypted_data,
        data_nonce: file.data_nonce,
      };
    },
    [],
  );

  useEffect(() => {
    return () => {
      auto_retry_ref.current = 0;
      set_attachments([]);
      set_preparing(true);
    };
  }, [mail_item_id]);

  useEffect(() => {
    if (preferences.low_network_mode && !user_expanded) return;

    let cancelled = false;
    const is_cancelled = () => cancelled;
    let retry_timer: ReturnType<typeof setTimeout> | undefined;
    const handle_load_failure = () => {
      const delay = VIEWER_AUTO_RETRY_DELAYS_MS[auto_retry_ref.current];

      if (delay === undefined) {
        set_load_failed(true);
        set_loading(false);
        set_preparing(false);

        return;
      }

      auto_retry_ref.current += 1;
      set_loading(true);
      retry_timer = setTimeout(
        () => set_reload_token((token) => token + 1),
        delay,
      );
    };

    bytes_fetch_ref.current = null;
    pdf_attempted_ref.current = new Set();

    async function build_info(
      att: Pick<
        AttachmentMetaItem,
        | "id"
        | "mail_item_id"
        | "seq_num"
        | "size_bytes"
        | "encrypted_meta"
        | "meta_nonce"
      >,
      encrypted_data: string,
      data_nonce: string,
    ): Promise<DecryptedAttachmentInfo | null> {
      const [row] = listed_attachment_rows([att], mail_item_id);

      if (!row) return null;

      const slot = attachment_preview_slot(row);

      try {
        const meta = await decrypt_attachment_meta(
          row.encrypted_meta,
          row.meta_nonce,
          row.mail_item_id,
          row.seq_num,
        );

        return {
          id: row.id,
          mail_item_id: row.mail_item_id,
          seq_num: row.seq_num,
          filename: meta.filename,
          content_type: meta.content_type,
          size_bytes: row.size_bytes,
          encrypted_data,
          data_nonce,
          encrypted_meta: row.encrypted_meta,
          meta_nonce: row.meta_nonce,
          preview_url: get_cached_preview_url(slot),
          content_id: meta.content_id,
        };
      } catch (error) {
        if (import.meta.env.DEV) console.error(error);
        if (is_locked_attachment_error(error)) {
          note_locked_attachment(account_id_ref.current, row.id);
        }

        return {
          id: row.id,
          mail_item_id: row.mail_item_id,
          seq_num: row.seq_num,
          filename: t("common.encrypted_attachment"),
          content_type: "application/octet-stream",
          size_bytes: row.size_bytes,
          encrypted_data,
          data_nonce,
          encrypted_meta: row.encrypted_meta,
          meta_nonce: row.meta_nonce,
          preview_url: get_cached_preview_url(slot),
        };
      }
    }

    async function prepare_previews(list: DecryptedAttachmentInfo[]) {
      if (is_unopened) {
        if (!cancelled) set_preparing(false);

        return;
      }

      const work = Promise.all([
        decrypt_image_previews(list, is_cancelled),
        generate_pdf_thumbnails(list, is_cancelled),
      ]);
      const cap = new Promise<void>((resolve) =>
        setTimeout(resolve, PREVIEW_READY_TIMEOUT_MS),
      );

      await Promise.race([work, cap]);

      if (!cancelled) set_preparing(false);
    }

    async function hydrate_bytes(
      cards: DecryptedAttachmentInfo[],
    ): Promise<DecryptedAttachmentInfo[]> {
      const bytes_promise = fetch_attachment_bytes(mail_item_id);

      bytes_fetch_ref.current = bytes_promise;

      const byte_map = await bytes_promise;

      if (cancelled || byte_map.size === 0) return cards;

      set_attachments((prev) =>
        prev.map((a) => {
          const bytes = byte_map.get(attachment_row_key(a));

          return bytes && !a.encrypted_data ? { ...a, ...bytes } : a;
        }),
      );

      return cards.map((c) => {
        const bytes = byte_map.get(attachment_row_key(c));

        return bytes ? { ...c, ...bytes } : c;
      });
    }

    async function fetch_attachments() {
      if (is_local) {
        set_loading(false);
        set_preparing(false);

        return;
      }

      const cached_meta = get_cached_attachment_meta(mail_item_id);
      const cached_meta_is_trustworthy =
        cached_meta !== null &&
        (cached_meta.length > 0 || hint_attachment_count === 0);

      if (cached_meta && cached_meta_is_trustworthy) {
        const cards = build_cards_from_cached_meta(
          listed_attachment_rows(cached_meta, mail_item_id),
          t("common.encrypted_attachment"),
        );

        set_attachments(cards);
        set_loading(false);

        if (cards.length === 0) {
          set_preparing(false);

          return;
        }

        await prepare_previews(await hydrate_bytes(cards));

        return;
      }

      set_loading(true);

      let meta_items: AttachmentMetaItem[] | null = null;

      try {
        const meta_response = await batch_attachment_meta([mail_item_id]);

        meta_items = meta_response.data
          ? (meta_response.data.items?.[mail_item_id] ?? [])
          : null;
      } catch {
        meta_items = null;
      }

      if (cancelled) return;

      const meta_items_are_trustworthy =
        meta_items !== null &&
        (meta_items.length > 0 || hint_attachment_count === 0);

      if (meta_items && meta_items_are_trustworthy) {
        const cards: DecryptedAttachmentInfo[] = [];

        for (const item of meta_items) {
          const info = await build_info(item, "", "");

          if (info) cards.push(info);
        }

        if (cancelled) return;

        set_attachments(cards);
        set_loading(false);

        if (cards.length === 0) {
          set_preparing(false);

          return;
        }

        await prepare_previews(await hydrate_bytes(cards));

        return;
      }

      let response;

      try {
        response = await list_attachments(mail_item_id);
      } catch {
        if (cancelled) return;

        handle_load_failure();

        return;
      }

      if (cancelled) return;

      if (!response.data) {
        handle_load_failure();

        return;
      }

      if (response.data.attachments.length === 0) {
        set_loading(false);
        set_preparing(false);

        return;
      }

      const decrypted: DecryptedAttachmentInfo[] = [];

      for (const att of response.data.attachments) {
        const info = await build_info(att, att.encrypted_data, att.data_nonce);

        if (info) decrypted.push(info);
      }

      if (cancelled) return;

      set_attachments(decrypted);
      set_loading(false);

      await prepare_previews(decrypted);
    }

    set_load_failed(false);
    fetch_attachments();

    return () => {
      cancelled = true;
      clearTimeout(retry_timer);
    };
  }, [
    mail_item_id,
    t,
    preferences.low_network_mode,
    user_expanded,
    hint_attachment_count,
    reload_token,
    keys_version,
    is_unopened,
    decrypt_image_previews,
    generate_pdf_thumbnails,
  ]);

  useEffect(() => {
    if (is_unopened) return;
    if (loading || preparing || attachments.length === 0) return;
    if (preferences.low_network_mode && !user_expanded) return;

    let cancelled = false;

    generate_pdf_thumbnails(attachments, () => cancelled);

    return () => {
      cancelled = true;
    };
  }, [
    is_unopened,
    loading,
    preparing,
    attachments,
    generate_pdf_thumbnails,
    preferences.low_network_mode,
    user_expanded,
  ]);

  const handle_click_ref = useRef<
    ((att: DecryptedAttachmentInfo) => void) | null
  >(null);

  const show_attachment_error = useCallback(
    (error: unknown, on_retry: () => void, attachment_id: string) => {
      if (is_locked_attachment_error(error)) {
        show_locked_attachment_notice(t, account_id_ref.current, attachment_id);

        return;
      }
      if (error instanceof AttachmentTemporarilyUnavailableError) {
        show_toast(
          t("common.attachment_temporarily_unavailable"),
          "error",
          UNAVAILABLE_TOAST_MS,
          { label: t("common.unavailable_try_again"), on_click: on_retry },
        );

        return;
      }

      show_toast(t(attachment_error_key(error)), "error");
    },
    [t],
  );

  const { confirm_changed_file, changed_file_dialog } =
    use_changed_file_warning();
  const accepted_files_ref = useRef<Map<string, DecryptedAttachmentInfo>>(
    new Map(),
  );
  const changed_preview_url_ref = useRef<string | null>(null);
  const open_request_ref = useRef(0);
  const [changed_files, set_changed_files] = useState<ReadonlySet<string>>(
    () => new Set(),
  );

  const accept_file = useCallback(
    async (
      att: DecryptedAttachmentInfo,
    ): Promise<{ file: DecryptedAttachmentInfo; is_changed: boolean } | null> => {
      if (!has_sent_file_list(mail_item_id)) {
        return { file: att, is_changed: false };
      }

      const key = changed_file_key(att);
      const accepted = accepted_files_ref.current.get(key);

      if (accepted) return { file: accepted, is_changed: true };

      const meta = await decrypt_attachment_meta(
        att.encrypted_meta,
        att.meta_nonce,
        att.mail_item_id,
        att.seq_num,
      );

      if (!is_off_sent_file_list(mail_item_id, att.seq_num, meta.session_key)) {
        return { file: att, is_changed: false };
      }

      const hydrated = await ensure_attachment_bytes(att);

      if (await is_sent_file_row(mail_item_id, hydrated, meta)) {
        return { file: hydrated, is_changed: false };
      }

      set_changed_files((prev) =>
        prev.has(key) ? prev : new Set(prev).add(key),
      );
      open_request_ref.current += 1;
      set_preview_state(null);
      if (!(await confirm_changed_file())) return null;
      accepted_files_ref.current.set(key, hydrated);

      return { file: hydrated, is_changed: true };
    },
    [mail_item_id, ensure_attachment_bytes, confirm_changed_file],
  );

  useEffect(() => {
    if (is_unopened || !has_sent_file_list(mail_item_id)) return;

    let cancelled = false;

    async function find_changed_files() {
      for (const att of attachments) {
        try {
          const meta = await decrypt_attachment_meta(
            att.encrypted_meta,
            att.meta_nonce,
            att.mail_item_id,
            att.seq_num,
          );

          if (cancelled) return;
          if (
            !att.encrypted_data ||
            !is_off_sent_file_list(mail_item_id, att.seq_num, meta.session_key)
          ) {
            continue;
          }
          if (await is_sent_file_row(mail_item_id, att, meta)) continue;
          if (cancelled) return;

          const key = changed_file_key(att);

          set_changed_files((prev) =>
            prev.has(key) ? prev : new Set(prev).add(key),
          );
        } catch (caught) {
          ignore_error(
            "components/email/attachment_list/list:find_changed_files",
            caught,
          );
        }
      }
    }

    void find_changed_files();

    return () => {
      cancelled = true;
    };
  }, [attachments, is_unopened, mail_item_id, sent_encryption_scope]);

  const handle_download = useCallback(
    async (att: DecryptedAttachmentInfo, e?: React.MouseEvent) => {
      if (e) {
        e.stopPropagation();
        e.preventDefault();
      }
      set_downloading(attachment_row_key(att));

      try {
        const accepted = await accept_file(att);

        if (!accepted) return;

        const hydrated = await ensure_attachment_bytes(accepted.file);

        const meta = await decrypt_attachment_meta(
          hydrated.encrypted_meta,
          hydrated.meta_nonce,
          hydrated.mail_item_id,
          hydrated.seq_num,
        );

        const data = await decrypt_attachment_data(
          hydrated.encrypted_data,
          hydrated.data_nonce,
          meta.session_key,
          hydrated.mail_item_id,
          hydrated.seq_num,
          meta.data_version,
        );

        await download_decrypted_attachment(data, meta.filename, meta.content_type);
        note_attachment_opened(account_id_ref.current, att.id);
      } catch (error) {
        if (import.meta.env.DEV) console.error(error);
        show_attachment_error(
          error,
          () => {
            void handle_download(att);
          },
          att.id,
        );
      } finally {
        set_downloading(null);
      }
    },
    [show_attachment_error, accept_file, ensure_attachment_bytes],
  );

  const holds_pdf = useCallback(
    async (att: DecryptedAttachmentInfo): Promise<boolean> => {
      if (is_pdf_content_type(att.content_type)) return true;

      const meta = await decrypt_attachment_meta(
        att.encrypted_meta,
        att.meta_nonce,
        att.mail_item_id,
        att.seq_num,
      );
      const data = await decrypt_attachment_data(
        att.encrypted_data,
        att.data_nonce,
        meta.session_key,
        att.mail_item_id,
        att.seq_num,
        meta.data_version,
      );

      return sniff_pdf(new Uint8Array(data));
    },
    [],
  );

  const release_changed_image = useCallback(() => {
    if (changed_preview_url_ref.current) {
      URL.revokeObjectURL(changed_preview_url_ref.current);
    }
    changed_preview_url_ref.current = null;
  }, []);

  useEffect(() => release_changed_image, [release_changed_image]);

  const show_changed_image = useCallback(
    (att: DecryptedAttachmentInfo, blob: Blob) => {
      release_changed_image();

      const url = URL.createObjectURL(blob);

      changed_preview_url_ref.current = url;
      set_preview_state({
        type: "image",
        src: url,
        filename: att.filename,
        att: { ...att, preview_url: undefined },
      });
    },
    [release_changed_image],
  );

  const open_file = useCallback(
    (att: DecryptedAttachmentInfo, is_changed: boolean) => {
      const request = ++open_request_ref.current;
      const is_latest = () => open_request_ref.current === request;

      if (
        is_previewable_image(att.content_type) &&
        att.preview_url &&
        !is_changed
      ) {
        set_preview_state({
          type: "image",
          src: att.preview_url,
          filename: att.filename,
          att,
        });
      } else if (is_previewable_image(att.content_type)) {
        const slot = attachment_preview_slot(att);

        ensure_attachment_bytes(att)
          .then(async (hydrated) => {
            const meta = await decrypt_attachment_meta(
              hydrated.encrypted_meta,
              hydrated.meta_nonce,
              hydrated.mail_item_id,
              hydrated.seq_num,
            );
            const data = await decrypt_attachment_data(
              hydrated.encrypted_data,
              hydrated.data_nonce,
              meta.session_key,
              hydrated.mail_item_id,
              hydrated.seq_num,
              meta.data_version,
            );

            if (attachment_preview_slot(hydrated) !== slot) return;

            const blob = build_previewable_image_blob(
              data,
              hydrated.content_type,
            );

            if (is_changed) {
              if (is_latest()) show_changed_image(hydrated, blob);

              return;
            }

            const url = set_cached_preview_url(slot, URL.createObjectURL(blob));

            set_attachments((prev) =>
              prev.map((a) =>
                attachment_row_key(a) === attachment_row_key(att) &&
                !a.preview_url
                  ? { ...a, preview_url: url }
                  : a,
              ),
            );
            if (!is_latest()) return;
            set_preview_state({
              type: "image",
              src: url,
              filename: hydrated.filename,
              att: { ...hydrated, preview_url: url },
            });
          })
          .catch((error) => {
            show_attachment_error(
              error,
              () => handle_click_ref.current?.(att),
              att.id,
            );
          });
      } else if (is_previewable_pdf(att.content_type, att.filename)) {
        const slot = attachment_preview_slot(att);

        ensure_attachment_bytes(att)
          .then(async (hydrated) => {
            if (!(await holds_pdf(hydrated))) {
              handle_download(hydrated);

              return;
            }

            if (attachment_preview_slot(hydrated) !== slot) return;
            if (!is_latest()) return;

            set_preview_state({
              type: "pdf",
              src: "",
              filename: hydrated.filename,
              att: hydrated,
            });
          })
          .catch((error) => {
            show_attachment_error(
              error,
              () => handle_click_ref.current?.(att),
              att.id,
            );
          });
      } else {
        handle_download(att);
      }
    },
    [
      handle_download,
      ensure_attachment_bytes,
      show_attachment_error,
      holds_pdf,
      show_changed_image,
    ],
  );

  const handle_click = useCallback(
    (att: DecryptedAttachmentInfo) => {
      if (!has_sent_file_list(mail_item_id)) {
        open_file(att, false);

        return;
      }

      accept_file(att)
        .then((accepted) => {
          if (accepted) open_file(accepted.file, accepted.is_changed);
        })
        .catch((error) => {
          show_attachment_error(
            error,
            () => handle_click_ref.current?.(att),
            att.id,
          );
        });
    },
    [mail_item_id, open_file, accept_file, show_attachment_error],
  );

  useEffect(() => {
    handle_click_ref.current = handle_click;
  }, [handle_click]);

  const unverified_desc = (
    att: DecryptedAttachmentInfo,
  ): string | undefined => {
    if (changed_files.has(changed_file_key(att))) {
      return t("common.changed_file_desc");
    }

    return is_unverified_attachment(att, envelope_source)
      ? t("common.file_unverified_desc")
      : undefined;
  };

  const shown_attachments = useMemo(() => {
    const listed = decrypted_content_tag
      ? without_pgp_mime_placeholders(attachments)
      : attachments;

    return without_body_inline_images(listed, inline_refs);
  }, [attachments, inline_refs, decrypted_content_tag]);

  const previewable_images = shown_attachments.filter(
    (a) => is_previewable_image(a.content_type) && a.preview_url,
  );
  const current_image_index =
    preview_state?.type === "image"
      ? previewable_images.findIndex(
          (a) =>
            attachment_row_key(a) === attachment_row_key(preview_state.att),
        )
      : -1;
  const show_image_nav =
    current_image_index !== -1 && previewable_images.length > 1;

  const step_preview_image = (delta: number) => {
    if (current_image_index === -1 || previewable_images.length < 2) return;

    const target =
      previewable_images[
        (current_image_index + delta + previewable_images.length) %
          previewable_images.length
      ];

    if (target?.preview_url) {
      set_preview_state({
        type: "image",
        src: target.preview_url,
        filename: target.filename,
        att: target,
      });
    }
  };

  if (preferences.low_network_mode && !user_expanded) {
    if (!hint_attachment_count) return null;

    return (
      <div className="px-3 @md:px-4 py-2.5">
        <button
          className="text-xs text-txt-muted hover:text-txt-primary transition-colors flex items-center gap-1.5"
          onClick={() => {
            set_loading(true);
            set_preparing(true);
            set_user_expanded(true);
          }}
        >
          <PaperClipIcon aria-hidden="true" className="w-3.5 h-3.5" />
          {t("mail.load_attachments")}
        </button>
      </div>
    );
  }

  if (is_awaiting_list) {
    if (!hint_attachment_count) {
      if (!show_unknown_loading) return null;

      return (
        <div
          aria-busy="true"
          className="px-3 @md:px-4 py-3 text-xs text-txt-muted animate-pulse"
          role="status"
        >
          {t("common.loading")}
        </div>
      );
    }

    return (
      <div
        aria-busy="true"
        aria-label={t("common.loading")}
        className="px-3 @md:px-4 py-3"
        role="status"
      >
        <div
          className="h-3 w-20 rounded mb-2.5 animate-pulse"
          style={{ backgroundColor: "var(--aster-skeleton-fill)" }}
        />
        <div className="message_attachment_grid">
          {Array.from({ length: hint_attachment_count }, (_, i) => (
            <AttachmentCardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  const {
    files_e2e_verified,
    files_outside_encrypted,
    label: files_label,
  } = stored_attachment_encryption({
    mail_item_id,
    row_seqs: shown_attachments.map((att) => att.seq_num),
    envelope_source,
    is_external,
    has_recipient_key,
    is_received,
    e2e_verified,
    sent_encryption_scope,
  });
  const shows_end_to_end = files_label === "end_to_end";
  const has_unverified = shown_attachments.some(
    (att) => unverified_desc(att) !== undefined,
  );
  const total_size_bytes = shown_attachments.reduce(
    (total, att) => total + Math.max(0, att.size_bytes || 0),
    0,
  );

  if (shown_attachments.length === 0) {
    if (attachments.length > 0 || !load_failed) return null;

    return (
      <div className="px-3 @md:px-4 py-3">
        <LoadFailedNotice
          compact={!hint_attachment_count}
          on_retry={() => {
            auto_retry_ref.current = 0;
            set_load_failed(false);
            set_loading(true);
            set_preparing(true);
            set_reload_token((token) => token + 1);
          }}
        />
      </div>
    );
  }

  return (
    <>
      <div className="px-3 @md:px-4 py-3">
        <div className="text-xs text-txt-muted mb-2.5 font-medium flex items-center gap-1.5">
          <PaperClipIcon aria-hidden="true" className="w-3.5 h-3.5" />
          {shown_attachments.length}{" "}
          {shown_attachments.length === 1
            ? t("mail.attachment_singular")
            : t("mail.attachments")}
          {total_size_bytes > 0 && (
            <>
              <span className="text-txt-muted/40">·</span>
              <span
                className="tabular-nums"
                data-testid="attachments_total_size"
              >
                {format_bytes(total_size_bytes)}
              </span>
            </>
          )}
          {files_label !== "none" &&
            (files_outside_encrypted || !has_unverified) && (
              <>
                <span className="text-txt-muted/40">·</span>
                <span
                  className="message_attachments_encryption inline-flex"
                  data-encrypted={shows_end_to_end}
                  data-outside-encrypted={files_outside_encrypted}
                >
                  <EncryptionInfoDropdown
                    context="attachments"
                    description_key={
                      files_outside_encrypted
                        ? "common.files_outside_encrypted"
                        : undefined
                    }
                    e2e_verified={files_e2e_verified}
                    heading_key={
                      files_outside_encrypted
                        ? "common.files_outside_encrypted_label"
                        : undefined
                    }
                    sent_encryption_scope={sent_encryption_scope}
                    show_cipher={!files_outside_encrypted}
                    has_pq_protection={false}
                    has_recipient_key={has_recipient_key}
                    is_external={is_external}
                    is_received={is_received}
                    label={
                      files_outside_encrypted
                        ? t("common.files_outside_encrypted_label")
                        : shows_end_to_end
                          ? t("common.end_to_end_encrypted_label")
                          : t("common.protected_in_transit")
                    }
                    size={13}
                  />
                </span>
              </>
            )}
        </div>
        <AttachmentGrid
          attachments={shown_attachments}
          render_card={(att) => (
            <AttachmentCard
              key={attachment_row_key(att)}
              att={att}
              is_downloading={downloading === attachment_row_key(att)}
              is_password_protected={locked_pdf_ids.has(
                attachment_row_key(att),
              )}
              unverified_desc={unverified_desc(att)}
              on_click={() => handle_click(att)}
              on_download={(e) => handle_download(att, e)}
            />
          )}
        />
      </div>

      {changed_file_dialog}

      <AnimatePresence>
        {preview_state?.type === "image" && (
          <ImagePreviewModal
            note={unverified_desc(preview_state.att)}
            counter={
              show_image_nav
                ? `${current_image_index + 1} / ${previewable_images.length}`
                : undefined
            }
            filename={preview_state.filename}
            on_close={() => set_preview_state(null)}
            on_download={() => handle_download(preview_state.att)}
            on_next={show_image_nav ? () => step_preview_image(1) : undefined}
            on_prev={show_image_nav ? () => step_preview_image(-1) : undefined}
            reduce_motion={reduce_motion}
            src={preview_state.src}
            t={t}
          />
        )}
        {preview_state?.type === "pdf" && (
          <PdfPreviewModal
            att={preview_state.att}
            filename={preview_state.filename}
            note={unverified_desc(preview_state.att)}
            on_close={() => set_preview_state(null)}
            reduce_motion={reduce_motion}
          />
        )}
      </AnimatePresence>
    </>
  );
}

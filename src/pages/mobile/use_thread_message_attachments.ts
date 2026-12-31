//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { ThreadAttachment } from "@/types/thread";
import type { CachedAttachmentMeta } from "@/services/attachment_meta_cache";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import {
  get_cached_attachment_meta,
  get_unresolved_attachment_meta,
  prefetch_attachment_meta,
} from "@/services/attachment_meta_cache";
import { use_attachment_keys_version } from "@/hooks/use_attachment_keys_version";
import { listed_attachment_rows } from "@/services/crypto/inbound_attachment_keys";
import { is_unverified_attachment } from "@/services/crypto/unverified_attachment";
import { ignore_error } from "@/lib/ignore_error";
import { VIEWER_AUTO_RETRY_DELAYS_MS } from "@/services/load_deadline";
import {
  extract_body_inline_refs,
  without_body_inline_images,
} from "@/lib/cid_resolver";
import {
  get_shown_decrypted_mime_attachments,
  mime_attachment_bytes,
  retain_decrypted_mime_attachments,
  subscribe_decrypted_mime_attachments,
} from "@/services/decrypted_mime_attachments";
import { is_pgp_mime_placeholder } from "@/lib/pgp_mime_placeholders";

export interface MobileThreadAttachment extends ThreadAttachment {
  data?: ArrayBuffer;
  is_unverified?: boolean;
  seq_num?: number;
}

export function to_thread_attachments(
  meta: CachedAttachmentMeta[],
  mail_item_id: string,
  fallback_filename: string,
  envelope_source: string | undefined,
): MobileThreadAttachment[] {
  return listed_attachment_rows(meta, mail_item_id)
    .slice()
    .sort((a, b) => a.seq_num - b.seq_num)
    .map((item) => ({
      id: item.id,
      seq_num: item.seq_num,
      filename: item.filename || fallback_filename,
      content_type: item.content_type || "application/octet-stream",
      size: item.size_bytes,
      content_id: item.content_id,
      ...(is_unverified_attachment(item, envelope_source)
        ? { is_unverified: true }
        : {}),
    }));
}

function read_listed_meta(mail_item_id: string): CachedAttachmentMeta[] | null {
  return (
    get_cached_attachment_meta(mail_item_id) ??
    get_unresolved_attachment_meta(mail_item_id)
  );
}

export type ThreadAttachmentLoad = "settled" | "loading" | "failed";

export function use_thread_message_attachments(
  ...args: Parameters<typeof use_thread_message_attachment_state>
): MobileThreadAttachment[] {
  return use_thread_message_attachment_state(...args).attachments;
}

export function use_thread_message_attachment_state(
  mail_item_id: string,
  enabled: boolean,
  fallback_filename: string,
  body_html?: string,
  decrypted_content_tag?: string,
  is_own_message = false,
  envelope_source?: string,
): {
  attachments: MobileThreadAttachment[];
  load: ThreadAttachmentLoad;
  retry: () => void;
} {
  const keys_version = use_attachment_keys_version(mail_item_id);
  const shown_for_ref = useRef<string | null>(null);
  const [attachments, set_attachments] = useState<MobileThreadAttachment[]>(
    () => {
      if (!enabled) return [];
      const listed = read_listed_meta(mail_item_id);

      return listed
        ? to_thread_attachments(
            listed,
            mail_item_id,
            fallback_filename,
            envelope_source,
          )
        : [];
    },
  );

  const [load, set_load] = useState<ThreadAttachmentLoad>("settled");
  const [reload_token, set_reload_token] = useState(0);
  const auto_retry_ref = useRef(0);

  useEffect(() => {
    auto_retry_ref.current = 0;
  }, [mail_item_id]);

  const retry = useCallback(() => {
    auto_retry_ref.current = 0;
    set_load("loading");
    set_reload_token((token) => token + 1);
  }, []);

  useEffect(() => {
    if (!enabled || !mail_item_id) {
      shown_for_ref.current = null;
      set_attachments([]);
      set_load("settled");

      return;
    }

    let cancelled = false;
    let retry_timer: ReturnType<typeof setTimeout> | undefined;
    const show = (listed: CachedAttachmentMeta[]): void => {
      shown_for_ref.current = mail_item_id;
      set_attachments(
        to_thread_attachments(
          listed,
          mail_item_id,
          fallback_filename,
          envelope_source,
        ),
      );
    };
    const cached = get_cached_attachment_meta(mail_item_id);

    if (cached) {
      show(cached);
      set_load("settled");

      return;
    }

    const unresolved = get_unresolved_attachment_meta(mail_item_id);

    set_load(unresolved ? "settled" : "loading");

    if (unresolved) {
      show(unresolved);
    } else if (shown_for_ref.current !== mail_item_id) {
      set_attachments([]);
    }

    const retry_or_fail = (): void => {
      const delay = VIEWER_AUTO_RETRY_DELAYS_MS[auto_retry_ref.current];

      if (delay === undefined) {
        set_load("failed");

        return;
      }

      auto_retry_ref.current += 1;
      retry_timer = setTimeout(
        () => set_reload_token((token) => token + 1),
        delay,
      );
    };

    prefetch_attachment_meta([mail_item_id], { ignore_pause: true })
      .then(() => {
        if (cancelled) return;
        const loaded = read_listed_meta(mail_item_id);

        if (!loaded) {
          retry_or_fail();

          return;
        }

        show(loaded);
        set_load("settled");
      })
      .catch((caught) => {
        ignore_error("pages/mobile/use_thread_message_attachments", caught);
        if (!cancelled) retry_or_fail();
      });

    return () => {
      cancelled = true;
      clearTimeout(retry_timer);
    };
  }, [
    mail_item_id,
    enabled,
    fallback_filename,
    keys_version,
    envelope_source,
    reload_token,
  ]);

  useEffect(
    () =>
      decrypted_content_tag
        ? retain_decrypted_mime_attachments(mail_item_id)
        : undefined,
    [mail_item_id, decrypted_content_tag],
  );

  const inline_refs = useMemo(
    () =>
      body_html
        ? extract_body_inline_refs(body_html, is_own_message)
        : undefined,
    [body_html, is_own_message],
  );

  const decrypted_parts = useSyncExternalStore(
    subscribe_decrypted_mime_attachments,
    () =>
      get_shown_decrypted_mime_attachments(mail_item_id, decrypted_content_tag),
  );

  const shown = useMemo(() => {
    const decrypted = without_body_inline_images(decrypted_parts, inline_refs);

    if (decrypted.length > 0) {
      return decrypted.map((part, index) => ({
        id: `${mail_item_id}:mime:${index}`,
        filename: part.filename || fallback_filename,
        content_type: part.content_type || "application/octet-stream",
        size: part.data.byteLength,
        content_id: part.content_id,
        data: mime_attachment_bytes(part),
      }));
    }

    const listed = decrypted_content_tag
      ? attachments.filter(
          (item) =>
            !is_pgp_mime_placeholder({
              filename: item.filename,
              content_type: item.content_type,
              size_bytes: item.size,
            }),
        )
      : attachments;

    return without_body_inline_images(listed, inline_refs);
  }, [
    attachments,
    decrypted_content_tag,
    decrypted_parts,
    inline_refs,
    mail_item_id,
    fallback_filename,
  ]);

  return {
    attachments: shown,
    load: shown.length > 0 ? "settled" : load,
    retry,
  };
}

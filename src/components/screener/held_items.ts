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
import type { HeldItemData } from "./screener_model";
import type { DecryptedEnvelope } from "@/types/email";
import type { MailItem } from "@/services/api/mail";

import { list_mail_items } from "@/services/api/mail";
import { decrypt_mail_envelope } from "@/components/email/shared/decrypt_envelope";
import { build_body_preview, clip_code_points } from "@/utils/preview_text";
import { html_to_readable_plain_text } from "@/lib/html_text";

const BODY_CAP = 20_000;

export function held_item_from_envelope(
  item: MailItem,
  envelope: DecryptedEnvelope,
): HeldItemData {
  const body_text = envelope.body_text || envelope.text_body || "";
  const body_html = envelope.body_html || envelope.html_body || "";
  const subject = envelope.subject ?? "";

  return {
    id: item.id,
    subject,
    preview: build_body_preview(body_text, body_html, subject),
    body: clip_code_points(
      (body_text || html_to_readable_plain_text(body_html)).trim(),
      BODY_CAP,
    ),
    sent_at: envelope.sent_at || item.message_ts || item.created_at,
    from_name: envelope.from?.name ?? "",
    from_email: envelope.from?.email ?? "",
    spf_result: item.spf_result,
    dkim_result: item.dkim_result,
    dmarc_result: item.dmarc_result,
    sender_verified: item.sender_verified,
    sender_aligned: item.sender_aligned,
    sender_verified_domain: item.sender_verified_domain,
  };
}

export async function load_held_items(ids: string[]): Promise<HeldItemData[]> {
  if (ids.length === 0) return [];

  const response = await list_mail_items({ ids });
  const listed = response.data?.items ?? [];
  const opened = await Promise.all(
    listed.map(async (item) => {
      if (item.payload_unavailable) return null;

      try {
        const envelope = await decrypt_mail_envelope<DecryptedEnvelope>(
          item.encrypted_envelope,
          item.envelope_nonce,
          item.id,
        );

        return envelope ? held_item_from_envelope(item, envelope) : null;
      } catch {
        return null;
      }
    }),
  );

  return opened.filter((entry): entry is HeldItemData => entry !== null);
}

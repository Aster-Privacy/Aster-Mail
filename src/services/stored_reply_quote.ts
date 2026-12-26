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
import type { TranslationKey } from "@/lib/i18n";
import type { DecryptedEnvelope } from "@/types/email";

import { strip_aster_footers_html } from "@/lib/aster_footer_strip";
import { inline_email_css } from "@/lib/forward_css_inliner";
import { sanitize_outgoing_html } from "@/lib/html_sanitizer_compose";
import { clean_quoted_history_html } from "@/lib/quoted_history_clean";
import { reply_quote_date } from "@/lib/reply_quote_date";
import { visible_quote_html } from "@/lib/visible_quote";
import { open_stored_message } from "@/services/forward_as_attachment";
import { quote_basis_for } from "@/services/quote_basis_store";
import { app_locale } from "@/utils/date_format";
import { is_unreadable_body } from "@/utils/undecryptable_body";

type Translate = (
  key: TranslationKey,
  params?: Record<string, string | number>,
) => string;

function escape_html(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function readable_source(envelope: DecryptedEnvelope): string | null {
  const text = envelope.text_body || envelope.body_text || "";
  const html = envelope.html_body || envelope.body_html || "";

  if (is_unreadable_body(text) || is_unreadable_body(html)) return null;

  return html || escape_html(text).replace(/\r?\n/g, "<br>");
}

export async function load_stored_original(
  mail_id: string,
): Promise<string | null> {
  const opened = await open_stored_message(mail_id);

  return opened ? readable_source(opened.envelope) : null;
}

export interface StoredQuoteSource {
  html: string;
  sender_email: string;
  sent_at: string;
}

export async function load_stored_quote_source(
  mail_id: string,
): Promise<StoredQuoteSource | null> {
  const opened = await open_stored_message(mail_id);
  const html = opened ? readable_source(opened.envelope) : null;

  if (!opened || html === null) return null;

  return {
    html,
    sender_email: opened.envelope.from.email,
    sent_at: opened.envelope.sent_at,
  };
}

export function is_header_of_source(
  header: string,
  { sender_email, sent_at }: StoredQuoteSource,
): boolean {
  if (!sender_email || !header.includes(sender_email)) return false;

  return [
    reply_quote_date(sent_at),
    new Date(sent_at).toLocaleString(app_locale()),
  ].some((date) => header.includes(date.replace(/\s+/g, " ")));
}

export async function load_stored_reply_quote(
  mail_id: string,
  t: Translate,
): Promise<string | null> {
  const opened = await open_stored_message(mail_id);

  if (!opened) return null;

  const { envelope } = opened;
  const source = readable_source(envelope);

  if (source === null) return null;

  const cleaned = strip_aster_footers_html(clean_quoted_history_html(source));
  const quoted =
    quote_basis_for(mail_id).kind === "open"
      ? sanitize_outgoing_html(inline_email_css(cleaned))
      : visible_quote_html(cleaned);
  const { name, email } = envelope.from;
  const header = t("mail.reply_quote_header", {
    date: new Date(envelope.sent_at).toLocaleString(app_locale()),
    name: name
      ? `${escape_html(name)} &lt;${escape_html(email)}&gt;`
      : escape_html(email),
  });

  return `<br><br><div class="aster_quote"><div class="aster_quote_attr">${header}</div><blockquote class="aster_quote_body" style="margin:0 0 0 0.8ex;border-left:1px solid #ccc;padding-left:1ex">${quoted}</blockquote></div>`;
}

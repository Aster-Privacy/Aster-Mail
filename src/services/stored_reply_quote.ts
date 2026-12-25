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

import { strip_aster_footers_html } from "@/lib/aster_footer_strip";
import { inline_email_css } from "@/lib/forward_css_inliner";
import { sanitize_outgoing_html } from "@/lib/html_sanitizer_compose";
import { clean_quoted_history_html } from "@/lib/quoted_history_clean";
import { visible_quote_html } from "@/lib/visible_quote";
import { open_stored_message } from "@/services/forward_as_attachment";
import { quote_basis_for } from "@/services/quote_basis_store";
import { app_locale } from "@/utils/date_format";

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

export async function load_stored_reply_quote(
  mail_id: string,
  t: Translate,
): Promise<string | null> {
  const opened = await open_stored_message(mail_id);

  if (!opened) return null;

  const { envelope } = opened;
  const source =
    envelope.html_body ||
    envelope.body_html ||
    escape_html(envelope.text_body || envelope.body_text || "").replace(
      /\r?\n/g,
      "<br>",
    );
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

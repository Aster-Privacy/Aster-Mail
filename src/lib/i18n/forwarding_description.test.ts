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
import { describe, expect, it } from "vitest";

const LOCALE_TERMS: Record<string, { text: string; attachment: string }> = {
  en: { text: "message text", attachment: "attachment" },
  de: { text: "nachrichtentext", attachment: "anhängen" },
  es: { text: "texto del mensaje", attachment: "adjuntos" },
  fr: { text: "texte du message", attachment: "pièces jointes" },
  it: { text: "testo del messaggio", attachment: "allegati" },
  nl: { text: "berichttekst", attachment: "bijlage" },
  pl: { text: "treść wiadomości", attachment: "załączników" },
  "pt-BR": { text: "texto da mensagem", attachment: "anexos" },
  pt: { text: "texto da mensagem", attachment: "anexos" },
  tr: { text: "ileti metnini", attachment: "ek ayrıntılarını" },
  ar: { text: "نص الرسالة", attachment: "المرفقات" },
  hi: { text: "संदेश का टेक्स्ट", attachment: "अटैचमेंट" },
  id: { text: "teks pesan", attachment: "lampiran" },
  ja: { text: "メッセージの本文", attachment: "添付ファイル" },
  ko: { text: "메시지 본문", attachment: "첨부 파일" },
  ru: { text: "текст сообщения", attachment: "вложениях" },
  "zh-CN": { text: "邮件正文", attachment: "附件" },
  "zh-TW": { text: "郵件內文", attachment: "附件" },
};

async function load_settings(code: string): Promise<Record<string, string>> {
  const module_exports = await import(`./translations/${code}.ts`);
  const locale = Object.values(module_exports)[0] as Record<
    string,
    Record<string, string>
  >;

  return locale.settings;
}

describe.each(Object.entries(LOCALE_TERMS))(
  "auto-forward description in %s",
  (code, { text, attachment }) => {
    it("names the message text and attachments", async () => {
      const { auto_forward_description } = await load_settings(code);
      const description = auto_forward_description.toLocaleLowerCase(code);

      expect(description).toContain(text);
      expect(description).toContain(attachment);
    });
  },
);

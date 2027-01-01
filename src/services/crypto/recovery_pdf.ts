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
import type { TranslationKey } from "@/lib/i18n/types";

import { is_native_platform } from "@/native/capacitor_bridge";
import { trigger_download } from "@/utils/download_blob";
import { print_document_in_page, print_page_css } from "@/utils/print_page";
import { app_locale, get_display_time_zone } from "@/utils/date_format";

type Translator = (
  key: TranslationKey,
  params?: Record<string, string | number>,
) => string;

const LOGO_PATH = "/text_logo.png";
const LOGO_RATIO = 800 / 199;
const SITE = "aster.me";
const PAGE_MARGIN = 20;
const LAST_LINE = 268;
const ROW_HEIGHT = 11;
const ROW_GAP = 1;
const ONE_COLUMN_LIMIT = 10;
const TEXT_COLOR = "#111111";
const MUTED_COLOR = "#6b6b70";
const CARD_COLOR = "#f3f3f5";
const PDF_FONT_TEXT =
  /^[\u0020-\u007e\u00a0-\u00ff\u2013\u2014\u2018-\u201e\u2022\u2026\u20ac\u0152\u0153]*$/;

interface RecoverySheet {
  title: string;
  generated: string;
  important: string;
  notes: string[];
  used: string;
}

function build_recovery_sheet(t: Translator, locale?: string): RecoverySheet {
  const date = new Date().toLocaleDateString(locale, {
    timeZone: get_display_time_zone(),
    dateStyle: "long",
  });

  return {
    title: t("common.recovery_pdf_title"),
    generated: `${t("common.recovery_pdf_generated")} ${date}`,
    important: t("common.recovery_pdf_important_warning"),
    notes: [
      t("common.recovery_pdf_code_used_once"),
      t("common.recovery_pdf_store_secure"),
      t("common.recovery_pdf_unrecoverable"),
    ],
    used: t("common.recovery_pdf_used"),
  };
}

async function build_pdf_sheet(t: Translator): Promise<RecoverySheet> {
  const sheet = build_recovery_sheet(t, app_locale());
  const words = [
    sheet.title,
    sheet.generated,
    sheet.important,
    ...sheet.notes,
    sheet.used,
  ];

  if (words.every((text) => PDF_FONT_TEXT.test(text))) return sheet;
  const { en } = await import("@/lib/i18n/translations/en");

  return build_recovery_sheet((key) => {
    const [section, name] = key.split(".");
    const words_in_section = en[
      section as keyof typeof en
    ] as unknown as Record<string, string>;

    return words_in_section[name];
  }, "en-US");
}

async function load_logo(): Promise<Uint8Array | null> {
  try {
    const response = await fetch(LOGO_PATH);

    return response.ok ? new Uint8Array(await response.arrayBuffer()) : null;
  } catch {
    return null;
  }
}

export async function build_recovery_pdf(
  email: string,
  recovery_codes: string[],
  t: Translator,
): Promise<Blob> {
  const [{ jsPDF }, sheet, logo] = await Promise.all([
    import("jspdf"),
    build_pdf_sheet(t),
    load_logo(),
  ]);
  const doc = new jsPDF();
  const width = doc.internal.pageSize.getWidth();
  const height = doc.internal.pageSize.getHeight();
  const center = width / 2;
  const content_width = width - PAGE_MARGIN * 2;
  const columns = recovery_codes.length > ONE_COLUMN_LIMIT ? 2 : 1;
  const card_width = (content_width - (columns - 1) * ROW_GAP) / columns;

  doc.setProperties({ title: sheet.title });

  const start_page = () => {
    if (logo) {
      const logo_height = 12;
      const logo_width = logo_height * LOGO_RATIO;

      doc.addImage(
        logo,
        "PNG",
        center - logo_width / 2,
        18,
        logo_width,
        logo_height,
      );
    }
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor("#2563eb");
    doc.textWithLink(SITE, center - doc.getTextWidth(SITE) / 2, height - 14, {
      url: `https://${SITE}`,
    });
  };

  start_page();
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(TEXT_COLOR);
  doc.text(sheet.title, center, 43, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(MUTED_COLOR);
  doc.text(email, center, 51, { align: "center" });
  doc.text(sheet.generated, center, 57, { align: "center" });

  let top = 66;

  for (let index = 0; index < recovery_codes.length; index += columns) {
    if (top + ROW_HEIGHT > LAST_LINE) {
      doc.addPage();
      start_page();
      top = 40;
    }
    recovery_codes.slice(index, index + columns).forEach((code, column) => {
      const left = PAGE_MARGIN + column * (card_width + ROW_GAP);
      const baseline = top + ROW_HEIGHT / 2;

      doc.setFillColor(CARD_COLOR);
      doc.roundedRect(left, top, card_width, ROW_HEIGHT, 2.5, 2.5, "F");
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(MUTED_COLOR);
      doc.text(`${index + column + 1}`, left + 9, baseline, {
        align: "right",
        baseline: "middle",
      });
      doc.setFont("courier", "bold");
      doc.setFontSize(columns === 1 ? 13 : 11);
      doc.setTextColor(TEXT_COLOR);
      doc.text(code, left + 14, baseline, { baseline: "middle" });
      doc.setFillColor("#ffffff");
      doc.setDrawColor("#a5a5ad");
      doc.setLineWidth(0.3);
      doc.roundedRect(
        left + card_width - 9.5,
        baseline - 2.25,
        4.5,
        4.5,
        1,
        1,
        "FD",
      );
      if (columns === 1) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9.5);
        doc.setTextColor(MUTED_COLOR);
        doc.text(sheet.used, left + card_width - 12.5, baseline, {
          align: "right",
          baseline: "middle",
        });
      }
    });
    top += ROW_HEIGHT + ROW_GAP;
  }

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  const notes = sheet.notes.map(
    (note) => doc.splitTextToSize(note, content_width - 20) as string[],
  );
  const line_height = 5;
  const notes_height =
    17 +
    notes.reduce((total, lines) => total + lines.length * line_height + 1.5, 0);

  top += 6;
  if (top + notes_height > LAST_LINE) {
    doc.addPage();
    start_page();
    top = 40;
  }
  doc.setFillColor(CARD_COLOR);
  doc.roundedRect(PAGE_MARGIN, top, content_width, notes_height, 5, 5, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11.5);
  doc.setTextColor(TEXT_COLOR);
  doc.text(sheet.important, PAGE_MARGIN + 7, top + 9.5);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  let line_top = top + 17;

  notes.forEach((lines) => {
    doc.setFillColor(MUTED_COLOR);
    doc.circle(PAGE_MARGIN + 8.2, line_top - 1.3, 0.6, "F");
    doc.setTextColor("#3f3f46");
    lines.forEach((line) => {
      doc.text(line, PAGE_MARGIN + 12, line_top);
      line_top += line_height;
    });
    line_top += 1.5;
  });

  return doc.output("blob");
}

async function share_recovery_text(
  email: string,
  recovery_codes: string[],
  t: Translator,
): Promise<void> {
  const { Share } = await import("@capacitor/share");

  await Share.share({
    title: t("common.save_recovery_codes_title"),
    text: build_recovery_text(email, recovery_codes, t),
    dialogTitle: t("common.save_recovery_codes_dialog"),
  });
}

export async function generate_recovery_pdf(
  email: string,
  recovery_codes: string[],
  t: Translator,
): Promise<void> {
  if (is_native_platform()) {
    await share_recovery_text(email, recovery_codes, t);

    return;
  }

  trigger_download(
    await build_recovery_pdf(email, recovery_codes, t),
    `aster-recovery-codes-${Date.now()}.pdf`,
  );
}

export function build_recovery_text(
  email: string,
  recovery_codes: string[],
  t: Translator,
): string {
  const sheet = build_recovery_sheet(t, app_locale());
  const codes = recovery_codes.map((code, index) => `${index + 1}. ${code}`);

  return [
    sheet.title,
    email,
    sheet.generated,
    "",
    ...codes,
    "",
    sheet.important,
    ...sheet.notes.map((note) => `- ${note}`),
    "",
    `https://${SITE}`,
  ].join("\n");
}

export async function download_recovery_text(
  email: string,
  recovery_codes: string[],
  t: Translator,
): Promise<void> {
  if (is_native_platform()) {
    await share_recovery_text(email, recovery_codes, t);

    return;
  }

  const blob = new Blob([build_recovery_text(email, recovery_codes, t)], {
    type: "application/octet-stream",
  });

  trigger_download(blob, `aster-recovery-codes-${Date.now()}.txt`);
}

function escape_html(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function print_recovery_codes(
  email: string,
  recovery_codes: string[],
  t: Translator,
): Promise<void> {
  const sheet = build_recovery_sheet(t, app_locale());
  const logo = new Image();

  logo.src = LOGO_PATH;
  await logo.decode?.().catch(() => undefined);

  const root = "#aster-print-root";
  const css = `
    ${print_page_css("0.5in", root)}
    ${root} { font-family: "Google Sans Flex", system-ui, sans-serif; color: ${TEXT_COLOR}; background: #fff; margin: 0; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
    ${root} header, ${root} footer { text-align: center; }
    ${root} img { display: block; height: 40px; margin: 0 auto 20px; }
    ${root} h1 { font-size: 22px; font-weight: 600; margin: 0 0 8px; }
    ${root} header p { font-size: 13px; color: ${MUTED_COLOR}; margin: 2px 0; }
    ${root} ol { list-style: none; padding: 0; margin: 24px 0 20px; }
    ${root} li { display: flex; align-items: center; gap: 14px; background: ${CARD_COLOR}; border-radius: 8px; padding: 9px 16px; margin-bottom: 3px; break-inside: avoid; }
    ${root} li span { font-size: 12px; color: ${MUTED_COLOR}; width: 18px; text-align: end; }
    ${root} code { flex: 1; font-family: ui-monospace, monospace; font-size: 15px; font-weight: 600; }
    ${root} i { width: 14px; height: 14px; border-radius: 4px; background: #fff; box-shadow: inset 0 0 0 1px #a5a5ad; }
    ${root} section { background: ${CARD_COLOR}; border-radius: 16px; padding: 16px 20px; break-inside: avoid; }
    ${root} h2 { font-size: 14px; font-weight: 600; margin: 0 0 8px; }
    ${root} ul { margin: 0; padding-inline-start: 18px; font-size: 13px; line-height: 1.5; }
    ${root} footer { margin-top: 24px; font-size: 13px; color: #2563eb; }
  `;
  const rows = recovery_codes
    .map(
      (code, index) =>
        `<li><span>${index + 1}</span><code dir="ltr">${escape_html(code)}</code><i></i></li>`,
    )
    .join("");
  const notes = sheet.notes
    .map((note) => `<li style="all:revert">${escape_html(note)}</li>`)
    .join("");
  const body_html = `
    <header>
      <img alt="Aster" src="${LOGO_PATH}">
      <h1>${escape_html(sheet.title)}</h1>
      <p>${escape_html(email)}</p>
      <p>${escape_html(sheet.generated)}</p>
    </header>
    <ol>${rows}</ol>
    <section><h2>${escape_html(sheet.important)}</h2><ul>${notes}</ul></section>
    <footer>${SITE}</footer>
  `;

  print_document_in_page(sheet.title, body_html, css);
}

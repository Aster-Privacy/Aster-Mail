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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const list_attachments_mock = vi.fn();
const show_toast_mock = vi.fn();
const auth_state = vi.hoisted(() => ({
  user: null as { id: string } | null,
}));
const sealed_state = vi.hoisted(() => ({ sealed: false }));

vi.mock("@/contexts/auth/use_auth_hook", () => ({
  use_auth: () => ({ user: auth_state.user }),
}));

vi.mock("@/services/api/attachments", () => ({
  list_attachments: (...args: unknown[]) => list_attachments_mock(...args),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: (...args: unknown[]) => show_toast_mock(...args),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: { low_network_mode: false } }),
}));

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));

vi.mock("@/lib/i18n/context", () => {
  const t = (key: string, vars?: Record<string, string>) =>
    key === "mail.download_file_named" ? `Download ${vars?.filename}` : key;
  const value = { t };

  return { use_i18n: () => value };
});

vi.mock("@/lib/pdf_utils", () => ({
  render_pdf_thumbnail: vi.fn(async () => {
    throw new Error("no pdf rendering in tests");
  }),
}));

vi.mock("@/components/common/encryption_info_dropdown", () => ({
  EncryptionInfoDropdown: () => <span data-testid="encryption_info" />,
}));

vi.mock("@/components/email/pdf_preview_modal", () => ({
  PdfPreviewModal: () => <div data-testid="pdf_preview" />,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  get_passphrase_bytes: () => new Uint8Array(32).fill(9),
  get_vault_from_memory: () => null,
}));

vi.mock("@/services/crypto/key_manager", () => ({
  encrypt_message_multi: vi.fn(),
  decrypt_message_with_any_key: vi.fn(),
}));

vi.mock("@/services/crypto/inbound_attachment_keys", () => ({
  has_envelope_attachment_keys: () => false,
  is_attachment_row_listed: () => true,
  listed_attachment_rows: (rows: unknown[]) => rows,
  attachment_keys_version: () => 0,
  get_attachment_key: () => "",
  get_attachment_entry: () => null,
  get_unconfirmed_attachment_entry: () => null,
  has_sealed_attachment_manifest: () => sealed_state.sealed,
  is_opened_without_attachment_list: () => true,
  is_list_of_envelope: () => sealed_state.sealed,
  subscribe_attachment_keys: () => () => {},
}));

const { AttachmentList } = await import("./attachment_list");
const { clear_sent_file_lists, record_sent_file_list } = await import(
  "@/services/crypto/sent_file_list"
);
const { clear_attachment_preview_cache } = await import(
  "@/services/attachment_preview_cache"
);
const { array_to_base64 } = await import("@/services/crypto/envelope");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const PDF_BYTES = new Uint8Array([
  0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34, 0x0a, 0x31, 0x20, 0x30, 0x20,
  0x6f, 0x62, 0x6a, 0x0a, 0x25, 0x25, 0x45, 0x4f, 0x46, 0x0a,
]);

const MAIL_ITEM_ID = "6f9c1a12-0000-4000-8000-00000000abcd";

function file_payload(filename = "statement.pdf", content_type = "application/pdf") {
  return {
    data: {
      total: 1,
      attachments: [
        {
          id: "att-imported-1",
          mail_item_id: MAIL_ITEM_ID,
          seq_num: 0,
          size_bytes: PDF_BYTES.byteLength,
          encrypted_data: array_to_base64(PDF_BYTES),
          data_nonce: array_to_base64(new Uint8Array(12)),
          meta_nonce: array_to_base64(new Uint8Array(12)),
          encrypted_meta: array_to_base64(
            new TextEncoder().encode(
              JSON.stringify({
                filename,
                content_type,
                session_key: "",
              }),
            ),
          ),
          created_at: "2026-07-01T00:00:00Z",
        },
      ],
    },
  };
}

let root: Root | null = null;
let container: HTMLDivElement | null = null;
let captured: { blob: Blob | null; filename: string };
let original_click: () => void;

async function flush() {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

async function render_list() {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);

  await act(async () => {
    root!.render(<AttachmentList mail_item_id={MAIL_ITEM_ID} />);
  });

  await flush();
  await flush();

  return container;
}

function list_file(key: string, extra: Record<string, string> = {}): void {
  record_sent_file_list(MAIL_ITEM_ID, {
    sent_encryption: { outside: 0, outside_pgp: 0, internal_readable: 0 },
    attachment_manifest: [{ seq: 0, key, ...extra }],
  });
}

async function settle(): Promise<void> {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 260));
  });
}

async function click(target: Element | null | undefined): Promise<void> {
  expect(target).toBeTruthy();
  await act(async () => {
    target!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
  await settle();
}

const warning = () => document.querySelector('[role="alertdialog"]');

const pdf_preview = () =>
  document.querySelector('[data-testid="pdf_preview"]');

const warning_button = (label: string) =>
  Array.from(warning()?.querySelectorAll("button") ?? []).find(
    (button) => button.textContent === label,
  );

const download_button = (el: Element, filename = "statement.pdf") =>
  el.querySelector(`button[title="Download ${filename}"]`);

describe("AttachmentList for a sent message with a stored file list", () => {
  beforeEach(() => {
    list_attachments_mock.mockReset();
    show_toast_mock.mockReset();
    clear_sent_file_lists();
    clear_attachment_preview_cache();
    captured = { blob: null, filename: "" };

    Object.defineProperty(URL, "createObjectURL", {
      configurable: true,
      writable: true,
      value: (blob: Blob) => {
        captured.blob = blob;

        return "blob:mock";
      },
    });
    Object.defineProperty(URL, "revokeObjectURL", {
      configurable: true,
      writable: true,
      value: () => {},
    });

    original_click = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function (this: HTMLAnchorElement) {
      captured.filename = this.download;
    };
  });

  afterEach(() => {
    HTMLAnchorElement.prototype.click = original_click;
    if (root) act(() => root!.unmount());
    container?.remove();
    root = null;
    container = null;
  });

  it("asks before it downloads a file that is not the one sent", async () => {
    list_file("sent_key");
    list_attachments_mock.mockResolvedValue(file_payload());

    const el = await render_list();

    await click(download_button(el));

    expect(warning()?.textContent).toContain("common.changed_file_desc");
    expect(captured.filename).toBe("");

    await click(warning_button("common.cancel"));

    expect(warning()).toBeNull();
    expect(captured.filename).toBe("");
    expect(show_toast_mock).not.toHaveBeenCalled();
  });

  it("downloads after the warning is accepted and does not ask twice", async () => {
    list_file("sent_key");
    list_attachments_mock.mockResolvedValue(file_payload());

    const el = await render_list();

    await click(download_button(el));
    await click(warning_button("common.continue_anyway"));
    expect(captured.filename).toBe("statement.pdf");

    captured.filename = "";
    await click(download_button(el));

    expect(warning()).toBeNull();
    expect(captured.filename).toBe("statement.pdf");
  });

  it("asks before it opens a file that is not the one sent", async () => {
    list_file("sent_key");
    list_attachments_mock.mockResolvedValue(
      file_payload("photo.png", "image/png"),
    );

    const el = await render_list();

    await settle();
    expect(captured.blob).toBeNull();

    await click(el.querySelector(".message_attachment_card"));
    expect(warning()).not.toBeNull();
    expect(captured.blob).toBeNull();

    await click(warning_button("common.continue_anyway"));
    expect(captured.blob).not.toBeNull();
  });

  it("asks again after the message is reopened and keeps no thumbnail", async () => {
    list_file("sent_key");
    list_attachments_mock.mockResolvedValue(
      file_payload("photo.png", "image/png"),
    );

    const el = await render_list();

    await click(el.querySelector(".message_attachment_card"));
    await click(warning_button("common.continue_anyway"));
    expect(document.querySelector('img[src="blob:mock"]')).not.toBeNull();

    act(() => root!.unmount());
    container?.remove();

    const reopened = await render_list();

    await settle();
    expect(document.querySelector('img[src="blob:mock"]')).toBeNull();

    await click(reopened.querySelector(".message_attachment_card"));
    expect(warning()).not.toBeNull();
  });

  it("opens a PDF that is not the one sent only after the warning", async () => {
    list_file("sent_key");
    list_attachments_mock.mockResolvedValue(file_payload());

    const el = await render_list();

    await click(el.querySelector(".message_attachment_card"));
    expect(pdf_preview()).toBeNull();

    await click(warning_button("common.continue_anyway"));
    expect(warning()).toBeNull();
    expect(pdf_preview()).not.toBeNull();
  });

  it("closes an open preview before it asks about another file", async () => {
    const payload = file_payload();
    const [first] = payload.data.attachments;

    payload.data.attachments.push({
      ...file_payload("replaced.pdf").data.attachments[0],
      id: "att-imported-2",
      seq_num: 1,
    });
    payload.data.total = 2;
    expect(first.seq_num).toBe(0);
    record_sent_file_list(MAIL_ITEM_ID, {
      sent_encryption: { outside: 0, outside_pgp: 0, internal_readable: 0 },
      attachment_manifest: [
        { seq: 0, key: "" },
        { seq: 1, key: "sent_key" },
      ],
    });
    list_attachments_mock.mockResolvedValue(payload);

    const el = await render_list();
    const cards = el.querySelectorAll(".message_attachment_card");

    await click(cards[0]);
    expect(warning()).toBeNull();
    expect(pdf_preview()).not.toBeNull();

    await click(cards[1]);
    expect(pdf_preview()).toBeNull();
    expect(warning()).not.toBeNull();
  });

  it("marks a file that is not the one sent", async () => {
    list_file("sent_key");
    list_attachments_mock.mockResolvedValue(file_payload());

    const el = await render_list();

    await settle();

    expect(
      el
        .querySelector('[data-testid="attachment_unverified"]')
        ?.getAttribute("title"),
    ).toBe("common.changed_file_desc");
  });

  it.each([
    ["the listed key", () => list_file("")],
    ["no stored list", () => {}],
    [
      "another key and the listed contents",
      async () => {
        const digest = await crypto.subtle.digest("SHA-256", PDF_BYTES);

        list_file("sent_key", {
          filename: "statement.pdf",
          content_type: "application/pdf",
          sha256: Array.from(new Uint8Array(digest), (byte) =>
            byte.toString(16).padStart(2, "0"),
          ).join(""),
        });
      },
    ],
  ])("downloads without a warning with %s", async (_name, prepare) => {
    await prepare();
    list_attachments_mock.mockResolvedValue(file_payload());

    const el = await render_list();

    await click(download_button(el));

    expect(warning()).toBeNull();
    expect(captured.filename).toBe("statement.pdf");
  });
});

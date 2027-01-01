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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const list_attachments_mock = vi.fn();
const get_attachment_mock = vi.fn();
const show_toast_mock = vi.fn();

vi.mock("@/services/api/attachments", () => ({
  list_attachments: (...args: unknown[]) => list_attachments_mock(...args),
  get_attachment: (...args: unknown[]) => get_attachment_mock(...args),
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
  EncryptionInfoDropdown: () => null,
}));

vi.mock("@/components/email/pdf_preview_modal", () => ({
  PdfPreviewModal: ({ filename }: { filename: string }) => (
    <div data-filename={filename} data-testid="pdf-preview-open" />
  ),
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
  has_sealed_attachment_manifest: () => false,
  is_opened_without_attachment_list: () => false,
  subscribe_attachment_keys: () => () => {},
}));

const { AttachmentList } = await import("./attachment_list");
vi.mock("@/services/crypto/envelope", async (importOriginal) => {
  const envelope = await importOriginal<typeof import("@/services/crypto/envelope")>();

  return {
    ...envelope,
    decrypt_envelope_with_bytes: async (encoded: string) =>
      JSON.parse(new TextDecoder().decode(envelope.base64_to_array(encoded))),
  };
});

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

const NOT_PDF_BYTES = new Uint8Array([
  0x50, 0x4b, 0x03, 0x04, 0x14, 0x00, 0x00, 0x00, 0x08, 0x00, 0x00, 0x00,
]);

async function generic_attachment_payload(filename: string, bytes: Uint8Array) {
  const key = crypto.getRandomValues(new Uint8Array(32));
  const nonce = crypto.getRandomValues(new Uint8Array(12));
  const session = await crypto.subtle.importKey("raw", key, "AES-GCM", false, ["encrypt"]);
  const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, session, new Uint8Array(bytes));

  return {
    data: {
      total: 1,
      attachments: [
        {
          id: "att-generic-1",
          mail_item_id: MAIL_ITEM_ID,
          seq_num: 0,
          size_bytes: bytes.byteLength,
          encrypted_data: array_to_base64(new Uint8Array(data)),
          data_nonce: array_to_base64(nonce),
          meta_nonce: array_to_base64(new Uint8Array(12)),
          encrypted_meta: array_to_base64(
            new TextEncoder().encode(
              JSON.stringify({
                filename,
                content_type: "application/octet-stream",
                session_key: array_to_base64(key),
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

async function click_card(el: HTMLElement) {
  const card = el.querySelector<HTMLDivElement>(".message_attachment_card");

  expect(card).not.toBeNull();

  await act(async () => {
    card!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });

  await flush();
  await flush();
}

describe("AttachmentList with a PDF sent as a generic binary type", () => {
  beforeEach(() => {
    list_attachments_mock.mockReset();
    get_attachment_mock.mockReset();
    show_toast_mock.mockReset();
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

  it("opens the PDF viewer when the bytes are a PDF", async () => {
    list_attachments_mock.mockResolvedValue(
      await generic_attachment_payload("INVOICE.PDF", PDF_BYTES),
    );

    const el = await render_list();

    await click_card(el);

    const viewer = await vi.waitFor(() => {
      const found = el.ownerDocument.querySelector(
        '[data-testid="pdf-preview-open"]',
      );

      expect(found).not.toBeNull();

      return found;
    });

    expect(viewer!.getAttribute("data-filename")).toBe("INVOICE.PDF");
    expect(captured.filename).toBe("");
    expect(show_toast_mock).not.toHaveBeenCalled();
  });

  it.each([
    ["opens", true],
    ["fails", false],
  ])("shows that a PDF is opening until it %s", async (_name, succeeds) => {
    const payload = await generic_attachment_payload("INVOICE.PDF", PDF_BYTES);
    const [stored] = payload.data.attachments;
    let settle: (value: unknown) => void = () => {};

    list_attachments_mock.mockResolvedValue({
      data: { total: 1, attachments: [{ ...stored, encrypted_data: "" }] },
    });
    get_attachment_mock.mockReturnValue(
      new Promise((resolve) => {
        settle = resolve;
      }),
    );

    const el = await render_list();
    const download = () =>
      el.querySelector<HTMLButtonElement>(".message_attachment_download")!;

    expect(download().disabled).toBe(false);

    await click_card(el);

    expect(download().disabled).toBe(true);
    expect(download().querySelector(".animate-spin")).not.toBeNull();

    await act(async () => {
      settle(succeeds ? { data: stored } : { data: null });
    });

    await vi.waitFor(() => expect(download().disabled).toBe(false));
    expect(download().querySelector(".animate-spin")).toBeNull();
    expect(
      el.ownerDocument.querySelector('[data-testid="pdf-preview-open"]') !==
        null,
    ).toBe(succeeds);
  });

  it("downloads the file when the bytes are not a PDF", async () => {
    list_attachments_mock.mockResolvedValue(
      await generic_attachment_payload("archive.pdf", NOT_PDF_BYTES),
    );

    const el = await render_list();

    await click_card(el);

    expect(
      el.ownerDocument.querySelector('[data-testid="pdf-preview-open"]'),
    ).toBeNull();
    await vi.waitFor(() => expect(captured.filename).toBe("archive.pdf"));

    const bytes = new Uint8Array(await captured.blob!.arrayBuffer());

    expect(bytes).toEqual(NOT_PDF_BYTES);
    expect(show_toast_mock).not.toHaveBeenCalled();
  });
});

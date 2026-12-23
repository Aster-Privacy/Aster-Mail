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
const get_attachment_mock = vi.fn();
const batch_attachment_meta_mock = vi.fn();

vi.mock("@/services/api/attachments", () => ({
  get_attachment: (...args: unknown[]) => get_attachment_mock(...args),
  list_attachments: (...args: unknown[]) => list_attachments_mock(...args),
  batch_attachment_meta: (...args: unknown[]) =>
    batch_attachment_meta_mock(...args),
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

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
  PdfPreviewModal: () => null,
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

vi.mock("@/services/crypto/envelope", async (importOriginal) => {
  const envelope =
    await importOriginal<typeof import("@/services/crypto/envelope")>();

  return {
    ...envelope,
    decrypt_envelope_with_bytes: async (encoded: string) =>
      JSON.parse(new TextDecoder().decode(envelope.base64_to_array(encoded))),
  };
});

const { AttachmentList } = await import("./attachment_list");
const { array_to_base64 } = await import("@/services/crypto/envelope");
const { prefetch_attachment_meta, clear_attachment_meta_cache } =
  await import("@/services/attachment_meta_cache");

const { clear_attachment_preview_cache, prefetch_attachment_previews } =
  await import("@/services/attachment_preview_cache");
const { encrypt_data_with_session_key } =
  await import("@/services/crypto/attachment_crypto");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const SHOWN_MESSAGE = "8c1f0a55-0000-4000-8000-0000000012ab";
const OTHER_MESSAGE = "8c1f0a55-0000-4000-8000-0000000012cd";
const ROW_ID = "att-image-1";

async function image_row(mail_item_id: string) {
  const key = crypto.getRandomValues(new Uint8Array(32));
  const session = await crypto.subtle.importKey("raw", key, "AES-GCM", false, [
    "encrypt",
  ]);
  const { encrypted, nonce } = await encrypt_data_with_session_key(
    new Uint8Array([0x89, 0x50, 0x4e, 0x47, 1, 2, 3, 4]).buffer,
    session,
    0,
  );

  return {
    id: ROW_ID,
    mail_item_id,
    seq_num: 0,
    size_bytes: 8,
    meta_nonce: array_to_base64(new Uint8Array(12)),
    encrypted_meta: array_to_base64(
      new TextEncoder().encode(
        JSON.stringify({
          filename: "photo.png",
          content_type: "image/png",
          session_key: array_to_base64(key),
        }),
      ),
    ),
    encrypted_data: array_to_base64(new Uint8Array(encrypted)),
    data_nonce: array_to_base64(nonce),
  };
}

type ImageRow = Awaited<ReturnType<typeof image_row>>;

let rows: Record<string, ImageRow[]> = {};
let root: Root | null = null;
let container: HTMLDivElement | null = null;

async function show_message(mail_item_id: string) {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);

  await act(async () => {
    root!.render(<AttachmentList mail_item_id={mail_item_id} />);
  });
  await act(async () => {
    await vi.waitFor(() =>
      expect(container!.textContent).toContain("photo.png"),
    );
  });
}

function shown_images(): (string | null)[] {
  return Array.from(container!.querySelectorAll("img")).map((image) =>
    image.getAttribute("src"),
  );
}

describe("AttachmentList image previews", () => {
  beforeEach(async () => {
    clear_attachment_meta_cache();
    clear_attachment_preview_cache();
    rows = {
      [SHOWN_MESSAGE]: [await image_row(SHOWN_MESSAGE)],
      [OTHER_MESSAGE]: [await image_row(OTHER_MESSAGE)],
    };
    get_attachment_mock.mockResolvedValue({ data: null });
    list_attachments_mock.mockImplementation(async (id: string) => ({
      data: {
        attachments: id === OTHER_MESSAGE ? rows[id] : [],
        total: 1,
      },
    }));
    batch_attachment_meta_mock.mockImplementation(async (ids: string[]) => ({
      data: {
        items: Object.fromEntries(
          ids.map((id) => [
            id,
            rows[id].map(({ encrypted_data: _, ...row }) => row),
          ]),
        ),
      },
    }));

    Object.defineProperty(URL, "createObjectURL", {
      configurable: true,
      writable: true,
      value: () => "blob:other-message",
    });
    Object.defineProperty(URL, "revokeObjectURL", {
      configurable: true,
      writable: true,
      value: () => {},
    });
  });

  afterEach(() => {
    if (root) act(() => root!.unmount());
    container?.remove();
    root = null;
    container = null;
    clear_attachment_preview_cache();
    clear_attachment_meta_cache();
  });

  it("shows a prepared preview in its own message", async () => {
    await prefetch_attachment_previews(OTHER_MESSAGE);
    await prefetch_attachment_meta([OTHER_MESSAGE]);
    await show_message(OTHER_MESSAGE);

    expect(shown_images()).toContain("blob:other-message");
  });

  it("keeps a preview out of another message that reuses the row id", async () => {
    await prefetch_attachment_previews(OTHER_MESSAGE);
    await prefetch_attachment_meta([SHOWN_MESSAGE]);
    await show_message(SHOWN_MESSAGE);

    expect(shown_images()).not.toContain("blob:other-message");
  });
});

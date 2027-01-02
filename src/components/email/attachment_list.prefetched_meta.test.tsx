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
  get_unconfirmed_attachment_entry: () => null,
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
const { prefetch_attachment_meta, clear_attachment_meta_cache } = await import(
  "@/services/attachment_meta_cache"
);

const { clear_attachment_preview_cache } =
  await import("@/services/attachment_preview_cache");
const { encrypt_data_with_session_key } =
  await import("@/services/crypto/attachment_crypto");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const MAIL_ITEM_ID = "8c1f0a55-0000-4000-8000-0000000012ab";

function meta_payload(session_key = "") {
  return {
    data: {
      items: {
        [MAIL_ITEM_ID]: [
          {
            id: "att-meta-1",
            mail_item_id: MAIL_ITEM_ID,
            seq_num: 0,
            size_bytes: 24,
            meta_nonce: array_to_base64(new Uint8Array(12)),
            encrypted_meta: array_to_base64(
              new TextEncoder().encode(
                JSON.stringify({
                  filename: "statement.pdf",
                  content_type: "application/pdf",
                  session_key,
                }),
              ),
            ),
          },
        ],
      },
    },
  };
}

let root: Root | null = null;
let container: HTMLDivElement | null = null;

describe("AttachmentList with prefetched attachment metadata", () => {
  beforeEach(() => {
    clear_attachment_meta_cache();
    list_attachments_mock.mockReset();
    get_attachment_mock.mockReset();
    batch_attachment_meta_mock.mockReset();
    list_attachments_mock.mockResolvedValue({
      data: { attachments: [], total: 0 },
    });
    batch_attachment_meta_mock.mockResolvedValue(meta_payload());

    Object.defineProperty(URL, "createObjectURL", {
      configurable: true,
      writable: true,
      value: () => "blob:mock",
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
    vi.restoreAllMocks();
    clear_attachment_preview_cache();
    clear_attachment_meta_cache();
  });

  it("downloads the requested file when the batch only returned metadata", async () => {
    const key = crypto.getRandomValues(new Uint8Array(32));
    const session = await crypto.subtle.importKey(
      "raw",
      key,
      "AES-GCM",
      false,
      ["encrypt"],
    );
    const bytes = new TextEncoder().encode("test document");
    const { encrypted, nonce } = await encrypt_data_with_session_key(
      bytes.buffer,
      session,
      0,
    );
    const payload = meta_payload(array_to_base64(key));
    const row = {
      ...payload.data.items[MAIL_ITEM_ID][0],
      encrypted_data: "",
      data_nonce: array_to_base64(nonce),
    };

    batch_attachment_meta_mock.mockResolvedValue(payload);
    list_attachments_mock.mockResolvedValue({
      data: { attachments: [row], total: 1 },
    });
    get_attachment_mock.mockResolvedValue({
      data: {
        ...row,
        encrypted_data: array_to_base64(new Uint8Array(encrypted)),
      },
    });

    await prefetch_attachment_meta([MAIL_ITEM_ID]);
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);

    await act(async () => {
      root!.render(<AttachmentList mail_item_id={MAIL_ITEM_ID} />);
    });

    const saved: string[] = [];
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(
      function (this: HTMLAnchorElement) {
        saved.push(this.download);
      },
    );
    const button = container.querySelector<HTMLButtonElement>(
      'button[title="Download statement.pdf"]',
    );

    expect(button).not.toBeNull();
    await act(async () => {
      button!.click();
      await vi.waitFor(() =>
        expect(get_attachment_mock).toHaveBeenCalledWith(row.id, MAIL_ITEM_ID),
      );
      await vi.waitFor(() => expect(saved).toEqual(["statement.pdf"]));
    });
  });

  it("renders the chips without another metadata request", async () => {
    await prefetch_attachment_meta([MAIL_ITEM_ID]);

    expect(batch_attachment_meta_mock).toHaveBeenCalledTimes(1);

    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);

    act(() => {
      root!.render(<AttachmentList mail_item_id={MAIL_ITEM_ID} />);
    });

    expect(container.textContent).toContain("statement.pdf");

    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(container.textContent).toContain("statement.pdf");
    expect(container.querySelector(".animate-pulse")).toBeNull();
    expect(batch_attachment_meta_mock).toHaveBeenCalledTimes(1);
  });
});

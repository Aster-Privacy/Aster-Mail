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

const render_pdf_thumbnail_mock = vi.fn();

class LockedPdfError extends Error {}

vi.mock("@/lib/pdf_utils", () => ({
  can_render_pdf_thumbnails: () => true,
  is_pdf_password_error: (caught: unknown) => caught instanceof LockedPdfError,
  render_pdf_thumbnail: (...args: unknown[]) =>
    render_pdf_thumbnail_mock(...args),
}));

vi.mock("@/components/common/encryption_info_dropdown", () => ({
  EncryptionInfoDropdown: () => null,
}));

vi.mock("@/components/email/pdf_preview_modal", () => ({
  PdfPreviewModal: () => null,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  on_vault_cleared: vi.fn(),
  on_vault_stored: () => () => {},
  get_passphrase_bytes: () => new Uint8Array(32).fill(9),
  get_vault_from_memory: () => null,
}));

vi.mock("@/services/crypto/key_manager", () => ({
  encrypt_message_multi: vi.fn(),
  decrypt_message_with_any_key: vi.fn(),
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
const { clear_attachment_meta_cache } =
  await import("@/services/attachment_meta_cache");
const { clear_attachment_preview_cache } =
  await import("@/services/attachment_preview_cache");
const { encrypt_data_with_session_key } =
  await import("@/services/crypto/attachment_crypto");
const { clear_attachment_keys, register_sealed_attachment_manifest } =
  await import("@/services/crypto/inbound_attachment_keys");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const MESSAGE = "8c1f0a55-0000-4000-8000-0000000012ef";
const ROW_ID = "att-image-1";

const new_key = (): Uint8Array => crypto.getRandomValues(new Uint8Array(32));

const PNG = { filename: "photo.png", content_type: "image/png" };
const PDF = { filename: "report.pdf", content_type: "application/pdf" };

async function file_row(
  seq_num: number,
  key: Uint8Array,
  marker: number,
  file = PNG,
) {
  const session = await crypto.subtle.importKey("raw", key, "AES-GCM", false, [
    "encrypt",
  ]);
  const { encrypted, nonce } = await encrypt_data_with_session_key(
    new Uint8Array([0x89, 0x50, 0x4e, 0x47, marker]).buffer,
    session,
    seq_num,
  );

  return {
    id: ROW_ID,
    mail_item_id: MESSAGE,
    seq_num,
    size_bytes: 5,
    created_at: "2026-07-01T00:00:00.000Z",
    meta_nonce: array_to_base64(new Uint8Array(12)),
    encrypted_meta: array_to_base64(
      new TextEncoder().encode(
        JSON.stringify({
          ...file,
          session_key: array_to_base64(key),
        }),
      ),
    ),
    encrypted_data: array_to_base64(new Uint8Array(encrypted)),
    data_nonce: array_to_base64(nonce),
  };
}

function list_key(key: Uint8Array, file = PNG): void {
  register_sealed_attachment_manifest(MESSAGE, [
    {
      seq: 0,
      key: array_to_base64(key),
      ...file,
    },
  ]);
}

let rows: Awaited<ReturnType<typeof file_row>>[] = [];
let made = 0;
let root: Root | null = null;
let container: HTMLDivElement | null = null;

async function render_list(is_unopened = false) {
  await act(async () => {
    root!.render(
      <AttachmentList is_unopened={is_unopened} mail_item_id={MESSAGE} />,
    );
  });
}

function shown_images(): (string | null)[] {
  return Array.from(container!.querySelectorAll("img")).map((image) =>
    image.getAttribute("src"),
  );
}

function open_preview(): Element | null {
  return document.querySelector('[data-testid="image_preview_modal"]');
}

function locked_label(): Element | null {
  return container!.querySelector(
    '[data-testid="attachment-password-protected"]',
  );
}

async function settle(duration_ms = 50) {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, duration_ms));
  });
}

async function wait_for_images(expected: string[]) {
  await vi.waitFor(async () => {
    await settle(10);
    expect(shown_images()).toEqual(expected);
  });
}

describe("AttachmentList previews when the attachment list changes", () => {
  beforeEach(() => {
    clear_attachment_keys();
    clear_attachment_meta_cache();
    clear_attachment_preview_cache();
    made = 0;
    render_pdf_thumbnail_mock
      .mockReset()
      .mockRejectedValue(new Error("no thumbnail"));
    get_attachment_mock.mockReset().mockResolvedValue({ data: null });
    list_attachments_mock.mockReset().mockImplementation(async () => ({
      data: { attachments: rows, total: rows.length },
    }));
    batch_attachment_meta_mock.mockReset().mockImplementation(async () => ({
      data: {
        items: {
          [MESSAGE]: rows.map(({ encrypted_data: _, ...row }) => row),
        },
      },
    }));

    Object.defineProperty(URL, "createObjectURL", {
      configurable: true,
      writable: true,
      value: () => `blob:picture-${++made}`,
    });
    Object.defineProperty(URL, "revokeObjectURL", {
      configurable: true,
      writable: true,
      value: () => {},
    });
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root!.unmount());
    container?.remove();
    root = null;
    container = null;
    clear_attachment_keys();
    clear_attachment_preview_cache();
    clear_attachment_meta_cache();
  });

  it("replaces a shown preview when the sealed list names another key", async () => {
    const first_key = new_key();
    const second_key = new_key();

    rows = [await file_row(0, first_key, 1)];
    list_key(first_key);
    await render_list();
    await wait_for_images(["blob:picture-1"]);

    rows = [await file_row(0, second_key, 2)];
    await act(async () => list_key(second_key));
    expect(shown_images()).not.toContain("blob:picture-1");
    await wait_for_images(["blob:picture-2"]);
  });

  it("drops a shown preview when the file does not match the new key", async () => {
    const first_key = new_key();

    rows = [await file_row(0, first_key, 1)];
    list_key(first_key);
    await render_list();
    await wait_for_images(["blob:picture-1"]);

    await act(async () => list_key(new_key()));
    await settle();

    expect(container!.textContent).toContain("photo.png");
    expect(shown_images()).toEqual([]);
  });

  it("closes an open preview when the attachment list changes", async () => {
    const first_key = new_key();

    rows = [await file_row(0, first_key, 1)];
    list_key(first_key);
    await render_list();
    await wait_for_images(["blob:picture-1"]);
    await act(async () => container!.querySelector("img")!.click());
    expect(open_preview()).not.toBeNull();

    await act(async () => list_key(new_key()));
    await vi.waitFor(async () => {
      await settle(10);
      expect(open_preview()).toBeNull();
    });
  });

  it("tries a PDF thumbnail again when the attachment list changes", async () => {
    const first_key = new_key();
    const second_key = new_key();

    rows = [await file_row(0, first_key, 1, PDF)];
    list_key(first_key, PDF);
    await render_list();
    await vi.waitFor(async () => {
      await settle(10);
      expect(render_pdf_thumbnail_mock).toHaveBeenCalledTimes(1);
    });
    await settle();
    expect(render_pdf_thumbnail_mock).toHaveBeenCalledTimes(1);
    expect(shown_images()).toEqual([]);

    render_pdf_thumbnail_mock.mockResolvedValue("blob:thumbnail");
    rows = [await file_row(0, second_key, 2, PDF)];
    await act(async () => list_key(second_key, PDF));
    await wait_for_images(["blob:thumbnail"]);
  });

  it("drops the locked PDF label when the attachment list changes", async () => {
    const first_key = new_key();
    const second_key = new_key();

    render_pdf_thumbnail_mock.mockRejectedValue(new LockedPdfError());
    rows = [await file_row(0, first_key, 1, PDF)];
    list_key(first_key, PDF);
    await render_list();
    await vi.waitFor(async () => {
      await settle(10);
      expect(locked_label()).not.toBeNull();
    });

    render_pdf_thumbnail_mock.mockRejectedValue(new Error("no thumbnail"));
    rows = [await file_row(0, second_key, 2, PDF)];
    await act(async () => list_key(second_key, PDF));
    await settle();

    expect(container!.textContent).toContain("report.pdf");
    expect(locked_label()).toBeNull();
  });

  it("keeps a shown preview when the same list registers again", async () => {
    const key = new_key();

    rows = [await file_row(0, key, 1)];
    list_key(key);
    await render_list();
    await wait_for_images(["blob:picture-1"]);

    const requests = list_attachments_mock.mock.calls.length;

    await act(async () => list_key(key));
    expect(shown_images()).toEqual(["blob:picture-1"]);
    await settle();

    expect(shown_images()).toEqual(["blob:picture-1"]);
    expect(list_attachments_mock.mock.calls.length).toBe(requests);
  });

  it("ignores a load that started under the earlier list", async () => {
    const first_key = new_key();
    const second_key = new_key();
    const decrypt = crypto.subtle.decrypt.bind(crypto.subtle);
    let release: () => void = () => {};
    const held = new Promise<void>((resolve) => {
      release = resolve;
    });

    const decrypt_spy = vi
      .spyOn(crypto.subtle, "decrypt")
      .mockImplementationOnce(async (...args) => {
        await held;

        return decrypt(...args);
      });

    rows = [await file_row(0, first_key, 1)];
    list_key(first_key);
    await render_list();
    await vi.waitFor(async () => {
      await settle(10);
      expect(decrypt_spy).toHaveBeenCalledTimes(1);
    });

    rows = [await file_row(0, second_key, 2)];
    await act(async () => list_key(second_key));
    await wait_for_images(["blob:picture-1"]);
    await act(async () => release());
    await settle();

    decrypt_spy.mockRestore();
    expect(made).toBe(1);
    expect(shown_images()).toEqual(["blob:picture-1"]);
  });

  it("shows each row its own picture when two rows share an id", async () => {
    rows = [await file_row(0, new_key(), 1), await file_row(1, new_key(), 2)];
    await render_list();
    await vi.waitFor(async () => {
      await settle(10);
      expect(shown_images()).toHaveLength(2);
    });

    expect(new Set(shown_images())).toEqual(
      new Set(["blob:picture-1", "blob:picture-2"]),
    );
  });

  it("prepares previews only once the message is open", async () => {
    rows = [await file_row(0, new_key(), 1)];
    await render_list(true);
    await settle();

    expect(container!.textContent).toContain("photo.png");
    expect(shown_images()).toEqual([]);
    expect(made).toBe(0);

    await render_list();
    await wait_for_images(["blob:picture-1"]);
  });
});

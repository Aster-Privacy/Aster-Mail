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
const batch_attachment_meta_mock = vi.fn();

vi.mock("@/services/api/attachments", () => ({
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
  on_vault_stored: () => () => {},
  get_passphrase_bytes: () => new Uint8Array(32).fill(9),
  get_vault_from_memory: () => null,
  on_vault_cleared: vi.fn(),
}));

vi.mock("@/services/crypto/key_manager", () => ({
  encrypt_message_multi: vi.fn(),
  decrypt_message_with_any_key: vi.fn(),
}));

const { AttachmentList } = await import("./attachment_list");

vi.mock("@/services/crypto/envelope", async (importOriginal) => {
  const envelope =
    await importOriginal<typeof import("@/services/crypto/envelope")>();

  return {
    ...envelope,
    decrypt_envelope_with_bytes: async (encoded: string) =>
      JSON.parse(new TextDecoder().decode(envelope.base64_to_array(encoded))),
  };
});

const { array_to_base64 } = await import("@/services/crypto/envelope");
const { prefetch_attachment_meta, clear_attachment_meta_cache } =
  await import("@/services/attachment_meta_cache");
const {
  register_envelope_attachment_keys,
  settle_attachment_manifest,
  clear_attachment_keys,
} = await import("@/services/crypto/inbound_attachment_keys");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const MAIL_ITEM_ID = "8c1f0a55-0000-4000-8000-0000000034cd";

function meta_row(seq_num: number, filename: string) {
  return {
    id: `att-meta-${seq_num}`,
    mail_item_id: MAIL_ITEM_ID,
    seq_num,
    size_bytes: 24,
    meta_nonce: array_to_base64(new Uint8Array(12)),
    encrypted_meta: array_to_base64(
      new TextEncoder().encode(
        JSON.stringify({
          filename,
          content_type: "application/pdf",
          session_key: "",
        }),
      ),
    ),
  };
}

function other_message_row() {
  return {
    ...meta_row(0, "other.pdf"),
    id: "att-meta-other",
    mail_item_id: "8c1f0a55-0000-4000-8000-0000000099ff",
  };
}

function answer_with_other_row(): void {
  batch_attachment_meta_mock.mockResolvedValue({
    data: {
      items: {
        [MAIL_ITEM_ID]: [other_message_row(), meta_row(0, "statement.pdf")],
      },
    },
  });
}

function list_first_row_only(): void {
  register_envelope_attachment_keys(MAIL_ITEM_ID, {
    attachment_keys: [
      { seq: 0, key: array_to_base64(new Uint8Array(32).fill(1)) },
    ],
  });
}

async function render_list(envelope_source?: string): Promise<HTMLDivElement> {
  const host = document.createElement("div");

  document.body.appendChild(host);
  container = host;
  root = createRoot(host);

  act(() => {
    root!.render(
      <AttachmentList
        envelope_source={envelope_source}
        mail_item_id={MAIL_ITEM_ID}
      />,
    );
  });

  await act(async () => {
    for (let turn = 0; turn < 12; turn++) await Promise.resolve();
  });

  return host;
}

let root: Root | null = null;
let container: HTMLDivElement | null = null;

describe("AttachmentList for mail whose envelope lists keys", () => {
  beforeEach(() => {
    clear_attachment_keys();
    clear_attachment_meta_cache();
    list_attachments_mock.mockReset();
    batch_attachment_meta_mock.mockReset();
    list_attachments_mock.mockResolvedValue({
      data: { attachments: [], total: 0 },
    });
    batch_attachment_meta_mock.mockResolvedValue({
      data: {
        items: {
          [MAIL_ITEM_ID]: [
            meta_row(0, "statement.pdf"),
            meta_row(1, "planted.pdf"),
          ],
        },
      },
    });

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
    clear_attachment_meta_cache();
    clear_attachment_keys();
  });

  it("shows every row when the envelope lists no keys", async () => {
    await prefetch_attachment_meta([MAIL_ITEM_ID]);

    const host = await render_list();

    expect(host.textContent).toContain("statement.pdf");
    expect(host.textContent).toContain("planted.pdf");
  });

  it.each([
    ["the shown envelope", "envelope_a", false],
    ["another envelope", "envelope_b", true],
    ["an envelope that is not known", undefined, true],
  ])(
    "compares a list that arrives later with %s",
    async (_name, envelope_source, is_marked) => {
      const host = await render_list(envelope_source);

      await act(async () => {
        settle_attachment_manifest(
          MAIL_ITEM_ID,
          [
            {
              seq: 0,
              key: array_to_base64(new Uint8Array(32).fill(1)),
              filename: "statement.pdf",
              content_type: "application/pdf",
              size: 24,
              sha256: "a".repeat(64),
            },
          ],
          "envelope_a",
        );
        for (let turn = 0; turn < 12; turn++) await Promise.resolve();
      });

      expect(host.textContent).toContain("statement.pdf");
      expect(
        host.querySelector('[data-testid="attachment_unverified"]') !== null,
      ).toBe(is_marked);
    },
  );

  it("hides a row the envelope does not list", async () => {
    list_first_row_only();

    const host = await render_list();

    expect(host.textContent).toContain("statement.pdf");
    expect(host.textContent).not.toContain("planted.pdf");
  });

  it("hides an unlisted row that was cached before the envelope opened", async () => {
    await prefetch_attachment_meta([MAIL_ITEM_ID]);

    list_first_row_only();

    const host = await render_list();

    expect(host.textContent).toContain("statement.pdf");
    expect(host.textContent).not.toContain("planted.pdf");
  });

  it("hides a row of another message", async () => {
    answer_with_other_row();
    list_first_row_only();

    const host = await render_list();

    expect(host.textContent).toContain("statement.pdf");
    expect(host.textContent).not.toContain("other.pdf");
  });

  it("hides a row of another message when the envelope lists no keys", async () => {
    answer_with_other_row();

    const host = await render_list();

    expect(host.textContent).toContain("statement.pdf");
    expect(host.textContent).not.toContain("other.pdf");
  });

  it.each([
    ["on open", false],
    ["when prefetched", true],
  ])(
    "shows the sealed name for a row whose message ID is in capitals %s",
    async (_label, prefetched) => {
      batch_attachment_meta_mock.mockResolvedValue({
        data: {
          items: {
            [MAIL_ITEM_ID]: [
              {
                ...meta_row(0, "replaced.pdf"),
                mail_item_id: MAIL_ITEM_ID.toUpperCase(),
              },
            ],
          },
        },
      });
      register_envelope_attachment_keys(MAIL_ITEM_ID, {
        attachment_keys: [
          {
            seq: 0,
            key: array_to_base64(new Uint8Array(32).fill(1)),
            filename: "statement.pdf",
          },
        ],
      });
      if (prefetched) await prefetch_attachment_meta([MAIL_ITEM_ID]);

      const host = await render_list();

      expect(host.textContent).toContain("statement.pdf");
      expect(host.textContent).not.toContain("replaced.pdf");
    },
  );

  it("hides a prefetched row of another message", async () => {
    answer_with_other_row();
    list_first_row_only();
    await prefetch_attachment_meta([MAIL_ITEM_ID]);

    const host = await render_list();

    expect(host.textContent).toContain("statement.pdf");
    expect(host.textContent).not.toContain("other.pdf");
  });

  it("hides a row of another message when only the full listing answers", async () => {
    const payload = { encrypted_data: "", data_nonce: "" };

    batch_attachment_meta_mock.mockResolvedValue({ data: null });
    list_attachments_mock.mockResolvedValue({
      data: {
        attachments: [
          { ...other_message_row(), ...payload },
          { ...meta_row(0, "statement.pdf"), ...payload },
        ],
        total: 2,
      },
    });
    list_first_row_only();

    const host = await render_list();

    expect(host.textContent).toContain("statement.pdf");
    expect(host.textContent).not.toContain("other.pdf");
  });
});

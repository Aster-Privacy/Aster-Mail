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
import type { DecryptedThreadMessage } from "@/types/thread";
import type { ReactNode } from "react";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const batch_attachment_meta_mock = vi.hoisted(() => vi.fn());

vi.mock("@/services/crypto/attachment_meta_v2", async (original) => ({
  ...(await original<typeof import("@/services/crypto/attachment_meta_v2")>()),
  open_attachment_meta_v2: async (fixture: string) => {
    try {
      return JSON.parse(
        new TextDecoder().decode(
          Uint8Array.from(atob(fixture), (c) => c.charCodeAt(0)),
        ),
      );
    } catch {
      return null;
    }
  },
}));

vi.mock("@/services/api/attachments", () => ({
  list_attachments: vi.fn(),
  batch_attachment_meta: (...args: unknown[]) =>
    batch_attachment_meta_mock(...args),
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  on_vault_stored: () => () => {},
  on_vault_cleared: () => () => {},
  get_passphrase_bytes: () => new Uint8Array(32).fill(9),
  get_vault_from_memory: () => null,
}));

vi.mock("@/services/crypto/key_manager", () => ({
  encrypt_message_multi: vi.fn(),
  decrypt_message_with_any_key: vi.fn(),
}));

vi.mock("@/components/email/sandboxed_email_renderer", () => ({
  get_cached_iframe_height: () => undefined,
  SandboxedEmailRenderer: () => <div data-testid="message-body" />,
}));

vi.mock("@/components/email/banners/translation_banner", () => ({
  TranslationBanner: () => null,
}));

vi.mock("@/components/email/hooks/use_email_translation", () => ({
  use_email_translation: () => ({ on_document_ready: undefined }),
}));

vi.mock("@/lib/phishing_analyzer", () => ({
  analyze_email_content: () => new Promise(() => {}),
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));

vi.mock("@/hooks/use_alias_delivery", () => ({
  normalize_alias_candidates: () => "",
  use_alias_delivery: () => null,
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth_safe: () => null,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("@/components/mobile/mobile_bottom_sheet", () => ({
  MobileBottomSheet: ({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ),
}));

vi.mock("@/components/common/encryption_info_dropdown", () => ({
  EncryptionInfoDropdown: () => null,
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: () => {} }));

const download_attachment_by_id_mock = vi.hoisted(() => vi.fn());

vi.mock("@/utils/attachment_download", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  download_attachment_by_id: (...args: unknown[]) =>
    download_attachment_by_id_mock(...args),
}));

const settings = vi.hoisted(() => ({
  preferences: {} as Record<string, unknown>,
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => settings,
}));

const { DEFAULT_PREFERENCES } = await import("@/services/api/preferences");
const { MobileThreadMessage } = await import("./mobile_thread_message");
const { ATTACHMENT_META_V2_NONCE } =
  await import("@/services/crypto/attachment_meta_v2");
const { array_to_base64 } = await import("@/services/crypto/envelope");
const { clear_attachment_meta_cache } =
  await import("@/services/attachment_meta_cache");
const { clear_attachment_keys, register_sealed_attachment_manifest } =
  await import("@/services/crypto/inbound_attachment_keys");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const MAIL_ITEM_ID = "7c4f0a55-0000-4000-8000-00000000a771";

function readable_meta(filename: string, content_type: string): string {
  return array_to_base64(
    new TextEncoder().encode(
      JSON.stringify({ filename, content_type, session_key: "" }),
    ),
  );
}

function unreadable_meta(): string {
  return array_to_base64(new Uint8Array(48).fill(173));
}

function meta_payload(
  rows: { seq_num: number; encrypted_meta: string; meta_nonce?: string }[],
) {
  return {
    data: {
      items: {
        [MAIL_ITEM_ID]: rows.map((row) => ({
          id: `att-${row.seq_num}`,
          mail_item_id: MAIL_ITEM_ID,
          seq_num: row.seq_num,
          size_bytes: 2048,
          meta_nonce: row.meta_nonce ?? ATTACHMENT_META_V2_NONCE,
          encrypted_meta: row.encrypted_meta,
        })),
      },
    },
  };
}

function make_message(): DecryptedThreadMessage {
  return {
    id: MAIL_ITEM_ID,
    item_type: "received",
    sender_name: "Teammate",
    sender_email: "teammate@astermail.org",
    subject: "Quarterly files",
    body: "<p>Files attached.</p>",
    timestamp: "2026-12-07T12:00:00.000Z",
    is_read: true,
    is_starred: false,
    is_deleted: false,
    is_external: false,
  };
}

let root: Root | null = null;
let container: HTMLDivElement | null = null;

beforeEach(() => {
  settings.preferences = { ...DEFAULT_PREFERENCES };
  clear_attachment_meta_cache();
  clear_attachment_keys();
  batch_attachment_meta_mock.mockReset();
  download_attachment_by_id_mock.mockReset();
  download_attachment_by_id_mock.mockResolvedValue(undefined);
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
  clear_attachment_meta_cache();
  clear_attachment_keys();
});

async function settle(): Promise<void> {
  for (let turn = 0; turn < 20; turn++) {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));
    });
  }
}

async function render_message(message = make_message()): Promise<void> {
  act(() => {
    root!.render(
      <MobileThreadMessage
        is_expanded
        format_detail={() => "Dec 7, 2026"}
        is_own_message={false}
        load_remote_content={false}
        message={message}
        on_external_content_detected={() => {}}
        on_forward={() => {}}
        on_open_menu={() => {}}
        on_reply={() => {}}
        on_toggle={() => {}}
        t={(key) => key}
      />,
    );
  });
  await settle();
}

function download_buttons(): HTMLButtonElement[] {
  return Array.from(
    container?.querySelectorAll<HTMLButtonElement>(
      'button[aria-label="common.download"]',
    ) ?? [],
  );
}

describe("MobileThreadMessage attachments", () => {
  it("lists every file with a download button", async () => {
    batch_attachment_meta_mock.mockResolvedValue(
      meta_payload([
        {
          seq_num: 0,
          encrypted_meta: readable_meta("budget.xlsx", "application/zip"),
        },
        {
          seq_num: 1,
          encrypted_meta: readable_meta("photo.jpg", "image/jpeg"),
        },
      ]),
    );

    await render_message();

    expect(container?.textContent).toContain("budget.xlsx");
    expect(container?.textContent).toContain("photo.jpg");
    expect(download_buttons()).toHaveLength(2);

    await act(async () => {
      download_buttons()[0].click();
    });
    await settle();

    expect(download_attachment_by_id_mock).toHaveBeenCalledWith(
      "att-0",
      MAIL_ITEM_ID,
      undefined,
      expect.any(Function),
    );
  });

  it.each([
    ["the shown envelope", "envelope_a", false],
    ["another envelope", "envelope_b", true],
  ])(
    "compares the sealed list with %s",
    async (_name, envelope_source, is_marked) => {
      batch_attachment_meta_mock.mockResolvedValue(
        meta_payload([{ seq_num: 0, encrypted_meta: unreadable_meta() }]),
      );
      await render_message({ ...make_message(), envelope_source });

      await act(async () => {
        register_sealed_attachment_manifest(
          MAIL_ITEM_ID,
          [
            {
              seq: 0,
              key: "c2VhbGVkLWtleQ==",
              filename: "contract_v2.pdf",
              content_type: "application/pdf",
              size: 2048,
              sha256: "a".repeat(64),
            },
          ],
          "envelope_a",
        );
      });
      await settle();

      expect(container?.textContent).toContain("contract_v2.pdf");
      expect(
        container?.textContent?.includes("mail.email_auth_unverified"),
      ).toBe(is_marked);

      await act(async () => {
        download_buttons()[0].click();
      });
      await settle();

      expect(download_attachment_by_id_mock).toHaveBeenCalledWith(
        "att-0",
        MAIL_ITEM_ID,
        envelope_source,
        expect.any(Function),
      );
    },
  );

  it("shows files whose details are not readable yet, then names them once their keys arrive", async () => {
    batch_attachment_meta_mock.mockResolvedValue(
      meta_payload([{ seq_num: 0, encrypted_meta: unreadable_meta() }]),
    );

    await render_message();

    expect(container?.textContent).toContain("common.encrypted_attachment");
    expect(download_buttons()).toHaveLength(1);

    await act(async () => {
      register_sealed_attachment_manifest(MAIL_ITEM_ID, [
        {
          seq: 0,
          key: "c2VhbGVkLWtleQ==",
          filename: "contract_v2.pdf",
          content_type: "application/pdf",
          size: 2048,
          sha256: "a".repeat(64),
        },
      ]);
    });
    await settle();

    expect(container?.textContent).toContain("contract_v2.pdf");
    expect(container?.textContent).not.toContain("common.encrypted_attachment");
    expect(download_buttons()).toHaveLength(1);
  });

  it("marks an imported file as unverified", async () => {
    batch_attachment_meta_mock.mockResolvedValue(
      meta_payload([
        {
          seq_num: 0,
          encrypted_meta: readable_meta("statement.pdf", "application/pdf"),
          meta_nonce: array_to_base64(new Uint8Array(12)),
        },
      ]),
    );

    await render_message();

    expect(container?.textContent).toContain("mail.email_auth_unverified");
  });

  it("marks a file once its download turns out to be unverified", async () => {
    batch_attachment_meta_mock.mockResolvedValue(
      meta_payload([
        {
          seq_num: 0,
          encrypted_meta: readable_meta("budget.xlsx", "application/zip"),
        },
      ]),
    );
    download_attachment_by_id_mock.mockResolvedValue({ is_unverified: true });

    await render_message();

    expect(container?.textContent).not.toContain("mail.email_auth_unverified");

    await act(async () => {
      download_buttons()[0].click();
    });
    await settle();

    expect(container?.textContent).toContain("mail.email_auth_unverified");
  });

  it("shows no file list for a message without files", async () => {
    batch_attachment_meta_mock.mockResolvedValue(meta_payload([]));

    await render_message();

    expect(download_buttons()).toHaveLength(0);
  });
});

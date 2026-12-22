// SPDX-FileCopyrightText: 2026 Aster Communications Inc.
// SPDX-License-Identifier: AGPL-3.0-or-later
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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { beforeEach, afterEach, describe, it, expect, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  preferences: {
    auto_save_drafts: true,
    compose_mode: "rich_text",
    signature_mode: "off",
    show_badges_in_signature: false,
    show_aster_branding: false,
    low_network_mode: false,
    strip_exif_on_compose: true,
  } as Record<string, unknown>,
  save_draft: vi.fn(),
  show_toast: vi.fn(),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: mocks.preferences }),
}));
vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: { email: "me@astermail.org" }, vault: {} }),
}));
vi.mock("@/contexts/signatures_context", () => ({
  use_signatures: () => ({
    default_signature: null,
    get_formatted_signature: () => "",
    resolve_signature: () => null,
  }),
}));
vi.mock("@/stores/my_badge_prefs_store", () => ({
  use_my_badge_prefs: () => null,
}));
vi.mock("@/services/api/user", () => ({
  fetch_my_badges: async () => ({ data: [] }),
}));
vi.mock("@/hooks/use_suggestion_contacts", () => ({
  use_suggestion_contacts: () => [],
}));
vi.mock("@/services/api/recent_recipients", () => ({
  list_recent_recipients: async () => ({ data: null }),
  decrypt_recent_recipients: async () => [],
}));
vi.mock("@/hooks/use_sender_aliases", () => ({
  use_sender_aliases: () => ({ sender_options: [], loading: false }),
  is_signature_bindable_sender_type: () => false,
}));
vi.mock("@/hooks/use_preferred_sender_ready", () => ({
  use_preferred_sender_ready: () => true,
}));
vi.mock("@/hooks/use_ghost_mode", () => ({
  use_ghost_mode: () => ({ is_ghost_enabled: false }),
}));
vi.mock("@/hooks/use_ghost_sender_binding", () => ({
  use_ghost_sender_binding: () => vi.fn(),
}));
vi.mock("@/services/recipient_classification", () => ({
  begin_recipient_classification_session: vi.fn(),
  is_internal_recipient: () => true,
  use_recipient_classification: vi.fn(),
}));
vi.mock("@/services/crypto/encrypted_drafts", () => ({
  draft_manager: {
    load_context: () => "context-1",
    create_context: () => "context-1",
    set_context_owner: () => undefined,
    clear_context: vi.fn(),
    get_context: () => null,
    await_pending_save: async () => {},
    delete_draft: async () => {},
    save_draft: mocks.save_draft,
  },
}));
vi.mock("@/components/compose/use_compose_send", () => ({
  use_compose_send: () => ({
    handle_send: vi.fn(),
    handle_scheduled_send: vi.fn(),
    is_sending: false,
    pgp_enabled: false,
    pgp_override: null,
    toggle_pgp: vi.fn(),
    queued_email_id: null,
    set_queued_email_id: vi.fn(),
  }),
}));
vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ limits: {}, is_feature_locked: () => false }),
}));
vi.mock("@/services/forward_attachments", () => ({
  load_forward_attachments: async () => [],
}));
vi.mock("@/services/api/csrf", () => ({ has_csrf_token: () => true }));
vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: mocks.show_toast,
}));

import { use_compose, type UseComposeReturn } from "./use_compose";

import type { EditDraftData } from "@/components/compose/compose_shared";

import {
  ascii_bytes,
  build_photo,
  contains_text,
  exif_segment,
  jpeg_segment,
  to_base64,
} from "@/lib/__fixtures__/jpeg_photo";

const photo = build_photo({ before_scan: exif_segment(1) });

let root: Root;
let hook: UseComposeReturn;

function Probe({ edit_draft }: { edit_draft: EditDraftData }) {
  hook = use_compose({
    on_close: () => {},
    edit_draft,
    session_storage_key: "compose-draft-photos",
  });

  return (
    <div
      ref={(el) => {
        (
          hook.message_textarea_ref as { current: HTMLDivElement | null }
        ).current = el;
      }}
      contentEditable
    />
  );
}

async function open(bytes: Uint8Array, name: string, mime_type: string) {
  const edit_draft: EditDraftData = {
    id: "draft-1",
    version: 3,
    draft_type: "new",
    to_recipients: [],
    cc_recipients: [],
    bcc_recipients: [],
    subject: "Beach",
    message: "Hello",
    updated_at: "2026-10-06T10:00:00.000Z",
    attachments: [
      {
        id: "file-1",
        name,
        size: "1 KB",
        size_bytes: bytes.byteLength,
        mime_type,
        data_base64: to_base64(bytes),
        content_id: "inline-1",
      },
    ],
  };

  await act(async () => root.render(<Probe edit_draft={edit_draft} />));

  return hook.attachments[0];
}

beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  mocks.show_toast.mockClear();
  mocks.save_draft.mockReset();
  mocks.save_draft.mockResolvedValue({ success: true, id: "draft-1" });
  mocks.preferences.strip_exif_on_compose = true;
  root = createRoot(document.createElement("div"));
});

afterEach(async () => {
  await act(async () => root.unmount());
});

describe("photos in a reopened draft", () => {
  it.each(["image/jpeg", "application/octet-stream"])(
    "cleans a photo stored as %s",
    async (mime_type) => {
      const file = await open(photo, "beach.jpg", mime_type);
      const clean = build_photo({});

      expect(Array.from(new Uint8Array(file.data))).toEqual(Array.from(clean));
      expect(file.size_bytes).toBe(clean.byteLength);
      expect(file.content_id).toBe("inline-1");
      expect(mocks.show_toast).not.toHaveBeenCalled();
    },
  );

  it("cleans a photo whose size stays the same", async () => {
    const source = build_photo({
      before_scan: jpeg_segment(0xe1, [
        ...ascii_bytes("Exif\0\0II"),
        ...[0x2a, 0, 8, 0, 0, 0, 1, 0],
        ...[0x12, 0x01, 3, 0, 1, 0, 0, 0, 6, 0, 0, 0],
        ...ascii_bytes("SPOT"),
      ]),
    });
    const file = await open(source, "beach.jpg", "image/jpeg");

    expect(file.data.byteLength).toBe(source.byteLength);
    expect(contains_text(new Uint8Array(file.data), "SPOT")).toBe(false);
  });

  it("warns when a photo keeps its metadata", async () => {
    await open(build_photo({ scan: false }), "beach.jpg", "image/jpeg");

    expect(mocks.show_toast).toHaveBeenCalledWith(
      "common.metadata_not_removed",
      "warning",
      5000,
    );
  });

  it("leaves other files alone", async () => {
    const bytes = new TextEncoder().encode("%PDF-1.7");
    const file = await open(bytes, "plan.pdf", "application/pdf");

    expect(Array.from(new Uint8Array(file.data))).toEqual(Array.from(bytes));
    expect(mocks.show_toast).not.toHaveBeenCalled();
  });

  it("keeps the photo as saved when the setting is off", async () => {
    mocks.preferences.strip_exif_on_compose = false;

    const file = await open(photo, "beach.jpg", "image/jpeg");

    expect(Array.from(new Uint8Array(file.data))).toEqual(Array.from(photo));
  });
});

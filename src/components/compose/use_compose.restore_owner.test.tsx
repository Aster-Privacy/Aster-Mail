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
  } as Record<string, unknown>,
  save_draft: vi.fn(),
  clear_context: vi.fn(),
  load_context: vi.fn((..._args: unknown[]) => "context-1"),
  queued_email_id: null as string | null,
  live: "account-a" as string | null,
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
    load_context: mocks.load_context,
    create_context: () => "context-1",
    set_context_owner: () => undefined,
    clear_context: mocks.clear_context,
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
    queued_email_id: mocks.queued_email_id,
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
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

import { use_compose } from "./use_compose";

import { api_client } from "@/services/api/client";
import {
  register_restored_compose,
  restored_compose_ticket_count,
} from "@/hooks/restored_compose_tickets";
import type { EditDraftData } from "@/components/compose/compose_shared";

let root: Root;
const on_close = vi.fn();

function Probe({ edit_draft }: { edit_draft: EditDraftData }) {
  use_compose({
    on_close,
    edit_draft,
    session_storage_key: "compose-owner-draft",
  });

  return <div />;
}

function restored_draft(owner: string): EditDraftData {
  return {
    id: "",
    version: 0,
    draft_type: "new",
    to_recipients: ["alice@example.com"],
    cc_recipients: [],
    bcc_recipients: [],
    subject: "Held subject",
    message: "Held body",
    updated_at: "2026-12-16T10:00:00.000Z",
    is_restored_send: true,
    restore_key: "undo-restore:held-1",
    restore_owner: owner,
  };
}

function ticket() {
  return { report_open: vi.fn(), settle: vi.fn() };
}

async function open(edit_draft: EditDraftData) {
  await act(async () => root.render(<Probe edit_draft={edit_draft} />));
  await act(async () => {
    vi.advanceTimersByTime(5000);
  });
}

beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  vi.useFakeTimers();
  mocks.save_draft.mockReset();
  mocks.save_draft.mockResolvedValue({ success: true, id: "draft-1" });
  mocks.clear_context.mockReset();
  mocks.load_context.mockClear();
  on_close.mockReset();
  mocks.live = "account-a";
  vi.spyOn(api_client, "get_expected_user_id").mockImplementation(
    () => mocks.live,
  );
  root = createRoot(document.createElement("div"));
});

afterEach(async () => {
  await act(async () => root.unmount());
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("a restored compose belongs to the account that held it", () => {
  it("confirms and keeps the window when its owner is live", async () => {
    const held = ticket();

    register_restored_compose("undo-restore:held-1", held);
    await open(restored_draft("account-a"));

    expect(held.settle).toHaveBeenCalledWith("confirmed");
    expect(on_close).not.toHaveBeenCalled();
    expect(mocks.load_context.mock.calls[0]?.[5]).toBe("account-a");
  });

  it("refuses the confirm, closes, and never saves when another account is live", async () => {
    const held = ticket();

    mocks.live = "account-b";
    register_restored_compose("undo-restore:held-1", held);
    await open(restored_draft("account-a"));

    expect(held.settle).not.toHaveBeenCalledWith("confirmed");
    expect(held.settle).toHaveBeenCalledWith("abandoned");
    expect(restored_compose_ticket_count()).toBe(0);
    expect(on_close).toHaveBeenCalled();
    expect(mocks.clear_context).toHaveBeenCalledWith("context-1");
    expect(mocks.load_context.mock.calls[0]?.[5]).toBe("account-a");

    await act(async () => root.unmount());
    root = createRoot(document.createElement("div"));

    expect(mocks.save_draft).not.toHaveBeenCalled();
  });
});

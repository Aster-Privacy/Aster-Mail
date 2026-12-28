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
    compose_mode: "plain_text",
    signature_mode: "auto",
    show_badges_in_signature: false,
    show_aster_branding: false,
    low_network_mode: false,
  } as Record<string, unknown>,
  signature: { id: "sig-1", name: "Work", content: "Best regards, Dana" },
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
    default_signature: mocks.signature,
    get_formatted_signature: (signature: { content: string }) =>
      `<div data-aster-signature="1">${signature.content}</div>`,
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
    save_draft: vi.fn(async () => ({ success: true, id: "draft-1" })),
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
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

import { use_compose, type UseComposeReturn } from "./use_compose";

let root: Root;
let hook: UseComposeReturn;
let editor_el: HTMLDivElement | null = null;

function Probe() {
  hook = use_compose({
    on_close: () => {},
    session_storage_key: "compose-plain-signature",
  });

  return (
    <div
      ref={(el) => {
        editor_el = el;
        (
          hook.message_textarea_ref as { current: HTMLDivElement | null }
        ).current = el;
      }}
      contentEditable
    />
  );
}

async function render() {
  await act(async () => root.render(<Probe />));
  for (let i = 0; i < 5; i++) {
    await act(async () => {
      vi.advanceTimersByTime(10);
    });
  }
}

function count(haystack: string, needle: string): number {
  return haystack.split(needle).length - 1;
}

beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  vi.useFakeTimers();
  Object.defineProperty(HTMLElement.prototype, "innerText", {
    configurable: true,
    set(this: HTMLElement, value: string) {
      this.replaceChildren(
        ...value
          .split("\n")
          .flatMap((line, index) => [
            ...(index > 0 ? [document.createElement("br")] : []),
            ...(line ? [document.createTextNode(line)] : []),
          ]),
      );
    },
  });
  mocks.signature = {
    id: "sig-1",
    name: "Work",
    content: "Best regards, Dana",
  };
  editor_el = null;
  root = createRoot(document.createElement("div"));
});

afterEach(async () => {
  await act(async () => root.unmount());
  delete (HTMLElement.prototype as { innerText?: string }).innerText;
  vi.useRealTimers();
});

describe("signature in a new plain text message", () => {
  it("is added once", async () => {
    await render();

    expect(count(editor_el!.textContent ?? "", "Best regards, Dana")).toBe(1);
    expect(count(hook.message, "Best regards, Dana")).toBe(1);
    expect(hook.message).not.toContain("<");
  });

  it("is replaced when the signature changes", async () => {
    await render();

    mocks.signature = { id: "sig-2", name: "Home", content: "Cheers, Dee" };
    await render();

    expect(count(editor_el!.textContent ?? "", "Best regards, Dana")).toBe(0);
    expect(count(editor_el!.textContent ?? "", "Cheers, Dee")).toBe(1);
    expect(count(hook.message, "Cheers, Dee")).toBe(1);
  });
});

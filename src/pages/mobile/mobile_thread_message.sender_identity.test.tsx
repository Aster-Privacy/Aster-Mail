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

vi.mock("@/components/email/sandboxed_email_renderer", () => ({
  get_cached_iframe_height: () => undefined,
  SandboxedEmailRenderer: (props: {
    sanitized_html: string;
    is_plain_text: boolean;
    load_remote_content: boolean;
  }) => {
    void props;

    return <div data-testid="message-body" />;
  },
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

const settings = vi.hoisted(() => ({
  preferences: {} as Record<string, unknown>,
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => settings,
}));

const { DEFAULT_PREFERENCES } = await import("@/services/api/preferences");
const { MobileThreadMessage } = await import("./mobile_thread_message");
const { clear_ratchet_verification_status, record_message_sender_identity } =
  await import("@/services/crypto/ratchet_verification_status");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const base_message: DecryptedThreadMessage = {
  id: "0199a1b2-0000-7000-8000-000000000002",
  item_type: "received",
  sender_name: "Robin",
  sender_email: "robin@astermail.org",
  subject: "Lunch",
  body: "See you at noon.",
  html_content: "<p>See you at noon.</p>",
  timestamp: "2026-12-10T09:00:00.000Z",
  is_read: true,
  is_starred: false,
  is_deleted: false,
  is_external: false,
};

let root: Root | null = null;
let container: HTMLDivElement | null = null;

beforeEach(() => {
  vi.useFakeTimers();
  settings.preferences = { ...DEFAULT_PREFERENCES };
  clear_ratchet_verification_status();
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
  vi.useRealTimers();
  clear_ratchet_verification_status();
});

async function render_message(
  message: DecryptedThreadMessage,
  on_toggle: () => void = () => {},
  is_expanded = true,
): Promise<void> {
  act(() => {
    root!.render(
      <MobileThreadMessage
        format_detail={() => "Dec 10, 2026"}
        is_expanded={is_expanded}
        is_own_message={false}
        load_remote_content={false}
        message={message}
        on_forward={() => {}}
        on_open_menu={() => {}}
        on_reply={() => {}}
        on_toggle={on_toggle}
        t={(key) => key}
      />,
    );
  });
  await act(async () => {
    vi.runAllTimers();
  });
}

function mark(): HTMLElement | null {
  return container!.querySelector(
    '[data-testid="message-sender-identity-mark"]',
  );
}

function notice(): HTMLElement | null {
  return container!.querySelector(
    '[data-testid="message-sender-identity-notice"]',
  );
}

describe("MobileThreadMessage sender identity notice", () => {
  it("shows the key mismatch mark on a collapsed message", async () => {
    await render_message(
      { ...base_message, sender_identity: "mismatch" },
      vi.fn(),
      false,
    );
    expect(mark()?.getAttribute("aria-label")).toBe(
      "mail.sender_identity_mismatch",
    );
  });

  it("shows the mark on a collapsed message without expanding it", async () => {
    const on_toggle = vi.fn();

    await render_message(base_message, on_toggle, false);
    expect(mark()).toBe(null);

    await render_message(
      { ...base_message, sender_identity: "unverified" },
      on_toggle,
      false,
    );
    expect(mark()?.getAttribute("aria-label")).toBe(
      "mail.sender_identity_unverified",
    );

    act(() => mark()!.click());
    expect(on_toggle).not.toHaveBeenCalled();
  });

  it("shows neutral text for a first message from a sender", async () => {
    await render_message({ ...base_message, sender_identity: "first_contact" });

    expect(mark()?.getAttribute("aria-label")).toBe(
      "mail.sender_identity_first_contact",
    );
    expect(notice()).toBe(null);
  });

  it("shows the notice for a message the client recorded as unverified", async () => {
    await render_message(base_message);
    expect(notice()).toBe(null);
    expect(mark()).toBe(null);

    act(() => record_message_sender_identity(base_message.id, "unverified"));

    expect(mark()?.getAttribute("aria-label")).toBe(
      "mail.sender_identity_unverified",
    );
    expect(notice()).toBe(null);
  });

  it("keeps the notice after eviction when the cached message carries it", async () => {
    record_message_sender_identity(base_message.id, "unverified");
    await render_message({ ...base_message, sender_identity: "unverified" });
    act(() => clear_ratchet_verification_status());

    expect(mark()?.getAttribute("aria-label")).toBe(
      "mail.sender_identity_unverified",
    );
    expect(notice()).toBe(null);
  });

  it("shows nothing for a verified message", async () => {
    record_message_sender_identity(base_message.id, "verified");
    await render_message(base_message);

    expect(notice()).toBe(null);
  });
  it("opens the explanation from the mark without folding the message", async () => {
    const on_toggle = vi.fn();
    await render_message({ ...base_message, sender_identity: "unverified" }, on_toggle);

    act(() => {
      mark()!.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
      );
    });
    act(() => {
      mark()!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    expect(on_toggle).not.toHaveBeenCalled();
    expect(mark()?.getAttribute("aria-expanded")).toBe("true");
    expect(document.body.textContent).toContain(
      "mail.sender_identity_unverified",
    );
  });
});

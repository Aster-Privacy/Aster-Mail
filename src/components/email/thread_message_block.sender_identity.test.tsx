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

vi.mock("@/components/ui/dropdown_menu", () => {
  const Pass = ({ children }: { children?: ReactNode }) => <>{children}</>;
  const Item = ({ children }: { children?: ReactNode }) => (
    <div role="menuitem" tabIndex={-1}>
      {children}
    </div>
  );

  return {
    DropdownMenu: Pass,
    DropdownMenuTrigger: Pass,
    DropdownMenuContent: Pass,
    DropdownMenuItem: Item,
    DropdownMenuSeparator: () => null,
    DropdownMenuSub: Pass,
    DropdownMenuSubTrigger: Pass,
    DropdownMenuSubContent: Pass,
    DropdownMenuLabel: Pass,
  };
});

vi.mock("@/components/email/thread_message_body", () => ({
  ThreadMessageBody: () => null,
}));

vi.mock("@/components/email/attachment_list", () => ({
  AttachmentList: () => null,
}));

vi.mock("@/components/email/thread_message_actions", () => ({
  ThreadMessageActions: () => null,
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

vi.mock("@/components/profile/sender_profile_trigger", () => ({
  SenderProfileTrigger: ({
    children,
    sender_authenticated,
  }: {
    children: ReactNode;
    sender_authenticated?: boolean;
  }) => (
    <span
      data-authenticated={String(sender_authenticated)}
      data-testid="sender-trigger"
    >
      {children}
    </span>
  ),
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

vi.mock("@/hooks/use_date_format", () => ({
  use_date_format: () => ({
    format_email_detail: () => "Oct 5, 2026",
    format_exact_datetime: () => "Oct 5, 2026",
  }),
}));

const settings = vi.hoisted(() => ({
  preferences: {} as Record<string, unknown>,
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => settings,
}));

const { DEFAULT_PREFERENCES } = await import("@/services/api/preferences");
const { ThreadMessageBlock } = await import("./thread_message_block");
const { clear_ratchet_verification_status, record_message_sender_identity } =
  await import("@/services/crypto/ratchet_verification_status");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const base_message: DecryptedThreadMessage = {
  id: "0199a1b2-0000-7000-8000-000000000001",
  item_type: "received",
  sender_name: "Robin",
  sender_email: "robin@astermail.org",
  subject: "Lunch",
  body: "See you at noon.",
  html_content: undefined,
  timestamp: "2026-12-10T09:00:00.000Z",
  is_read: true,
  is_starred: false,
  is_deleted: false,
  is_external: false,
};

let root: Root | null = null;
let container: HTMLDivElement | null = null;

beforeEach(() => {
  settings.preferences = { ...DEFAULT_PREFERENCES };
  clear_ratchet_verification_status();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  root = null;
  container = null;
  clear_ratchet_verification_status();
});

function render_block(
  message: DecryptedThreadMessage,
  is_expanded = true,
  on_toggle: () => void = () => {},
  is_single_message = true,
): void {
  act(() => {
    root!.render(
      <ThreadMessageBlock
        is_expanded={is_expanded}
        is_own_message={message.item_type === "sent"}
        is_single_message={is_single_message}
        message={message}
        on_toggle={on_toggle}
      />,
    );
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

function trigger_states(): (string | undefined)[] {
  return Array.from(
    container!.querySelectorAll<HTMLElement>('[data-testid="sender-trigger"]'),
  ).map((node) => node.dataset.authenticated);
}

describe("ThreadMessageBlock sender identity notice", () => {
  it("shows the key mismatch mark on a collapsed message", () => {
    render_block(
      { ...base_message, sender_identity: "mismatch" },
      false,
      vi.fn(),
      false,
    );
    expect(mark()?.getAttribute("aria-label")).toBe(
      "mail.sender_identity_mismatch",
    );
  });

  it("shows the mark on a collapsed message without expanding it", () => {
    const on_toggle = vi.fn();

    render_block(base_message, false, on_toggle, false);
    expect(mark()).toBe(null);

    render_block(
      { ...base_message, sender_identity: "unverified" },
      false,
      on_toggle,
      false,
    );
    expect(mark()?.getAttribute("aria-label")).toBe(
      "mail.sender_identity_unverified",
    );

    act(() => mark()!.click());
    expect(on_toggle).not.toHaveBeenCalled();
  });

  it("passes the official state to the profile only while marks are shown", () => {
    const official: DecryptedThreadMessage = {
      ...base_message,
      sender_name: "Support",
      sender_email: "support@astermail.org",
      sender_verification: "verified",
    };

    render_block(official);
    expect(trigger_states()).toEqual(["true", "true"]);

    render_block({ ...official, sender_name: "Help (robin@example.com)" });
    expect(trigger_states()).toEqual(["false", "false"]);
  });

  it("shows neutral text for a first message from a sender", () => {
    render_block({ ...base_message, sender_identity: "first_contact" });

    expect(mark()?.getAttribute("aria-label")).toBe(
      "mail.sender_identity_first_contact",
    );
    expect(notice()).toBe(null);
  });

  it("drops the first message text once the open message is verified", () => {
    record_message_sender_identity(base_message.id, "first_contact");
    render_block({ ...base_message, sender_identity: "first_contact" });
    expect(mark()).not.toBe(null);

    act(() => record_message_sender_identity(base_message.id, "verified"));
    expect(mark()).toBe(null);

    act(() => record_message_sender_identity(base_message.id, "first_contact"));
    expect(mark()?.getAttribute("aria-label")).toBe(
      "mail.sender_identity_first_contact",
    );
  });

  it("keeps a carried warning when the open message is verified", () => {
    record_message_sender_identity(base_message.id, "verified");
    render_block({ ...base_message, sender_identity: "unverified" });

    expect(mark()?.getAttribute("aria-label")).toBe(
      "mail.sender_identity_unverified",
    );
  });

  it("shows the notice for a message the client recorded as unverified", () => {
    render_block(base_message);
    expect(notice()).toBe(null);
    expect(mark()).toBe(null);

    act(() => record_message_sender_identity(base_message.id, "unverified"));

    expect(mark()?.getAttribute("aria-label")).toBe(
      "mail.sender_identity_unverified",
    );
    expect(notice()).toBe(null);
  });

  it("keeps the notice after the status store is evicted", () => {
    record_message_sender_identity(base_message.id, "unverified");
    render_block({ ...base_message, sender_identity: "unverified" });
    act(() => clear_ratchet_verification_status());

    expect(mark()?.getAttribute("aria-label")).toBe(
      "mail.sender_identity_unverified",
    );
    expect(notice()).toBe(null);
  });

  it("shows the notice for a message reopened from a cache", () => {
    render_block({ ...base_message, sender_identity: "unverified" });

    expect(mark()?.getAttribute("aria-label")).toBe(
      "mail.sender_identity_unverified",
    );
    expect(notice()).toBe(null);
  });

  it("shows the key mismatch text over the unverified text", () => {
    record_message_sender_identity(base_message.id, "mismatch");
    render_block({ ...base_message, sender_identity: "unverified" });

    expect(notice()?.textContent).toBe("mail.sender_identity_mismatch");
    expect(mark()).toBe(null);
  });

  it("shows nothing for a verified message or one without a status", () => {
    record_message_sender_identity(base_message.id, "verified");
    render_block(base_message);
    expect(notice()).toBe(null);

    render_block({ ...base_message, item_type: "sent" });
    expect(notice()).toBe(null);

    render_block({ ...base_message, system_origin: true });
    expect(notice()).toBe(null);
  });

  it("shows the notice whatever the server says the message is", () => {
    render_block({
      ...base_message,
      system_origin: true,
      sender_identity: "unverified",
    });
    expect(mark()?.getAttribute("aria-label")).toBe(
      "mail.sender_identity_unverified",
    );
    expect(notice()).toBe(null);

    for (const item_type of ["sent", "draft", "scheduled", "inbound", ""]) {
      render_block({
        ...base_message,
        item_type: item_type as DecryptedThreadMessage["item_type"],
        sender_identity: "unverified",
      });
      expect(mark()?.getAttribute("aria-label")).toBe(
        "mail.sender_identity_unverified",
      );
      expect(notice()).toBe(null);
    }
  });

  it("shows a live key mismatch on a message the server marks as system", () => {
    render_block({ ...base_message, system_origin: true });
    act(() => record_message_sender_identity(base_message.id, "mismatch"));

    expect(notice()?.textContent).toBe("mail.sender_identity_mismatch");
  });
});

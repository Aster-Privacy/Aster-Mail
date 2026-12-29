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
import type { ReactElement, ReactNode } from "react";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { GlobeAltIcon, LanguageIcon } from "@heroicons/react/20/solid";

vi.mock("@/components/ui/dropdown_menu", () => {
  const Pass = ({ children }: { children?: ReactNode }) => <>{children}</>;
  const Item = ({
    children,
    onClick,
  }: {
    children?: ReactNode;
    onClick?: (event: { stopPropagation: () => void }) => void;
  }) => (
    <div
      role="menuitem"
      tabIndex={-1}
      onClick={() => onClick?.({ stopPropagation: () => {} })}
    >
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
    DropdownMenuSubTrigger: ({ children }: { children?: ReactNode }) => (
      <div data-testid="submenu-trigger">{children}</div>
    ),
    DropdownMenuSubContent: Pass,
    DropdownMenuLabel: ({ children }: { children?: ReactNode }) => (
      <span data-testid="menu-label">{children}</span>
    ),
  };
});

vi.mock("@/components/email/thread_message_body", () => ({
  ThreadMessageBody: () => null,
}));

vi.mock("@/components/email/pgp_password_prompt", () => ({
  PgpPasswordProtectedMessage: ({
    on_decrypted,
  }: {
    on_decrypted: (body: string) => void;
  }) => (
    <button data-testid="unlock" onClick={() => on_decrypted("Rechnung")} />
  ),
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
  use_email_translation: () => ({
    on_document_ready: undefined,
    target_language: "en",
  }),
}));

vi.mock("@/lib/phishing_analyzer", () => ({
  analyze_email_content: () => new Promise(() => {}),
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));

vi.mock("@/components/profile/sender_profile_trigger", () => ({
  SenderProfileTrigger: ({ children }: { children: ReactNode }) => (
    <>{children}</>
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
  use_i18n: () => ({
    t: (key: string, params?: Record<string, string | number>) =>
      params ? `${key}:${Object.values(params).join(",")}` : key,
    language: "en",
  }),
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

const { PGP_PASSWORD_PROTECTED_SENTINEL, RATCHET_UNDECRYPTABLE_SENTINEL } =
  await import("@/utils/email_crypto");
const { DEFAULT_PREFERENCES } = await import("@/services/api/preferences");
const { ThreadMessageBlock } = await import("./thread_message_block");
const { clear_translation_requests, get_translation_request } =
  await import("./translation_request_store");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

function icon_path(icon: ReactElement): string {
  return / d="([^"]+)"/.exec(renderToStaticMarkup(icon))![1];
}

function has_icon(node: Element | null | undefined, icon: ReactElement) {
  return node?.querySelector(`path[d="${icon_path(icon)}"]`) != null;
}

const received: DecryptedThreadMessage = {
  id: "msg_1",
  item_type: "received",
  sender_name: "Example Billing",
  sender_email: "billing@example.com",
  subject: "Your invoice",
  body: "Invoice",
  html_content: "<p>Invoice</p>",
  timestamp: "2026-10-01T07:12:00.000Z",
  is_read: true,
  is_starred: false,
  is_deleted: false,
  is_external: true,
};

let root: Root | null = null;
let container: HTMLDivElement | null = null;

beforeEach(() => {
  settings.preferences = { ...DEFAULT_PREFERENCES };
  clear_translation_requests();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  root = null;
  container = null;
});

function menu_items(): HTMLElement[] {
  return Array.from(
    container!.querySelectorAll<HTMLElement>('[role="menuitem"]'),
  );
}

function render_block(message: DecryptedThreadMessage = received): void {
  act(() => {
    root!.render(
      <ThreadMessageBlock
        is_expanded
        is_single_message
        is_own_message={false}
        message={message}
        on_toggle={() => {}}
      />,
    );
  });
}

describe("ThreadMessageBlock translate menu", () => {
  it("lists every source language except the target", () => {
    render_block();

    const labels = menu_items().map((node) => node.textContent);

    expect(container!.textContent).toContain("mail.translation_translate");
    expect(labels).toContain("German");
    expect(labels).toContain("Japanese");
    expect(labels).not.toContain("English");
  });

  it("names the target and labels the list as the message language", () => {
    render_block();

    expect(container!.textContent).toContain(
      "mail.translation_translate_to:English",
    );
    expect(
      container!.querySelector('[data-testid="menu-label"]')?.textContent,
    ).toBe("mail.translation_message_language");
    expect(menu_items().map((node) => node.textContent)).not.toContain(
      "mail.translation_message_language",
    );
  });

  it("shows the translate icon", () => {
    render_block();

    const trigger = Array.from(
      container!.querySelectorAll('[data-testid="submenu-trigger"]'),
    ).find((node) => node.textContent?.includes("translation_translate_to"));

    expect(has_icon(trigger, <LanguageIcon />)).toBe(true);
    expect(has_icon(trigger, <GlobeAltIcon />)).toBe(false);
  });

  it("requests a translation from the chosen language", () => {
    render_block();

    act(() =>
      menu_items()
        .find((node) => node.textContent === "German")
        ?.click(),
    );

    expect(get_translation_request(received.id)?.language).toBe("de");
  });

  it("does not offer translation when the message cannot be decrypted", () => {
    render_block({
      ...received,
      body: RATCHET_UNDECRYPTABLE_SENTINEL,
      html_content: undefined,
    });

    expect(container!.textContent).not.toContain("mail.translation_translate");
  });

  it("does not offer translation when there is no text to act on", () => {
    render_block({ ...received, body: "", html_content: undefined });
    expect(container!.textContent).not.toContain("mail.translation_translate");

    render_block({ ...received, payload_unavailable: true });
    expect(container!.textContent).not.toContain("mail.translation_translate");
  });

  it("offers translation only after a locked message is unlocked", () => {
    render_block({
      ...received,
      body: `${PGP_PASSWORD_PROTECTED_SENTINEL}e30=`,
      html_content: undefined,
    });

    expect(container!.textContent).not.toContain("mail.translation_translate");

    act(() =>
      container!
        .querySelector<HTMLButtonElement>('[data-testid="unlock"]')!
        .click(),
    );

    expect(container!.textContent).toContain("mail.translation_translate");
  });

  it("asks for the password again when the locked text changes", () => {
    const locked = (payload: string): DecryptedThreadMessage => ({
      ...received,
      body: `${PGP_PASSWORD_PROTECTED_SENTINEL}${payload}`,
      html_content: undefined,
    });
    const unlock_button = () =>
      container!.querySelector<HTMLButtonElement>('[data-testid="unlock"]');

    render_block(locked("e30="));
    act(() => unlock_button()!.click());
    expect(unlock_button()).toBe(null);

    render_block({ ...locked("e30="), is_starred: true });
    expect(unlock_button()).toBe(null);

    render_block(locked("e31="));
    expect(unlock_button()).not.toBe(null);
  });

  it("does not offer translation while the source is shown", () => {
    render_block();

    const toggle = (label: string) =>
      act(() =>
        menu_items()
          .find((node) => node.textContent === label)!
          .click(),
      );

    toggle("mail.view_source");
    expect(container!.textContent).not.toContain("mail.translation_translate");

    toggle("mail.hide_source");
    expect(container!.textContent).toContain("mail.translation_translate");
  });
});

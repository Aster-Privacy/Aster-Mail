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

  return {
    DropdownMenu: Pass,
    DropdownMenuTrigger: Pass,
    DropdownMenuContent: () => null,
    DropdownMenuItem: () => null,
    DropdownMenuSeparator: () => null,
    DropdownMenuSub: Pass,
    DropdownMenuSubTrigger: Pass,
    DropdownMenuSubContent: Pass,
    DropdownMenuLabel: Pass,
  };
});

vi.mock("@/components/email/thread_message_body", () => ({
  ThreadMessageBody: () => <div data-testid="message_body" />,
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

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const message: DecryptedThreadMessage = {
  id: "msg_1",
  item_type: "received",
  sender_name: "kosei",
  sender_email: "kosei@astermail.org",
  subject: "Hello",
  body: "Hi",
  html_content: "<p>Hi</p>",
  timestamp: "2026-10-01T07:12:00.000Z",
  is_read: true,
  is_starred: false,
  is_deleted: false,
  is_external: false,
};

let root: Root | null = null;
let container: HTMLDivElement | null = null;

beforeEach(() => {
  settings.preferences = { ...DEFAULT_PREFERENCES };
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

function header_row(is_expanded: boolean, body: string): HTMLElement {
  act(() => {
    root!.render(
      <ThreadMessageBlock
        is_expanded={is_expanded}
        is_last_displayed={false}
        is_last_in_thread={false}
        is_own_message={false}
        is_single_message={false}
        message={{ ...message, body, html_content: body }}
        on_toggle={() => {}}
      />,
    );
  });

  const row = container!.querySelector<HTMLElement>(".group.flex.items-start");

  if (!row) throw new Error("missing header row");

  return row;
}

function placement(row: HTMLElement) {
  const vertical = /^(p[ty]?-|m[ty]?-|-m[ty]?-|items-|min-h-|h-|!?leading-)/;
  const pick = (node: Element | null | undefined) =>
    Array.from(node?.classList ?? [])
      .filter((name) => vertical.test(name))
      .sort();
  const text = Array.from(row.children).find((child) =>
    child.classList.contains("flex-1"),
  );

  return {
    row: pick(row),
    text: pick(text),
    name_line: pick(text?.children[0]),
    second_line: pick(text?.children[1]).filter(
      (name) => name !== "items-center",
    ),
  };
}

describe("message header lines", () => {
  it("sit in the same place collapsed and expanded", () => {
    const collapsed = placement(header_row(false, "Hello"));
    const expanded = placement(header_row(true, "Hello"));

    expect(collapsed).toEqual(expanded);
    expect(collapsed.second_line.length).toBeGreaterThan(0);
  });

  it("keep the second line when there is no preview yet", () => {
    expect(placement(header_row(false, ""))).toEqual(
      placement(header_row(false, "Hello")),
    );
  });
});

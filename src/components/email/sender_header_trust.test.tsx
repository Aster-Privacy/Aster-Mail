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
import type { ReactElement, ReactNode } from "react";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/hooks/use_date_format", () => ({
  use_date_format: () => ({ format_exact_datetime: () => "Today" }),
}));
vi.mock("@/hooks/use_tags", () => ({
  use_tags: () => ({ get_tag_by_token: () => undefined }),
}));
vi.mock("@/hooks/use_peer_profile", () => ({
  use_peer_profile: () => null,
}));
vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));
vi.mock("@/components/email/email_profile_trigger", () => ({
  EmailProfileTrigger: ({ children }: { children: ReactNode }) => children,
}));
vi.mock("@/components/common/encryption_info_dropdown", () => ({
  EncryptionInfoDropdown: (props: { sender_bound?: boolean }) => (
    <span>{props.sender_bound ? "lock-bound" : "lock-open"}</span>
  ),
}));
vi.mock("@/components/email/verified_sender_badge", () => ({
  VerifiedSenderBadge: () => <span>verified-badge</span>,
}));

const { PopupEmailHeader } = await import("./popup/popup_email_header");
const { ViewerEmailHeader } = await import("./viewer_shared/email_header");
const { clear_sender_trust_context, set_trust_own_addresses } =
  await import("@/lib/sender_trust_store");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

beforeEach(() => {
  set_trust_own_addresses(["me@example.com"]);
});

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
  clear_sender_trust_context();
});

function shown_text(element: ReactElement): string {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root!.render(element);
  });

  return container.textContent ?? "";
}

function mail(sender_email: string, sender_identity?: string) {
  return {
    id: "1",
    subject: "Hello",
    sender: "Someone",
    sender_email,
    sender_identity,
    is_external: false,
    to: [],
    cc: [],
    bcc: [],
    timestamp: "2026-10-01T09:16:00Z",
  } as never;
}

const HEADERS = [
  [
    "popup",
    (email: never) => (
      <PopupEmailHeader
        email={email}
        is_fullscreen={false}
        is_hint_visible={() => false}
        label_tokens={[]}
        mail_item={{ id: "1", item_type: "sent" } as never}
        on_close={() => {}}
        pending_thread_count={2}
        t={(key) => key}
        thread_messages={[]}
        timestamp_date={{ current: null }}
      />
    ),
  ],
  [
    "viewer",
    (email: never) => (
      <ViewerEmailHeader
        copy_to_clipboard={() => {}}
        email={email}
        format_email_detail={() => "Today"}
        has_pq_protection={false}
        is_external={false}
        mail_item={{ id: "1", item_type: "sent" } as never}
        thread_messages={[]}
      />
    ),
  ],
] as const;

describe.each(HEADERS)("the %s header of mail filed as sent", (_name, show) => {
  it.each(["unverified", "mismatch"])(
    "drops the verified badge when the sender is %s",
    (identity) => {
      const text = shown_text(show(mail("other@example.com", identity)));

      expect(text).toContain("Someone");
      expect(text).not.toContain("verified-badge");
    },
  );

  it("adds no marks to our own mail", () => {
    expect(shown_text(show(mail("me@example.com", "unverified")))).toContain(
      "verified-badge",
    );
  });

  it("stays as it was for mail without a doubt", () => {
    expect(shown_text(show(mail("other@example.com")))).toContain(
      "verified-badge",
    );
  });
});

describe("the popup header of a message shown from its thread", () => {
  function popup_text(thread_messages: unknown[]): string {
    return shown_text(
      <PopupEmailHeader
        email={
          {
            ...(mail("item@example.com") as object),
            e2e_verified: true,
            e2e_sender_bound: true,
          } as never
        }
        is_fullscreen={false}
        is_hint_visible={() => false}
        label_tokens={[]}
        mail_item={{ id: "1", item_type: "received" } as never}
        on_close={() => {}}
        pending_thread_count={2}
        t={(key) => key}
        thread_messages={thread_messages as never}
        timestamp_date={{ current: null }}
      />,
    );
  }

  it("takes the lock and the sender from the copy on screen", () => {
    const text = popup_text([
      {
        id: "1",
        item_type: "received",
        sender_name: "Thread Sender",
        sender_email: "thread@example.com",
        subject: "Hello",
        body: "shown words",
      },
    ]);

    expect(text).toContain("lock-open");
    expect(text).not.toContain("lock-bound");
    expect(text).toContain("Thread Sender");
    expect(text).not.toContain("Someone");
  });

  it("stays as it was while the thread loads", () => {
    const text = popup_text([]);

    expect(text).toContain("lock-bound");
    expect(text).toContain("Someone");
  });
});

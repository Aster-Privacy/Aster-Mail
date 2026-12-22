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
import type { EmailViewerActionsDeps } from "@/components/email/email_viewer_actions";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

const { use_email_viewer_actions } =
  await import("@/components/email/email_viewer_actions");

type Doubt = "unverified" | "mismatch" | undefined;

const me = "me@astermail.org";
const on_reply = vi.fn();

let latest!: ReturnType<typeof use_email_viewer_actions>;
let root!: Root;

function Harness({
  email_doubt,
  thread_doubt,
  item_type,
}: {
  email_doubt?: Doubt;
  thread_doubt?: Doubt;
  item_type: string;
}) {
  latest = use_email_viewer_actions({
    email_id: "m1",
    email: {
      id: "m1",
      sender: "Me",
      sender_email: me,
      subject: "Lunch",
      body: "See you at noon.",
      timestamp: "2026-12-10T09:00:00.000Z",
      to: [{ name: "Robin", email: "robin@example.org" }],
      cc: [],
      bcc: [],
      sender_identity: email_doubt,
    },
    mail_item: { id: "m1", item_type, is_external: false },
    thread_messages: [
      {
        id: "m1",
        item_type,
        sender_name: "Me",
        sender_email: me,
        subject: "Lunch",
        body: "See you at noon.",
        timestamp: "2026-12-10T09:00:00.000Z",
        sender_identity: thread_doubt,
      },
    ],
    current_user_email: me,
    on_reply,
    t: (key: string) => key,
    format_email_detail: () => "",
    preferences_default_reply_behavior: "reply",
  } as unknown as EmailViewerActionsDeps);

  return null;
}

function reply_recipient(
  item_type: string,
  email_doubt?: Doubt,
  thread_doubt?: Doubt,
): string {
  act(() =>
    root.render(
      createElement(Harness, { item_type, email_doubt, thread_doubt }),
    ),
  );
  act(() => latest.handle_reply());

  return on_reply.mock.calls[0][0].recipient_email;
}

describe("toolbar reply recipient", () => {
  beforeEach(() => {
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    on_reply.mockClear();
    root = createRoot(document.createElement("div"));
  });

  afterEach(() => act(() => root.unmount()));

  it("answers the recipient of your own message", () => {
    expect(reply_recipient("received")).toBe("robin@example.org");
  });

  it("answers the recipient of a message you sent", () => {
    expect(reply_recipient("sent", "unverified")).toBe("robin@example.org");
  });

  it("answers the sender when the sender is not confirmed", () => {
    expect(reply_recipient("received", "unverified")).toBe(me);
  });

  it("answers the sender when the thread copy is not confirmed", () => {
    expect(reply_recipient("received", undefined, "mismatch")).toBe(me);
  });
});

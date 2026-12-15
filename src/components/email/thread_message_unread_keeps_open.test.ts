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
import type { EmailViewerActionsDeps } from "@/components/email/email_viewer_actions";
import type { EmailDetailActionsDeps } from "@/components/email/hooks/email_detail_actions";

import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/services/crypto/mail_metadata", () => ({
  update_item_metadata: vi.fn(() => new Promise(() => {})),
  bulk_update_metadata_by_ids: vi.fn(),
}));

vi.mock("@/hooks/use_mail_stats", async (import_original) => ({
  ...(await import_original<typeof import("@/hooks/use_mail_stats")>()),
  adjust_stats_unread: vi.fn(),
}));

import { use_message_actions } from "@/components/email/email_viewer_message_actions";
import { use_email_detail_actions } from "@/components/email/hooks/email_detail_actions";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

function render_hook<T>(hook: () => T) {
  const result = { current: undefined as unknown as T };
  const root = createRoot(document.createElement("div"));

  function Probe() {
    result.current = hook();

    return null;
  }

  act(() => {
    root.render(createElement(Probe));
  });

  return { result, unmount: () => act(() => root.unmount()) };
}

function thread_message(id: string): DecryptedThreadMessage {
  return {
    id,
    item_type: "received",
    is_read: true,
    encrypted_metadata: "m",
    metadata_nonce: "n",
  } as unknown as DecryptedThreadMessage;
}

const thread = [
  thread_message("first"),
  thread_message("middle"),
  thread_message("last"),
];

function viewer_deps(overrides: Partial<EmailViewerActionsDeps>) {
  return {
    email_id: "last",
    mail_item: null,
    is_read: true,
    thread_messages: thread,
    set_is_read: vi.fn(),
    set_thread_messages: vi.fn(),
    on_dismiss: vi.fn(),
    t: (key: string) => key,
    ...overrides,
  } as unknown as EmailViewerActionsDeps;
}

function detail_deps(overrides: Partial<EmailDetailActionsDeps>) {
  return {
    email_id: "last",
    mail_item: null,
    thread_messages: thread,
    set_thread_messages: vi.fn(),
    navigate: vi.fn(),
    get_next_email_destination: () => "/",
    t: (key: string) => key,
    ...overrides,
  } as unknown as EmailDetailActionsDeps;
}

describe("marking one message in a thread unread", () => {
  it.each(["first", "middle", "last"])(
    "keeps the viewer open when %s message is marked unread",
    (id) => {
      const deps = viewer_deps({});
      const { result, unmount } = render_hook(() =>
        use_message_actions(deps, vi.fn()),
      );

      act(() => result.current.handle_toggle_message_read(id, false));

      expect(deps.on_dismiss).not.toHaveBeenCalled();
      unmount();
    },
  );

  it("tracks the open message as unread so it is not marked read again", () => {
    const deps = viewer_deps({});
    const { result, unmount } = render_hook(() =>
      use_message_actions(deps, vi.fn()),
    );

    act(() => result.current.handle_toggle_message_read("last", false));

    expect(deps.set_is_read).toHaveBeenCalledWith(false);
    unmount();
  });

  it.each(["first", "middle", "last"])(
    "keeps the detail page open when %s message is marked unread",
    (id) => {
      const deps = detail_deps({});
      const { result, unmount } = render_hook(() =>
        use_email_detail_actions(deps),
      );

      act(() => result.current.handle_toggle_message_read(id, false));

      expect(deps.navigate).not.toHaveBeenCalled();
      unmount();
    },
  );
});

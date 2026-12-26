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
import type { DraftWithContent } from "@/services/api/multi_drafts";

import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const loaded = vi.hoisted(() => ({
  t: (key: string) => key,
  email_id: "email_1",
  mail_item: { id: "email_1", thread_token: "thread_1" },
  email: null,
  preferences: {},
  thread_messages: [],
  set_thread_messages: vi.fn(),
  set_thread_draft: vi.fn(),
  open_compose: vi.fn(),
  fetch_email: vi.fn(),
  actions: { build_reply_modal_data: vi.fn() },
}));

vi.mock("./use_email_detail_load", () => ({
  use_email_detail_load: () => loaded,
}));
vi.mock("./use_thread_draft_removal", () => ({
  use_thread_draft_removal: vi.fn(),
}));
vi.mock("@/hooks/pending_reply_messages", () => ({
  use_pending_reply_messages: vi.fn(),
}));
vi.mock("@/hooks/use_reactions_seen", () => ({ use_reactions_seen: vi.fn() }));
vi.mock("@/lib/utils", () => ({ is_system_email: () => false }));
vi.mock("@/services/thread_service", () => ({
  fetch_and_decrypt_thread_messages: vi.fn(),
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));
vi.mock("@/utils/print_email_loader", () => ({
  print_thread: vi.fn(),
  setup_thread_print_intercept: () => () => undefined,
}));
vi.mock("@/services/forward_store", () => ({ set_forward_mail_id: vi.fn() }));
vi.mock("@/components/email/delivery_reply_address", () => ({
  remember_forward_from_message: vi.fn(),
}));
vi.mock("@/utils/thread_print_data", () => ({
  build_thread_print_data: vi.fn(),
}));
vi.mock("@/components/email/thread_message_merge", () => ({
  keep_readable_bodies: vi.fn(),
}));
vi.mock("@/components/email/hooks/preload_cache", () => ({
  consume_preloaded_email: vi.fn(),
  get_preloaded_email: vi.fn(),
  await_preloaded_email: vi.fn(),
  clear_preload_cache: vi.fn(),
  preload_email_detail: vi.fn(),
  mark_preload_stale: vi.fn(),
  delete_preloaded_email: vi.fn(),
  is_preload_busy: vi.fn(),
}));

const { use_email_detail } = await import("./use_email_detail");

it("hands the stored attachments and forward source to compose", async () => {
  const attachments = [
    {
      id: "a1",
      name: "a.txt",
      size: "3 B",
      size_bytes: 3,
      mime_type: "text/plain",
      data_base64: "AAAA",
    },
  ];
  const draft: DraftWithContent = {
    id: "draft_1",
    version: 3,
    draft_type: "forward",
    forward_from_id: "email_9",
    thread_token: "thread_1",
    content: {
      to_recipients: ["someone@example.com"],
      cc_recipients: [],
      bcc_recipients: [],
      subject: "Fwd: hello",
      message: "body",
      attachments,
    },
    created_at: "",
    updated_at: "",
    expires_at: "",
  };
  let edit: ((draft: DraftWithContent) => void) | null = null;
  const Probe = () => {
    edit = use_email_detail().handle_edit_thread_draft;

    return null;
  };
  const root = createRoot(document.createElement("div"));

  await act(async () => root.render(createElement(Probe)));
  act(() => edit?.(draft));

  expect(loaded.open_compose).toHaveBeenCalledWith(
    expect.objectContaining({
      id: "draft_1",
      forward_from_id: "email_9",
      attachments,
    }),
  );

  act(() => root.unmount());
});

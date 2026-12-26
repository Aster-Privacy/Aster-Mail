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
import type { InboxEmail } from "@/types/email";
import type { ActionStateContext } from "./use_action_state";
import type { MetadataHelpers } from "./use_metadata_helpers";
import type { BulkActions } from "./use_bulk_actions";

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { describe, it, expect, afterEach, vi } from "vitest";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const hoisted = vi.hoisted(() => ({
  show_action_toast: vi.fn(),
  report_spam_sender: vi.fn(async (_sender: string) => ({ data: {} })),
  bulk_update_with_metadata: vi.fn(
    async (_emails: Array<{ id: string }>, _update: unknown) => ({
      success: true,
      failed_ids: [] as string[],
    }),
  ),
}));

vi.mock("@/services/api/mail", () => ({
  report_spam_sender: hoisted.report_spam_sender,
  remove_spam_sender: async () => ({ data: {} }),
  batched_bulk_add_folder: async () => ({ data: {} }),
  batched_bulk_remove_folder: async () => ({ data: {} }),
  get_thread_messages: async () => ({ data: { messages: [] } }),
}));

vi.mock("@/lib/phishing_blocklist", async (import_original) => ({
  ...(await import_original<typeof import("@/lib/phishing_blocklist")>()),
  report_not_phishing_once_per_sender: async () => {},
}));

vi.mock("@/services/api/archive", () => ({
  batch_archive: async () => ({ data: { success: true } }),
  batch_unarchive: async () => ({ data: { success: true } }),
}));

vi.mock("@/services/trash_state", () => ({
  sync_thread_spam: async () => {},
}));

vi.mock("@/services/crypto/mail_metadata", () => ({
  bulk_update_metadata_by_ids: async () => ({ success: true, failed_ids: [] }),
}));

vi.mock("@/components/toast/action_toast", () => ({
  show_action_toast: hoisted.show_action_toast,
  hide_action_toast: () => {},
  update_progress_toast: () => {},
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: () => {},
}));

vi.mock("@/hooks/use_mail_stats", () => ({
  adjust_stats_starred: () => {},
  adjust_stats_unread: () => {},
  adjust_stats_spam: () => {},
}));

vi.mock("@/native/capacitor_bridge", () => ({
  get_network_status: async () => ({ connected: true }),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (k: string) => k }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: { conversation_grouping: false },
  }),
}));

import { use_bulk_actions } from "./use_bulk_actions";

function make_email(id: string, extra: Partial<InboxEmail>): InboxEmail {
  return {
    id,
    item_type: "received",
    is_archived: false,
    is_trashed: false,
    is_spam: false,
    is_read: true,
    ...extra,
  } as unknown as InboxEmail;
}

let root: Root | null = null;
let container: HTMLDivElement | null = null;

async function render_actions(): Promise<BulkActions> {
  let actions: BulkActions | null = null;
  const state_ctx = {
    set_action_loading: () => {},
    set_action_error: () => {},
    clear_action_state: () => {},
    create_pending_action: () => {},
    remove_pending_action: () => {},
    rollback_action: () => {},
    bulk_abort_ref: { current: new AbortController() },
    config: {},
  } as unknown as ActionStateContext;
  const metadata = {
    bulk_update_with_metadata: hoisted.bulk_update_with_metadata,
  } as unknown as MetadataHelpers;

  function Harness() {
    actions = use_bulk_actions(state_ctx, metadata);

    return null;
  }

  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(<Harness />);
  });

  return actions!;
}

afterEach(async () => {
  await act(async () => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
  vi.clearAllMocks();
});

describe("bulk not spam", () => {
  it("says what is reported to Aster", async () => {
    const actions = await render_actions();

    await act(async () => {
      await actions.bulk_unmark_spam([
        make_email("o1", {
          sender_email: "friend@example.com",
          is_spam: true,
        }),
        make_email("o2", { sender_email: "kim@example.com", is_spam: true }),
      ]);
    });

    expect(hoisted.show_action_toast).toHaveBeenCalledWith(
      expect.objectContaining({
        message:
          "common.conversations_marked_as_not_spam_bulk - mail.not_spam_reports_domains",
      }),
    );
  });
});

describe("bulk mark as spam and service mail", () => {
  it("marks and reports only the other messages", async () => {
    const actions = await render_actions();

    await act(async () => {
      await actions.bulk_mark_spam([
        make_email("s1", {
          sender_email: "no-reply@astermail.org",
          system_origin: true,
          is_external: false,
        }),
        make_email("o1", { sender_email: "friend@example.com" }),
      ]);
    });

    const touched = hoisted.bulk_update_with_metadata.mock.calls.flatMap((c) =>
      c[0].map((e) => e.id),
    );

    expect(touched).toEqual(["o1"]);
    expect(hoisted.report_spam_sender.mock.calls.map((c) => c[0])).toEqual([
      "friend@example.com",
    ]);
  });
});

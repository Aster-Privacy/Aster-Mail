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
import type { MailItem, MailUserStatsResponse } from "@/services/api/mail";

import { describe, it, expect, beforeEach } from "vitest";

import { build_view_list_params } from "@/hooks/email_list_helpers/views";
import {
  compute_should_remove_from_view,
  destination_views_for_update,
  leaves_view_on_folder_move,
} from "@/hooks/view_membership";
import {
  apply_sent_move_stats,
  build_mail_list_endpoint,
  folder_bulk_body,
} from "@/services/api/mail";
import { item_in_sortable_view } from "@/services/mail_sort/view_membership";
import {
  capture_sent_state,
  note_sent_move,
  reset_sent_moves_for_test,
  restore_sent_state,
  set_sent_moves_supported,
} from "@/services/sent_moves";

const folder = { token: "work", name: "Work", color: "" };

function sent_item(extra: Partial<MailItem> = {}): MailItem {
  return {
    id: "s1",
    item_type: "sent",
    labels: [folder],
    ...extra,
  } as MailItem;
}

function stats(extra: Partial<MailUserStatsResponse> = {}) {
  return { data: { sent: 10, ...extra } as MailUserStatsResponse };
}

describe("moving sent mail out of Sent", () => {
  beforeEach(() => {
    localStorage.clear();
    reset_sent_moves_for_test();
  });

  describe("against a server without support", () => {
    it("asks for the same Sent list as before", () => {
      expect(build_view_list_params("sent")).toEqual({
        item_type: "sent",
        is_trashed: false,
        is_spam: false,
      });
    });

    it("keeps filed mail in Sent", () => {
      expect(leaves_view_on_folder_move("sent", "work")).toBe(false);
      expect(
        item_in_sortable_view(sent_item({ moved_from_sent: true }), "sent"),
      ).toBe(true);
      expect(apply_sent_move_stats(stats()).data?.sent).toBe(10);
      expect(capture_sent_state(["s1"], "sent")).toEqual([
        { ids: ["s1"], scope: {} },
      ]);
    });

    it("sends the same folder request as before", () => {
      expect(folder_bulk_body(["s1"], "work")).toEqual({
        ids: ["s1"],
        label_token: "work",
      });
    });
  });

  describe("against a server with support", () => {
    beforeEach(() => {
      set_sent_moves_supported(true);
    });

    it("learns support and the Sent count from the stats", () => {
      set_sent_moves_supported(false);

      const result = apply_sent_move_stats(stats({ sent_not_moved: 7 }));

      expect(result.data?.sent).toBe(7);
      expect(build_view_list_params("sent").exclude_moved_sent).toBe(true);
      expect(
        build_mail_list_endpoint(build_view_list_params("sent")),
      ).toContain("exclude_moved_sent=true");
      expect(
        build_view_list_params("inbox").exclude_moved_sent,
      ).toBeUndefined();
    });

    it("removes a moved message from Sent and keeps it after a reload", () => {
      expect(leaves_view_on_folder_move("sent", "work")).toBe(true);
      expect(
        compute_should_remove_from_view(
          {
            id: "s1",
            folders: [{ folder_token: "work", name: "Work" }],
            moved_from_sent: true,
          },
          "sent",
        ),
      ).toBe(true);
      expect(
        item_in_sortable_view(sent_item({ moved_from_sent: true }), "sent"),
      ).toBe(false);
      expect(
        item_in_sortable_view(
          sent_item({ moved_from_sent: true }),
          "folder-work",
        ),
      ).toBe(true);
    });

    it("keeps mail filed before this change in Sent", () => {
      expect(item_in_sortable_view(sent_item(), "sent")).toBe(true);
    });

    it("returns a message with no folder to Sent", () => {
      expect(
        item_in_sortable_view(
          sent_item({ moved_from_sent: true, labels: [] }),
          "sent",
        ),
      ).toBe(true);
      expect(destination_views_for_update({ id: "s1", folders: [] })).toContain(
        "sent",
      );
    });

    it("never widens the moved flag to the whole conversation on undo", async () => {
      note_sent_move(["moved"], true);

      const calls: unknown[] = [];

      await restore_sent_state(
        capture_sent_state(["moved", "older"], "folder-work"),
        ["moved", "older"],
        async (ids, restore) => {
          calls.push([ids, { include_thread: true, ...restore }]);
        },
      );

      expect(calls).toEqual([
        [["moved", "older"], { include_thread: true }],
        [["moved"], { include_thread: false, moved_from_sent: true }],
      ]);
    });

    it("restores the earlier Sent state on undo", () => {
      note_sent_move(["moved"], true);

      expect(capture_sent_state(["moved", "kept"], "sent")).toEqual([
        { ids: ["moved"], scope: { moved_from_sent: true } },
        { ids: ["kept"], scope: { moved_from_sent: false } },
      ]);
      expect(capture_sent_state(["moved", "kept"], "inbox")).toEqual([
        { ids: ["moved"], scope: { moved_from_sent: true } },
        { ids: ["kept"], scope: {} },
      ]);
    });
  });
});

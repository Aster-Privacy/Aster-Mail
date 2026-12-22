//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { MailItem } from "@/services/api/mail";
import type { MessageLabels } from "./use_message_labels";

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  add: vi.fn(),
  remove: vi.fn(),
  action_toast: vi.fn(),
  toast: vi.fn(),
  tags: new Map([
    ["t-1", { tag_token: "t-1", name: "Alpha", color: "#111111" }],
    ["t-2", { tag_token: "t-2", name: "Beta" }],
  ]),
  get_tag: (token: string): unknown => h.tags.get(token),
  t: (key: string) => key,
}));

vi.mock("@/services/api/tags", () => ({
  bulk_add_tag: h.add,
  bulk_remove_tag: h.remove,
}));
vi.mock("@/hooks/use_tags", () => ({
  use_tags: () => ({ get_tag_by_token: h.get_tag }),
}));
vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => ({ t: h.t }) }));
vi.mock("@/components/toast/action_toast", () => ({
  show_action_toast: h.action_toast,
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: h.toast }));

import { use_message_labels } from "./use_message_labels";

import { MAIL_EVENTS, emit_mail_item_updated } from "@/hooks/mail_events";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let latest: { labels: MessageLabels | undefined; tokens: string[] };
let updates: { id: string; tags?: { id: string }[] }[] = [];

function Harness({
  item,
  grouped,
}: {
  item: Partial<MailItem> | null;
  grouped?: string[];
}) {
  latest = use_message_labels({
    email_id: item?.id,
    mail_item: item as MailItem | null,
    grouped_email_ids: grouped,
  });

  return null;
}

function mount(item: Partial<MailItem> | null, grouped?: string[]) {
  act(() => root.render(<Harness grouped={grouped} item={item} />));
}

function record_update(event: Event) {
  updates.push((event as CustomEvent).detail);
}

beforeEach(() => {
  vi.clearAllMocks();
  h.add.mockResolvedValue({ data: {} });
  h.remove.mockResolvedValue({ data: {} });
  updates = [];
  root = createRoot(document.createElement("div"));
  window.addEventListener(MAIL_EVENTS.MAIL_ITEM_UPDATED, record_update);
});

afterEach(() => {
  act(() => root.unmount());
  window.removeEventListener(MAIL_EVENTS.MAIL_ITEM_UPDATED, record_update);
});

describe("use_message_labels", () => {
  it("adds a label and announces the new set", async () => {
    mount({ id: "m1", item_type: "received", tag_tokens: ["t-1"] });
    await act(async () => latest.labels!.toggle("t-2", true));

    expect(h.add).toHaveBeenCalledWith(["m1"], "t-2");
    expect(latest.tokens).toEqual(["t-1", "t-2"]);
    expect(updates.at(-1)!.id).toBe("m1");
    expect(updates.at(-1)!.tags!.map((tag) => tag.id)).toEqual(["t-1", "t-2"]);
    expect(h.action_toast.mock.calls[0][0].message).toBe("common.added_label");
  });

  it("removes a label from every message of a grouped conversation", async () => {
    mount({ id: "m1", item_type: "received", tag_tokens: ["t-1"] }, [
      "m1",
      "m2",
    ]);
    await act(async () => latest.labels!.toggle("t-1", false));

    expect(h.remove).toHaveBeenCalledWith(["m1", "m2"], "t-1");
    expect(latest.tokens).toEqual([]);
  });

  it("puts the label back when you undo a removal", async () => {
    mount({ id: "m1", item_type: "received", tag_tokens: ["t-1"] });
    await act(async () => latest.labels!.toggle("t-1", false));
    await act(async () => h.action_toast.mock.calls[0][0].on_undo());

    expect(h.add).toHaveBeenCalledWith(["m1"], "t-1");
    expect(latest.tokens).toEqual(["t-1"]);
    expect(updates.at(-1)!.tags!.map((tag) => tag.id)).toEqual(["t-1"]);
  });

  it("restores the labels and reports an error when the request fails", async () => {
    h.add.mockResolvedValue({ error: "nope" });
    mount({ id: "m1", item_type: "received", tag_tokens: ["t-1"] });
    await act(async () => latest.labels!.toggle("t-2", true));

    expect(latest.tokens).toEqual(["t-1"]);
    expect(updates).toEqual([]);
    expect(h.action_toast).not.toHaveBeenCalled();
    expect(h.toast).toHaveBeenCalledWith("common.failed_to_update", "error");
  });

  it("follows a change made from the message list", () => {
    mount({ id: "m1", item_type: "received", tag_tokens: ["t-1"] });
    act(() =>
      emit_mail_item_updated({ id: "m1", tags: [{ id: "t-2", name: "Beta" }] }),
    );

    expect(latest.tokens).toEqual(["t-2"]);
  });

  it("offers no labels for drafts, scheduled messages, or no message", () => {
    mount({ id: "d1", item_type: "draft" });
    expect(latest.labels).toBeUndefined();
    mount({ id: "s1", item_type: "scheduled" });
    expect(latest.labels).toBeUndefined();
    mount(null);
    expect(latest.labels).toBeUndefined();
  });
});

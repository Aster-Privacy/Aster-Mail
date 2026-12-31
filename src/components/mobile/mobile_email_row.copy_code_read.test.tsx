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
import type { MobileActionSheetItem } from "@aster/ui";
import type { InboxEmail } from "@/types/email";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const hoisted = vi.hoisted(() => ({
  copy_with_toast: vi.fn(),
  mark_copied_code_read: vi.fn(),
  items: [] as MobileActionSheetItem[],
}));

vi.mock("@/utils/copy_with_toast", () => ({
  copy_with_toast: hoisted.copy_with_toast,
}));
vi.mock("@/services/copied_code_read", () => ({
  copied_code_message_from_row: (row: { id: string }) => ({ id: row.id }),
  mark_copied_code_read: hoisted.mark_copied_code_read,
}));
vi.mock("@/components/mobile/mobile_action_sheet", () => ({
  MobileActionSheet: ({ items }: { items: MobileActionSheetItem[] }) => {
    hoisted.items = items;

    return null;
  },
}));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {} }),
}));
vi.mock("@/hooks/use_date_format", () => ({
  use_date_format: () => ({ format_email_list: () => "10:00" }),
}));
vi.mock("@/hooks/use_alias_delivery", () => ({
  normalize_alias_candidates: () => "",
  use_alias_delivery: () => null,
}));
vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));
vi.mock("@/native/haptic_feedback", () => ({
  haptic_impact: () => {},
  haptic_long_press: () => {},
}));
vi.mock("@/components/mobile/swipe_actions", () => ({
  SwipeActions: ({ children }: { children?: unknown }) => children as never,
}));

const { MobileEmailRow } = await import("@/components/mobile/mobile_email_row");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const email = {
  id: "code-1",
  item_type: "received",
  sender_name: "Service",
  sender_email: "no-reply@example.com",
  subject: "Your sign-in code",
  preview: "Your verification code is 482913. It expires in 10 minutes.",
  timestamp: "10:00",
  is_read: false,
  is_starred: false,
  has_attachment: false,
  folders: [],
  tags: [],
} as unknown as InboxEmail;

let root: Root;
let container: HTMLDivElement;

beforeEach(() => {
  vi.useFakeTimers();
  hoisted.items = [];
  hoisted.copy_with_toast.mockReset();
  hoisted.mark_copied_code_read.mockReset();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() =>
    root.render(
      <MobileEmailRow current_view="inbox" email={email} on_press={() => {}} />,
    ),
  );

  const touch_start = new Event("touchstart", { bubbles: true });

  Object.assign(touch_start, { touches: [{ clientX: 5, clientY: 5 }] });
  act(() => {
    container.querySelector("[data-row-subject]")!.dispatchEvent(touch_start);
    vi.advanceTimersByTime(600);
  });
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.useRealTimers();
});

async function choose(label: string): Promise<void> {
  await act(async () => {
    hoisted.items.find((item) => item.label === label)!.on_action();
  });
}

describe("copying a code from the subject sheet", () => {
  it.each([true, false])(
    "marks the row's message read only when the copy worked (%s)",
    async (copied) => {
      hoisted.copy_with_toast.mockResolvedValue(copied);

      await choose("mail.copy_code");

      expect(
        hoisted.mark_copied_code_read.mock.calls.map((call) => call[0]),
      ).toEqual(copied ? [{ id: "code-1" }] : []);
    },
  );

  it("leaves the message alone when only the subject is copied", async () => {
    hoisted.copy_with_toast.mockResolvedValue(true);

    await choose("mail.copy_subject");

    expect(hoisted.mark_copied_code_read).not.toHaveBeenCalled();
  });
});

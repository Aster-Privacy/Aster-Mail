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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const hold_reaction = vi.hoisted(() =>
  vi.fn(() => ({ undo: vi.fn(async () => true) })),
);

vi.mock("@/services/held_reactions", () => ({ hold_reaction }));
vi.mock("@/services/reaction_actions", () => ({
  is_own_reaction_address: () => false,
}));
vi.mock("@/services/reaction_restrictions", () => ({
  max_own_reactions: 20,
  reaction_restriction: () => null,
  reaction_restriction_keys: {},
}));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {} }),
}));
vi.mock("@/contexts/auth_context", () => ({
  use_auth_safe: () => ({ user: { email: "me@example.com" } }),
}));
vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));
vi.mock("@/components/toast/action_toast", () => ({
  show_action_toast: vi.fn(),
}));
vi.mock("@/components/compose/lazy_emoji_picker", () => ({
  LazyEmojiPicker: () => null,
  preload_emoji_picker: vi.fn(),
}));
vi.mock("@/services/api/client", () => ({
  api_client: { get: vi.fn(async () => ({ error: "offline" })) },
}));

import { ThreadMessageActions } from "./thread_message_actions";

import {
  SENDING_LIMITED_EVENT,
  apply_sending_status,
  reset_sending_state,
} from "@/services/sending_state";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const message = {
  id: "m1",
  item_type: "received",
  sender_name: "Dana",
  sender_email: "dana@example.com",
  subject: "Hi",
  body: "Hello",
  reactions: [
    {
      emoji: "\u{1F44D}",
      sender_email: "dana@example.com",
      sender_name: "Dana",
      mail_item_id: "r1",
    },
  ],
};

let root: Root;
let container: HTMLDivElement;

async function click_chip() {
  const chip = Array.from(container.querySelectorAll("button")).find((item) =>
    item.textContent?.includes("\u{1F44D}"),
  );

  await act(async () => chip!.click());
}

beforeEach(async () => {
  hold_reaction.mockClear();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root.render(<ThreadMessageActions message={message as never} />);
  });
});

afterEach(async () => {
  reset_sending_state();
  await act(async () => root.unmount());
  container.remove();
});

describe("reactions while sending is limited", () => {
  it("holds no reaction and announces the limit", async () => {
    const announced = vi.fn();

    window.addEventListener(SENDING_LIMITED_EVENT, announced);
    apply_sending_status({ sending_limited: true });
    await click_chip();
    window.removeEventListener(SENDING_LIMITED_EVENT, announced);

    expect(hold_reaction).not.toHaveBeenCalled();
    expect(announced).toHaveBeenCalledTimes(1);
  });

  it("reacts as usual otherwise", async () => {
    await click_chip();

    expect(hold_reaction).toHaveBeenCalledTimes(1);
  });
});

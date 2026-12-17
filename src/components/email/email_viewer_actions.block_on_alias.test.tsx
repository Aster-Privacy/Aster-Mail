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

const h = vi.hoisted(() => ({
  cached: [] as { id: string; alias_address_hash: string }[],
  after_load: [] as { id: string; alias_address_hash: string }[],
  add_alias_pin: vi.fn(async () => ({ data: {} })),
  open_block_sender_dialog: vi.fn(async () => null),
}));

vi.mock("@/components/settings/hooks/use_aliases", async (original) => ({
  ...(await original<
    typeof import("@/components/settings/hooks/use_aliases")
  >()),
  get_cached_aliases: () => h.cached,
  ensure_aliases_and_domains_loaded: async () => {
    h.cached = h.after_load;
  },
}));

vi.mock("@/services/api/alias_pins", async (original) => ({
  ...(await original<typeof import("@/services/api/alias_pins")>()),
  add_alias_pin: h.add_alias_pin,
}));

vi.mock("@/components/modals/block_sender_dialog_host", () => ({
  open_block_sender_dialog: h.open_block_sender_dialog,
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

const { use_email_viewer_actions } =
  await import("@/components/email/email_viewer_actions");

const alias = { id: "alias-1", alias_address_hash: "token-1" };

let latest!: ReturnType<typeof use_email_viewer_actions>;
let root!: Root;

function Harness() {
  latest = use_email_viewer_actions({
    email_id: "m1",
    email: { sender: "Shop", sender_email: "news@shop.example" },
    mail_item: {
      id: "m1",
      item_type: "received",
      routing_token: "token-1",
      is_external: true,
    },
    thread_messages: [],
    current_user_email: "me@astermail.org",
    t: (key: string) => key,
    format_email_detail: () => "",
    preferences_default_reply_behavior: "reply",
  } as unknown as EmailViewerActionsDeps);

  return null;
}

describe("block sender on alias", () => {
  beforeEach(() => {
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    h.cached = [];
    h.after_load = [];
    h.add_alias_pin.mockClear();
    h.open_block_sender_dialog.mockClear();
    act(() => {
      root = createRoot(document.createElement("div"));
      root.render(createElement(Harness));
    });
  });

  afterEach(() => act(() => root.unmount()));

  it("loads the aliases first when they are not cached yet", async () => {
    h.after_load = [alias];

    await act(async () => latest.handle_block_sender_on_alias());

    expect(h.add_alias_pin).toHaveBeenCalledWith(
      "alias-1",
      "news@shop.example",
      true,
    );
  });

  it("offers a full block when the address is not one of the aliases", async () => {
    await act(async () => latest.handle_block_sender_on_alias());

    expect(h.add_alias_pin).not.toHaveBeenCalled();
    expect(h.open_block_sender_dialog).toHaveBeenCalledWith(
      expect.objectContaining({ email: "news@shop.example" }),
    );
  });
});

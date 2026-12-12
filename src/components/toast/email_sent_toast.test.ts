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
import { describe, it, expect, beforeEach, vi } from "vitest";

const show_action_toast = vi.fn();
const open_message_in_view_mode = vi.fn();
const open_sent_folder = vi.fn();
const list_mail_items = vi.fn();

vi.mock("@/components/toast/action_toast", () => ({
  show_action_toast: (options: unknown) => show_action_toast(options),
}));

vi.mock("@/components/toast/toast_action_router", () => ({
  open_message_in_view_mode: (...args: unknown[]) =>
    open_message_in_view_mode(...args),
  open_sent_folder: () => open_sent_folder(),
}));

vi.mock("@/services/api/mail", () => ({
  list_mail_items: (...args: unknown[]) => list_mail_items(...args),
}));

vi.mock("@/services/iconic_sounds", () => ({
  play_send_settled_sound: vi.fn(),
}));

vi.mock("@/services/api/client", () => ({
  api_client: { get: vi.fn(), put: vi.fn() },
}));

import { show_email_sent_toast } from "./email_sent_toast";

import { api_client } from "@/services/api/client";
import {
  clear_saves_sent_copies_cache,
  load_saves_sent_copies,
} from "@/services/api/sent_copies";

async function set_account_setting(save_sent_copies: boolean): Promise<void> {
  vi.mocked(api_client.get).mockResolvedValue({
    data: { save_sent_copies },
  } as never);
  await load_saves_sent_copies();
}

function shown_actions(): { label: string }[] {
  const options = show_action_toast.mock.calls.at(-1)?.[0] as {
    actions: { label: string }[];
  };

  return options.actions;
}

describe("email sent toast", () => {
  beforeEach(() => {
    show_action_toast.mockReset();
    clear_saves_sent_copies_cache();
  });

  it("offers View message when sent copies are kept", async () => {
    await set_account_setting(true);

    show_email_sent_toast("Sent", false, undefined);

    expect(shown_actions()).toHaveLength(1);
  });

  it("hides View message when the account keeps no sent copy", async () => {
    await set_account_setting(false);

    show_email_sent_toast("Sent", false, undefined);

    expect(show_action_toast).toHaveBeenCalledTimes(1);
    expect(shown_actions()).toHaveLength(0);
  });

  it("still offers View message for a copy the server kept", async () => {
    await set_account_setting(false);

    show_email_sent_toast(
      "Sent",
      true,
      "2b0f6c9e-1d0e-4a57-9f53-2f1f8f0d1c11",
    );

    expect(shown_actions()).toHaveLength(1);
  });
});

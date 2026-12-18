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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const h = vi.hoisted(() => ({
  show_toast: vi.fn(),
  open_block_sender_dialog: vi.fn(async () => null),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: h.show_toast,
}));

vi.mock("@/components/modals/block_sender_dialog_host", () => ({
  open_block_sender_dialog: h.open_block_sender_dialog,
}));

vi.mock("@/lib/i18n/context", () => {
  const t = (key: string) => key;

  return { use_i18n: () => ({ t }) };
});

const { use_block_sender_confirm } =
  await import("@/components/email/use_block_sender_confirm");

let latest!: ReturnType<typeof use_block_sender_confirm>;
let root!: Root;

function Harness() {
  latest = use_block_sender_confirm();

  return null;
}

describe("use_block_sender_confirm", () => {
  beforeEach(() => {
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    h.show_toast.mockClear();
    h.open_block_sender_dialog.mockClear();
    act(() => {
      root = createRoot(document.createElement("div"));
      root.render(<Harness />);
    });
  });

  afterEach(() => act(() => root.unmount()));

  it("says so when the sender address is missing", () => {
    latest.request_block_sender({ sender_email: "", sender_name: "Shop" });

    expect(h.show_toast).toHaveBeenCalledWith(
      "common.failed_to_block_sender",
      "error",
    );
    expect(h.open_block_sender_dialog).not.toHaveBeenCalled();
  });

  it("says so when the sender cannot be blocked", () => {
    latest.request_block_sender({
      sender_email: "hello@astermail.org",
      sender_name: "Aster",
      system_origin: true,
    });

    expect(h.show_toast).toHaveBeenCalledWith(
      "settings.block_system_sender_refused",
      "error",
    );
    expect(h.open_block_sender_dialog).not.toHaveBeenCalled();
  });
});

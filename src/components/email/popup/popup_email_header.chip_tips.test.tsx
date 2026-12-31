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
import type { ReactNode } from "react";

import { describe, it, expect, vi, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/hooks/use_date_format", () => ({
  use_date_format: () => ({ format_exact_datetime: () => "Today" }),
}));
vi.mock("@/hooks/use_tags", () => ({
  use_tags: () => ({
    get_tag_by_token: (token: string) =>
      token === "t1" ? { name: "Receipts" } : undefined,
  }),
}));
vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));
vi.mock("@/components/common/encryption_info_dropdown", () => ({
  EncryptionInfoDropdown: () => null,
}));

vi.mock("@aster/ui", async (import_original) => ({
  ...(await import_original<typeof import("@aster/ui")>()),
  Tooltip: ({ children, tip }: { children?: ReactNode; tip?: ReactNode }) => (
    <span data-tip={tip}>{children}</span>
  ),
}));

const { PopupEmailHeader } = await import("./popup_email_header");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
});

function render(
  mail_item: Record<string, unknown>,
  {
    label_tokens = [],
    sender_email = "me@example.com",
    system_origin = false,
  }: {
    label_tokens?: string[];
    sender_email?: string;
    system_origin?: boolean;
  } = {},
) {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root!.render(
      <PopupEmailHeader
        email={
          {
            id: "1",
            subject: "YOU GOT RECORDED!",
            sender: "me",
            sender_email,
            system_origin,
            to: [],
            cc: [],
            timestamp: "2026-10-01T09:16:00Z",
          } as never
        }
        is_fullscreen={false}
        is_hint_visible={() => true}
        label_tokens={label_tokens}
        mail_item={{ id: "1", ...mail_item } as never}
        on_close={() => {}}
        t={(key, params) => [key, ...Object.values(params ?? {})].join("|")}
        thread_messages={[]}
        timestamp_date={{ current: null }}
      />,
    );
  });
}

function tip_of(label: string): string | null {
  const chip = Array.from(container!.querySelectorAll(".mail_label_chip")).find(
    (node) => node.textContent === label,
  );

  if (!chip) throw new Error(`chip ${label} not found`);

  return chip.closest("[data-tip]")?.getAttribute("data-tip") ?? null;
}

describe("PopupEmailHeader chip tips", () => {
  it("calls a folder without an icon a folder", () => {
    render({ labels: [{ token: "f1", name: "Alerts" }] });

    expect(tip_of("Alerts")).toBe("common.chip_folder_tip|Alerts");
  });

  it("calls a folder with its own icon a folder", () => {
    render({ folders: [{ token: "f1", name: "Alerts", icon: "star" }] });

    expect(tip_of("Alerts")).toBe("common.chip_folder_tip|Alerts");
  });

  it("calls a label a label", () => {
    render({}, { label_tokens: ["t1"] });

    expect(tip_of("Receipts")).toBe("common.chip_label_tip|Receipts");
  });

  it("explains why a message is marked as spam", () => {
    render({ is_spam: true });

    expect(
      container!.querySelector('[data-testid="open-spam-tag"]')?.textContent,
    ).toBe("mail.spam_label");
  });

  it("keeps the system message tip", () => {
    render({}, { sender_email: "noreply@astermail.org", system_origin: true });

    expect(tip_of("common.system")).toBe("common.system_email_tip");
  });
});

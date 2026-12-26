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
import { MemoryRouter } from "react-router-dom";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

import { use_inbox_navigation } from "@/components/email/inbox/use_inbox_navigation";

let root: Root;
let nav: ReturnType<typeof use_inbox_navigation>;

const on_draft_click = vi.fn();

function draft_item(extra: Record<string, unknown> = {}) {
  return {
    id: "d1",
    item_type: "draft",
    version: 2,
    draft_type: "new",
    to_recipients: ["alice@example.com"],
    cc_recipients: [],
    bcc_recipients: [],
    draft_subject: "Notes",
    full_message: "Hello",
    updated_at: "2026-11-10T10:00:00.000Z",
    ...extra,
  };
}

function Probe({ item }: { item: ReturnType<typeof draft_item> }) {
  nav = use_inbox_navigation({
    current_view: "drafts",
    emails: [item] as never,
    scheduled_emails: [],
    pinned_emails: [],
    primary_emails: [item] as never,
    on_draft_click,
  });

  return null;
}

function click(item: ReturnType<typeof draft_item>) {
  act(() =>
    root.render(
      <MemoryRouter>
        <Probe item={item} />
      </MemoryRouter>,
    ),
  );
  act(() => nav.handle_email_click("d1"));
}

beforeEach(() => {
  on_draft_click.mockReset();
  root = createRoot(document.createElement("div"));
});

afterEach(() => {
  act(() => root.unmount());
});

describe("opening a draft from the list", () => {
  it("hands over its message expiry and password", () => {
    click(
      draft_item({
        message_expires_at: "2027-03-01T10:00:00.000Z",
        message_password: "swordfish-4821",
      }),
    );

    expect(on_draft_click).toHaveBeenCalledTimes(1);
    expect(on_draft_click.mock.calls[0][0]).toMatchObject({
      id: "d1",
      expires_at: "2027-03-01T10:00:00.000Z",
      expiry_password: "swordfish-4821",
    });
  });

  it("adds neither to a draft without them", () => {
    click(draft_item());

    expect(on_draft_click.mock.calls[0][0].expires_at).toBeUndefined();
    expect(on_draft_click.mock.calls[0][0].expiry_password).toBeUndefined();
  });
});

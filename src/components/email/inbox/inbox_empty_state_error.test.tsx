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
import { describe, it, expect, vi, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@aster/ui", async (import_original) => ({
  ...(await import_original<typeof import("@aster/ui")>()),
  Button: ({
    children,
    onClick,
  }: {
    children?: unknown;
    onClick?: () => void;
  }) => <button onClick={onClick}>{children as never}</button>,
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: null }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {} }),
}));

vi.mock("@/hooks/use_attachment_previews", () => ({
  use_attachment_previews: () => new Map(),
}));

const { EmptyState } = await import("./inbox_email_list");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function render(element: React.ReactElement): HTMLDivElement {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root!.render(element);
  });

  return container;
}

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
});

describe("EmptyState icons", () => {
  it.each([
    "inbox",
    "sent",
    "scheduled",
    "drafts",
    "starred",
    "archive",
    "spam",
    "trash",
    "snoozed",
    "all",
    "folder-a",
    "tag-a",
    "alias-a",
  ])("draws a filled icon for %s", (view) => {
    const el = render(
      <EmptyState current_view={view} user_email="user@example.com" />,
    );

    expect(el.querySelector("svg")?.getAttribute("fill")).toBe("currentColor");
  });
});

describe("EmptyState load error variant", () => {
  it("shows a connection error and retry button instead of no-messages", () => {
    const on_retry = vi.fn();
    const el = render(
      <EmptyState
        has_load_error
        current_view="all"
        on_retry={on_retry}
        user_email="user@example.com"
      />,
    );

    expect(el.textContent).toContain("errors.connection_failed");
    expect(el.textContent).not.toContain("mail.empty_all_title");

    const button = el.querySelector("button")!;

    expect(button.textContent).toBe("common.retry");
    act(() => {
      button.click();
    });
    expect(on_retry).toHaveBeenCalledTimes(1);
  });

  it("still shows the normal empty state when there is no error", () => {
    const el = render(
      <EmptyState current_view="all" user_email="user@example.com" />,
    );

    expect(el.textContent).toContain("mail.empty_all_title");
    expect(el.textContent).not.toContain("errors.connection_failed");
  });

  it("shows the address it is given under the empty Inbox", () => {
    const el = render(
      <EmptyState current_view="inbox" user_email="info@example.com" />,
    );

    expect(el.textContent).toContain("mail.empty_inbox_title");
    expect(el.textContent).toContain("info@example.com");
  });

  it("shows no address outside the Inbox", () => {
    const el = render(
      <EmptyState current_view="sent" user_email="info@example.com" />,
    );

    expect(el.textContent).not.toContain("info@example.com");
  });
});

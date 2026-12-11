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
import type { ComponentProps } from "react";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {} }),
}));
vi.mock("@/components/email/hooks/use_email_extraction", () => ({
  use_email_extraction: () => null,
}));
vi.mock("@/components/email/failed_open_pending_replies", () => ({
  FailedOpenPendingReplies: () => null,
  OfflineCopyNotice: () => null,
}));

const { EmailDetailBody } =
  await import("@/components/email/email_detail/email_detail_body");

type BodyProps = ComponentProps<typeof EmailDetailBody>;

let root: Root | null = null;
let host: HTMLDivElement;

function render_body(props: Partial<BodyProps>): void {
  act(() => {
    root = createRoot(host);
    root.render(
      createElement(EmailDetailBody, {
        t: (key: string) => key,
        navigate: vi.fn(),
        user: null,
        email: null,
        mail_item: null,
        is_loading: false,
        error: "It did not load",
        thread_messages: [],
        thread_draft: null,
        current_user_email: "",
        ...props,
      } as unknown as BodyProps),
    );
  });
}

function button(label: string): HTMLButtonElement | undefined {
  return [...host.querySelectorAll("button")].find(
    (item) => item.textContent === label,
  );
}

describe("a message that did not load", () => {
  beforeEach(() => {
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    host = document.createElement("div");
    document.body.append(host);
  });

  afterEach(() => {
    act(() => root?.unmount());
    host.remove();
  });

  it("offers a retry and does not say the message is missing", () => {
    const on_retry = vi.fn();
    const on_go_back = vi.fn();

    render_body({ on_retry, on_go_back });

    expect(host.textContent).not.toContain("common.message_not_found");
    expect(host.textContent).toContain("common.couldnt_load");
    expect(host.textContent).toContain("It did not load");

    act(() => button("common.retry")?.click());
    expect(on_retry).toHaveBeenCalledTimes(1);

    act(() => button("common.go_back")?.click());
    expect(on_go_back).toHaveBeenCalledTimes(1);
  });

  it("offers no retry for a message in a locked folder", () => {
    render_body({ error: "Locked folder" });

    expect(host.textContent).toContain("Locked folder");
    expect(host.textContent).not.toContain("common.message_not_found");
    expect(button("common.retry")).toBeUndefined();
  });
});

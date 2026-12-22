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
import type { ComposeToolbarState } from "@/components/compose/compose_shared";
import type { DecryptedEmailAlias } from "@/services/api/aliases";
import type { InboxEmail } from "@/types/email";

import { act, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {} }),
}));
vi.mock("@/hooks/use_peer_profile", () => ({ use_peer_profile: () => null }));
vi.mock("@/hooks/use_sidebar_aliases", () => ({
  get_alias_hash_by_address: () => null,
  subscribe_aliases: () => () => {},
}));
vi.mock("@/hooks/use_alias_delivery", () => ({
  normalize_alias_candidates: () => "",
  use_alias_row_info: () => ({ delivery: null, custom_domain_label: null }),
}));
vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => <span />,
}));
vi.mock("@/components/email/official_badge", () => ({
  OfficialBadge: () => null,
}));
vi.mock("@/components/layout/sidebar/alias_context_menu", () => ({
  AliasContextMenu: ({ children }: { children: ReactNode }) => children,
}));

import { AliasRemovedMark } from "./alias_removed_mark";
import { SendingLimitedMark } from "./sending_limited_tip";

import { ComposeToolbar } from "@/components/compose/compose_toolbar/toolbar";
import { InboxEmailListItem } from "@/components/email/inbox_email_list_item/item";
import { SidebarAliases } from "@/components/layout/sidebar/sidebar_aliases";
import { I18nProvider } from "@/lib/i18n/context";
import {
  apply_sending_status,
  reset_sending_state,
} from "@/services/sending_state";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const sending_body =
  "We've limited sending on this account while we review some unusual activity. You can still read, search and export all of your mail.";
const alias_body =
  "This alias was removed because it looked like it could be used to impersonate someone else.";

const noop = () => {};
let root: Root;
let container: HTMLDivElement;

async function render(node: ReactNode) {
  await act(async () => {
    root.render(<I18nProvider default_language="en">{node}</I18nProvider>);
  });
}

async function wait(duration_ms: number) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(duration_ms);
  });
}

async function hover(target: Element) {
  await act(async () => {
    target.dispatchEvent(new MouseEvent("pointerover", { bubbles: true }));
    target.dispatchEvent(new MouseEvent("pointermove", { bubbles: true }));
  });
  await wait(700);
}

async function leave(target: Element) {
  await act(async () => {
    target.dispatchEvent(new MouseEvent("pointerout", { bubbles: true }));
  });
  await wait(700);
}

async function focus(target: HTMLElement) {
  await act(async () => {
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab" }));
    target.focus();
  });
  await wait(50);
}

function described_text(target: Element): string {
  const id = target.getAttribute("aria-describedby");

  return (id && document.getElementById(id)?.textContent) || "";
}

function tip_text(): string | undefined {
  return document.querySelector(".aster_tip_portal")?.textContent ?? undefined;
}

async function expect_explained(target: HTMLElement, text: string) {
  expect(tip_text()).toBeUndefined();

  await hover(target);
  expect(tip_text()).toContain(text);
  expect(described_text(target)).toBe(text);

  await leave(target);
  expect(tip_text()).toBeUndefined();

  await focus(target);
  expect(document.activeElement).toBe(target);
  expect(tip_text()).toContain(text);
  expect(described_text(target)).toBe(text);

  await act(async () => target.blur());
  await wait(50);
  expect(tip_text()).toBeUndefined();
}

function toolbar_state(
  overrides: Partial<ComposeToolbarState> = {},
): ComposeToolbarState {
  return {
    scheduled_time: null,
    is_scheduling: false,
    has_recipients: true,
    handle_scheduled_send: noop,
    handle_send: noop,
    is_mac: false,
    schedule_picker_element: null,
    expiration_picker_element: null,
    template_picker_element: null,
    active_formats: new Set<string>(),
    exec_format_command: noop,
    trigger_file_select: noop,
    draft_status: "idle",
    last_saved_time: null,
    handle_show_delete_confirm: null,
    ...overrides,
  };
}

function button(label: string): HTMLButtonElement {
  return Array.from(container.querySelectorAll("button")).find(
    (item) => item.textContent?.trim() === label,
  )!;
}

beforeEach(() => {
  vi.useFakeTimers();
  reset_sending_state();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  reset_sending_state();
  vi.useRealTimers();
});

describe("explanations on hover and keyboard focus", () => {
  it("explains a limited message", async () => {
    await render(<SendingLimitedMark />);
    const mark = container.querySelector<HTMLElement>("[role='note']")!;

    expect(mark.textContent).toBe("Sending is limited");
    await expect_explained(mark, sending_body);
  });

  it("explains a removed alias", async () => {
    await render(<AliasRemovedMark />);
    const mark = container.querySelector<HTMLElement>("[role='note']")!;

    expect(mark.textContent).toBe("Removed for safety");
    await expect_explained(mark, alias_body);
  });

  it("explains the Send button and keeps it working", async () => {
    const handle_send = vi.fn();

    apply_sending_status({ sending_limited: true });
    await render(
      <ComposeToolbar
        compose={toolbar_state({ handle_send })}
        reduce_motion={true}
      />,
    );
    const send = button("Send");

    expect(send.disabled).toBe(false);
    expect(send.hasAttribute("title")).toBe(false);
    await expect_explained(send, sending_body);

    await act(async () => send.click());
    expect(handle_send).toHaveBeenCalledTimes(1);
  });

  it("explains the Schedule button", async () => {
    apply_sending_status({ sending_limited: true });
    await render(
      <ComposeToolbar
        compose={toolbar_state({ scheduled_time: new Date() })}
        reduce_motion={true}
      />,
    );

    await expect_explained(button("Schedule"), sending_body);
  });

  it("still explains Send before a recipient is added", async () => {
    apply_sending_status({ sending_limited: true });
    await render(
      <ComposeToolbar
        compose={toolbar_state({ has_recipients: false })}
        reduce_motion={true}
      />,
    );
    const send = button("Send");

    expect(send.disabled).toBe(true);
    await hover(send.parentElement!);
    expect(tip_text()).toContain(sending_body);
  });

  it("leaves Send alone while sending works", async () => {
    await render(
      <ComposeToolbar compose={toolbar_state()} reduce_motion={true} />,
    );
    const send = button("Send");

    expect(send.getAttribute("title")).toBe("Ctrl+Enter");
    await hover(send);
    expect(tip_text()).toBeUndefined();

    await act(async () => apply_sending_status({ sending_limited: true }));
    expect(button("Send")).toBe(send);
  });

  it("explains a limited message in the scheduled list", async () => {
    await render(
      <InboxEmailListItem
        current_view="scheduled"
        density="comfortable"
        email={
          {
            id: "email-1",
            sender_name: "Jordan",
            sender_email: "jordan@example.com",
            subject: "Agenda",
            preview: "",
            timestamp: "Sending is limited",
            sending_limited: true,
            is_read: true,
            is_selected: false,
          } as unknown as InboxEmail
        }
        on_email_click={noop}
        on_toggle_select={noop}
        show_email_preview={true}
        show_profile_pictures={true}
      />,
    );
    const marks = container.querySelectorAll<HTMLElement>("[role='note']");

    expect(marks.length).toBeGreaterThan(0);
    expect(container.textContent).not.toContain("Invalid Date");
    await expect_explained(marks[marks.length - 1], sending_body);
  });

  it("explains a removed alias in the sidebar", async () => {
    const alias = (id: string, full_address: string, removed: boolean) =>
      ({
        id,
        full_address,
        local_part: full_address.split("@")[0],
        domain: "astermail.org",
        alias_address_hash: `hash-${id}`,
        is_enabled: !removed,
        is_random: false,
        removed_for_safety: removed,
        created_at: "2026-10-01T00:00:00Z",
        updated_at: "2026-10-01T00:00:00Z",
      }) as DecryptedEmailAlias;

    await render(
      <SidebarAliases
        alias_refs={{ current: {} }}
        aliases={[
          alias("a1", "account.help@astermail.org", true),
          alias("a2", "sam.travel@astermail.org", false),
        ]}
        aliases_expanded={true}
        effective_selected={null}
        handle_nav_click={(callback) => callback()}
        is_collapsed={false}
        is_loading={false}
        navigate={vi.fn()}
        on_create_alias={noop}
        on_settings_click={noop}
        set_aliases_expanded={noop}
        set_selected_item={noop}
      />,
    );
    const row = Array.from(container.querySelectorAll("button")).find((item) =>
      item.textContent?.includes("account.help"),
    )!;

    expect(
      container.querySelectorAll("svg[aria-label='Removed for safety']"),
    ).toHaveLength(1);
    await expect_explained(row, alias_body);
  });
});

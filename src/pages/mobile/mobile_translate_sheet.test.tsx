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
import type { DecryptedThreadMessage } from "@/types/thread";
import type { ReactElement, ReactNode } from "react";

import { describe, it, expect, vi, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { GlobeAltIcon, LanguageIcon } from "@heroicons/react/24/outline";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, string | number>) =>
      params ? `${key}:${Object.values(params).join(",")}` : key,
    language: "en",
  }),
}));
vi.mock("@/components/mobile/mobile_bottom_sheet", () => ({
  MobileBottomSheet: ({
    children,
    aria_label,
  }: {
    children: ReactNode;
    aria_label?: string;
  }) => <section aria-label={aria_label}>{children}</section>,
}));
vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));
vi.mock("@/components/common/encryption_info_dropdown", () => ({
  EncryptionInfoDropdown: () => null,
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: () => {} }));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: { translate_languages: ["en"] } }),
}));

const { MobileTranslateSheet } = await import("./mobile_translate_sheet");
const { MobileActionMenuSheet } = await import("./mobile_detail_sheets");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

function icon_path(icon: ReactElement): string {
  return / d="([^"]+)"/.exec(renderToStaticMarkup(icon))![1];
}

function has_icon(node: Element | null | undefined, icon: ReactElement) {
  return node?.querySelector(`path[d="${icon_path(icon)}"]`) != null;
}

let root: Root | null = null;

afterEach(() => {
  act(() => root?.unmount());
  root = null;
  document.body.innerHTML = "";
});

const message = {
  id: "m1",
  item_type: "received",
  sender_name: "Shop",
  sender_email: "news@shop.example",
  subject: "Hi",
  body: "",
  timestamp: "2026-10-01T07:12:00.000Z",
  is_read: true,
  is_starred: false,
  is_deleted: false,
} as DecryptedThreadMessage;

function render_menu(on_translate?: () => void): HTMLDivElement {
  const container = document.createElement("div");
  const noop = () => {};

  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root!.render(
      <MobileActionMenuSheet
        format_detail={() => "today"}
        is_all_dark={false}
        is_message_dark={false}
        is_pinned={false}
        is_spam={false}
        is_starred={false}
        menu_message={message}
        menu_source="message"
        on_archive={noop}
        on_block={noop}
        on_close={noop}
        on_copy_id={noop}
        on_customize_toolbar={noop}
        on_forward={noop}
        on_message_details={noop}
        on_not_spam={noop}
        on_print={noop}
        on_reply={noop}
        on_reply_all={noop}
        on_report_phishing={noop}
        on_snooze={noop}
        on_spam={noop}
        on_toggle_all_dark_mode={noop}
        on_toggle_dark_mode={noop}
        on_toggle_pin={noop}
        on_toggle_read={noop}
        on_toggle_star={noop}
        on_translate={on_translate}
        on_trash={noop}
        on_view_source={noop}
        t={(key) => key}
      />,
    );
  });

  return container;
}

function button(
  container: HTMLElement,
  label: string,
): HTMLButtonElement | undefined {
  return Array.from(container.querySelectorAll("button")).find(
    (node) => node.textContent === label,
  );
}

describe("translating a message on mobile", () => {
  it("offers translation in the message menu", () => {
    const on_translate = vi.fn();
    const row = button(render_menu(on_translate), "mail.translation_translate");

    act(() => row?.click());

    expect(on_translate).toHaveBeenCalledTimes(1);
  });

  it("shows the translate icon in the message menu", () => {
    const row = button(render_menu(vi.fn()), "mail.translation_translate");

    expect(has_icon(row, <LanguageIcon />)).toBe(true);
    expect(has_icon(row, <GlobeAltIcon />)).toBe(false);
  });

  it("leaves the item out when the message cannot be translated", () => {
    expect(button(render_menu(), "mail.translation_translate")).toBeUndefined();
  });

  it("names the target and labels the list as the message language", () => {
    const container = document.createElement("div");

    document.body.appendChild(container);
    root = createRoot(container);
    act(() => {
      root!.render(
        <MobileTranslateSheet
          is_open
          on_close={() => {}}
          on_select={() => {}}
        />,
      );
    });

    const title = "mail.translation_translate_to:English";

    expect(container.querySelector("h3")?.textContent).toBe(title);
    expect(container.querySelector("section")?.getAttribute("aria-label")).toBe(
      title,
    );
    expect(container.textContent).toContain(
      "mail.translation_message_language",
    );
    expect(
      button(container, "mail.translation_message_language"),
    ).toBeUndefined();
  });

  it("returns the chosen language", () => {
    const on_select = vi.fn();
    const container = document.createElement("div");

    document.body.appendChild(container);
    root = createRoot(container);
    act(() => {
      root!.render(
        <MobileTranslateSheet
          is_open
          on_close={() => {}}
          on_select={on_select}
        />,
      );
    });

    expect(button(container, "English")).toBeUndefined();
    act(() => button(container, "German")?.click());

    expect(on_select).toHaveBeenCalledWith("de");
  });
});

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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot } from "react-dom/client";

vi.mock("@/contexts/theme_context", () => ({
  useTheme: () => ({ theme: "dark" }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences_optional: () => null,
  use_preferences: () => ({
    preferences: {
      font_size_scale: 14,
      email_font_choice: "match_app",
      font_choice: "default",
      dyslexia_font: false,
      link_underlines: false,
      accent_color: "#2563eb",
      accent_color_hover: "#1d4ed8",
    },
  }),
  FONT_SIZE_DEFAULT: 14,
  normalize_font_size_scale: (value: number) => value,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/services/api/client", () => ({
  api_client: { get_access_token: () => null },
}));

vi.mock("@/services/routing/routing_provider", () => ({
  routed_fetch: vi.fn(),
}));

vi.mock("@/services/routing/connection_store", () => ({
  connection_store: {
    get_method: () => "direct",
    get_api_onion_url: () => null,
  },
}));

vi.mock("@/services/lockdown_store", () => ({
  is_any_lockdown_active: () => false,
}));

vi.mock("@/lib/cid_resolver", () => ({
  extract_cid_references: () => [],
  resolve_cid_references: vi.fn(),
  revoke_cid_blob_urls: vi.fn(),
  strip_unresolved_cid_references: (html: string) => html,
}));

vi.mock("@/components/email/reveal_on_fonts_ready", () => ({
  reveal_on_fonts_ready: () => () => {},
}));

const { LoadingToastHost } = await import(
  "@/components/common/loading_toast_host"
);
const { SandboxedEmailRenderer } = await import(
  "@/components/email/sandboxed_email_renderer"
);
const { LOADING_NOTICE_DELAY_MS, needs_settle_remeasure } = await import(
  "@/components/email/sandboxed_email_renderer/helpers"
);

function loading_pill(): HTMLElement | null {
  return document.body.querySelector<HTMLElement>('[data-mail-loading="page"]');
}

describe("SandboxedEmailRenderer loading state", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("holds the loading pill back so a fast message never flashes it", () => {
    const container = document.createElement("div");

    document.body.appendChild(container);
    const root = createRoot(container);

    act(() => {
      root.render(
        <>
          <LoadingToastHost />
          <SandboxedEmailRenderer
            is_plain_text
            email_id="msg-fast"
            sanitized_html="hello there"
          />
        </>,
      );
    });

    expect(loading_pill()).toBeNull();

    act(() => {
      vi.advanceTimersByTime(LOADING_NOTICE_DELAY_MS - 50);
    });

    expect(loading_pill()).toBeNull();

    act(() => {
      vi.advanceTimersByTime(70);
    });

    expect(loading_pill()).not.toBeNull();

    act(() => root.unmount());
    container.remove();
  });

  it("keeps the loading pill out of the layout so the reply bar does not move", () => {
    const container = document.createElement("div");

    document.body.appendChild(container);
    const root = createRoot(container);

    act(() => {
      root.render(
        <>
          <LoadingToastHost />
          <SandboxedEmailRenderer
            is_plain_text
            email_id="msg-slow"
            sanitized_html="hello there"
          />
        </>,
      );
    });

    act(() => {
      vi.advanceTimersByTime(LOADING_NOTICE_DELAY_MS + 20);
    });

    const pill = loading_pill();
    const slot = container.querySelector<HTMLElement>('[aria-busy="true"]');

    expect(pill).not.toBeNull();
    expect(container.contains(pill)).toBe(false);
    expect(pill?.parentElement?.className.split(/\s+/)).toContain("fixed");
    expect(slot).not.toBeNull();
    expect(slot?.childElementCount).toBe(0);
    expect(slot?.className.split(/\s+/)).toContain("pointer-events-none");

    act(() => root.unmount());
    container.remove();
  });
});

describe("needs_settle_remeasure", () => {
  it("skips the settle passes for text-only bodies", () => {
    const body = document.createElement("div");

    body.innerHTML = "<p>plain words only</p>";

    expect(needs_settle_remeasure(body)).toBe(false);
  });

  it("keeps the settle passes when the body can reflow late", () => {
    const body = document.createElement("div");

    body.innerHTML = '<p>text</p><img alt="" src="about:blank">';

    expect(needs_settle_remeasure(body)).toBe(true);
  });
});

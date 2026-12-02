//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot } from "react-dom/client";

vi.mock("@/contexts/theme_context", () => ({
  useTheme: () => ({ theme: "light" }),
}));

vi.mock("@/contexts/preferences_context", () => ({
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

vi.mock("@/lib/email_font_sources", () => ({
  preload_email_fonts: () => Promise.resolve(),
  email_font_src: () => "/fonts/test.woff2",
}));

const pending_reveals: Array<() => void> = [];

vi.mock("@/components/email/reveal_on_fonts_ready", () => ({
  reveal_on_fonts_ready: (_fonts: unknown, reveal: () => void) => {
    pending_reveals.push(reveal);

    return () => {};
  },
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const { SandboxedEmailRenderer } =
  await import("@/components/email/sandboxed_email_renderer");
const { clear_iframe_height_cache, CONTENT_READY_FALLBACK_MS } =
  await import("@/components/email/sandboxed_email_renderer/helpers");

describe("sandboxed renderer restores a blank frame after returning", () => {
  let container: HTMLDivElement;

  const frame = () => container.querySelector("iframe");

  const return_to_page = () => {
    act(() => {
      document.dispatchEvent(new Event("visibilitychange"));
    });
  };

  beforeEach(() => {
    vi.useFakeTimers();
    clear_iframe_height_cache();
    pending_reveals.length = 0;
    container = document.createElement("div");
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  const mount_and_settle = () => {
    const root = createRoot(container);

    act(() => {
      root.render(
        <SandboxedEmailRenderer
          is_plain_text
          email_id="msg-resume"
          sanitized_html="hello there"
        />,
      );
    });
    act(() => {
      vi.advanceTimersByTime(CONTENT_READY_FALLBACK_MS + 100);
    });

    return root;
  };

  it("mounts a fresh frame when the body is empty on return", () => {
    const root = mount_and_settle();
    const before = frame();

    expect(before).not.toBeNull();
    before!.contentDocument!.body.innerHTML = "";
    return_to_page();

    expect(frame()).not.toBe(before);

    act(() => root.unmount());
  });

  it("keeps the frame when the body still has content", () => {
    const root = mount_and_settle();
    const before = frame();

    before!.contentDocument!.body.innerHTML = "<p>hello there</p>";
    return_to_page();

    expect(frame()).toBe(before);

    act(() => root.unmount());
  });
});

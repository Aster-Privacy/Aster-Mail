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
import { afterEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot } from "react-dom/client";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const h = vi.hoisted(() => ({ lockdown: false }));

vi.mock("@/contexts/theme_context", () => ({
  useTheme: () => ({ theme: "light" }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: {
      block_external_content: true,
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
  use_i18n: () => ({ t: (key: string) => key, is_rtl: false }),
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
  is_any_lockdown_active: () => h.lockdown,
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

const { SandboxedEmailRenderer } =
  await import("@/components/email/sandboxed_email_renderer");
const { release_lockdown_hold, start_lockdown_hold } =
  await import("@/services/lockdown_pending");

let container: HTMLDivElement;
let root: ReturnType<typeof createRoot>;

function policy(): string {
  const srcdoc = container.querySelector("iframe")!.getAttribute("srcdoc")!;

  return /Content-Security-Policy" content="([^"]*)"/.exec(srcdoc)![1];
}

async function render_message() {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root.render(
      <SandboxedEmailRenderer
        load_remote_content
        email_id="msg-setting"
        sanitized_html="<p>Hello</p>"
      />,
    );
  });
}

afterEach(async () => {
  await act(async () => {
    release_lockdown_hold();
    root.unmount();
  });
  container.remove();
  h.lockdown = false;
});

describe("message frame while the account setting is unknown", () => {
  it("uses the strict policy until the setting is known", async () => {
    await render_message();
    const normal = policy();

    await act(async () => start_lockdown_hold("account-a"));
    const held = policy();

    expect(held).not.toBe(normal);
    expect(container.querySelector("iframe")).not.toBeNull();

    await act(async () => release_lockdown_hold());
    expect(policy()).toBe(normal);

    h.lockdown = true;
    await act(async () => start_lockdown_hold("account-a"));
    await act(async () => release_lockdown_hold());
    expect(policy()).toBe(held);
  });
});

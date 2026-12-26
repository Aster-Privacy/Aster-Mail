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
import { MemoryRouter, Route, Routes } from "react-router-dom";

const LINK = "https://destination.example/page";

const h = vi.hoisted(() => ({
  lockdown: false,
  open_external: vi.fn(),
  i18n: { t: (key: string) => key },
}));

vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => h.i18n }));
vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ has_keys: false }),
  use_auth_safe: () => ({ has_keys: false }),
}));
vi.mock("@/contexts/preferences_context", async (load_original) => ({
  ...(await load_original<typeof import("@/contexts/preferences_context")>()),
  use_preferences: () => ({
    preferences: { external_link_warning_dismissed: true },
    update_preference: vi.fn(),
  }),
}));
vi.mock("@/services/lockdown_store", async (load_original) => ({
  ...(await load_original<typeof import("@/services/lockdown_store")>()),
  is_any_lockdown_active: () => h.lockdown,
}));
vi.mock("@/utils/open_link", () => ({ open_external: h.open_external }));
vi.mock("@/components/modals/external_link_warning_modal", () => ({
  ExternalLinkWarningModal: ({ is_open }: { is_open: boolean }) =>
    is_open ? <div data-testid="link_warning" /> : null,
}));
vi.mock("@/services/crypto/secure_view_key", async (original) => ({
  ...(await original<typeof import("@/services/crypto/secure_view_key")>()),
  derive_secure_view_key: vi.fn(async () => "a2V5"),
}));
vi.mock("@/services/crypto/secure_message_crypto", async (original) => ({
  ...(await original<
    typeof import("@/services/crypto/secure_message_crypto")
  >()),
  derive_auth_proof: vi.fn(async () => "cHJvb2Y="),
}));
vi.mock("@/lib/html_sanitizer", () => ({
  sanitize_html: (html: string) => ({ html }),
}));
vi.mock("@/lib/secure_view_inline_images", () => ({
  resolve_secure_view_images: (html: string, attachments: unknown[]) => ({
    html,
    listed: attachments,
  }),
}));
vi.mock("@/components/email/pdf_preview_modal", () => ({
  PdfPreviewModal: () => null,
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const { default: SecureViewPage } = await import("./secure_view");
const { ExternalLinkProvider } =
  await import("@/contexts/external_link_context");

const fetch_mock = vi.fn();

let container: HTMLDivElement;
let root: Root;

function respond(payload: unknown) {
  return { ok: true, status: 200, json: async () => payload };
}

async function open_message(): Promise<HTMLIFrameElement> {
  await act(async () => {
    root.render(
      <MemoryRouter initialEntries={["/view/tok"]}>
        <ExternalLinkProvider>
          <Routes>
            <Route element={<SecureViewPage />} path="/view/:token" />
          </Routes>
        </ExternalLinkProvider>
      </MemoryRouter>,
    );
  });

  const input = container.querySelector("input")!;
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )?.set;

  await act(async () => {
    setter?.call(input, "orchard-lantern-47-quiet");
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await act(async () => {
    [...container.querySelectorAll("button")]
      .find((b) => b.textContent === "secure_view.view_button")!
      .click();
  });

  return container.querySelector("iframe")!;
}

async function click_link_in(frame: HTMLIFrameElement): Promise<MouseEvent> {
  const doc = document.implementation.createHTMLDocument("message");

  doc.body.innerHTML = `<a href="${LINK}">Read more</a>`;
  Object.defineProperty(frame, "contentDocument", {
    configurable: true,
    get: () => doc,
  });
  await act(async () => {
    frame.dispatchEvent(new Event("load"));
  });

  const click = new MouseEvent("click", {
    bubbles: true,
    cancelable: true,
    button: 0,
  });

  await act(async () => {
    doc.querySelector("a")!.dispatchEvent(click);
  });

  return click;
}

beforeEach(() => {
  h.lockdown = false;
  h.open_external.mockReset();
  fetch_mock.mockImplementation(async (url: string, init?: RequestInit) => {
    if (init?.method === "GET") {
      return respond({
        sender_email: "ada@astermail.org",
        recipient_email: "grace@example.com",
        expires_at: "2030-01-01T00:00:00Z",
        requires_password: true,
        is_expired: false,
        is_deleted: false,
        time_remaining_seconds: 3600,
        is_zero_knowledge: false,
        password_kdf: {
          algorithm: "argon2id",
          version: 19,
          memory_kib: 65536,
          iterations: 3,
          parallelism: 4,
          key_length: 32,
          salt: "AQIDBAUGBwgJCgsMDQ4PEA==",
        },
      });
    }
    if (String(url).endsWith("/verify")) {
      return respond({
        success: true,
        content: {
          is_zero_knowledge: false,
          subject: "Quarterly numbers",
          body: `<a href="${LINK}">Read more</a>`,
          sender_email: "ada@astermail.org",
        },
      });
    }

    return respond({ success: true });
  });
  vi.stubGlobal("fetch", fetch_mock);
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => {
    root.unmount();
  });
  container.remove();
  vi.unstubAllGlobals();
});

describe("links in a password protected message", () => {
  it("gives the frame no way to open a window on its own", async () => {
    const frame = await open_message();

    expect(frame.getAttribute("sandbox")).not.toContain("allow-popups");
    expect(frame.getAttribute("srcdoc")).toContain("script-src 'none';");
    expect(frame.getAttribute("srcdoc")).not.toContain("<script");
  });

  it("opens a link through the link check", async () => {
    const frame = await open_message();
    const click = await click_link_in(frame);

    expect(click.defaultPrevented).toBe(true);
    expect(h.open_external).toHaveBeenCalledWith(LINK);
  });

  it("asks instead of opening while Lockdown Mode is on", async () => {
    h.lockdown = true;
    const frame = await open_message();

    await click_link_in(frame);

    expect(
      container.querySelector('[data-testid="link_warning"]'),
    ).not.toBeNull();
    expect(h.open_external).not.toHaveBeenCalled();
  });
});

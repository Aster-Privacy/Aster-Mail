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
import type { ExternalContentReport } from "@/lib/html_sanitizer";
import type { ReactNode } from "react";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const verdict = vi.hoisted(() => ({
  result: (): Promise<{ level: string }> => new Promise(() => {}),
}));

const probe = vi.hoisted(() => ({
  sanitize_calls: 0,
  bodies: [] as {
    html: string;
    is_plain_text: boolean;
    load_remote_content: boolean;
  }[],
}));

vi.mock("@/lib/html_sanitizer", async (import_original) => {
  const actual = await import_original<typeof import("@/lib/html_sanitizer")>();

  return {
    ...actual,
    sanitize_html: (
      ...args: Parameters<typeof actual.sanitize_html>
    ): ReturnType<typeof actual.sanitize_html> => {
      probe.sanitize_calls += 1;

      return actual.sanitize_html(...args);
    },
  };
});

vi.mock("@/components/ui/dropdown_menu", () => {
  const Pass = ({ children }: { children?: ReactNode }) => <>{children}</>;
  const Item = ({
    children,
    onClick,
  }: {
    children?: ReactNode;
    onClick?: (event: { stopPropagation: () => void }) => void;
  }) => (
    <button
      role="menuitem"
      type="button"
      onClick={() => onClick?.({ stopPropagation: () => {} })}
    >
      {children}
    </button>
  );

  return {
    DropdownMenu: Pass,
    DropdownMenuTrigger: Pass,
    DropdownMenuContent: Pass,
    DropdownMenuItem: Item,
    DropdownMenuSeparator: () => null,
    DropdownMenuSub: Pass,
    DropdownMenuSubTrigger: Pass,
    DropdownMenuSubContent: Pass,
    DropdownMenuLabel: Pass,
  };
});

vi.mock("@/components/email/thread_message_body", () => ({
  ThreadMessageBody: (props: {
    sanitized_html: string;
    is_plain_text: boolean;
    load_remote_content: boolean;
  }) => {
    probe.bodies.push({
      html: props.sanitized_html,
      is_plain_text: props.is_plain_text,
      load_remote_content: props.load_remote_content,
    });

    return <div data-testid="message-body" />;
  },
}));

vi.mock("@/components/email/attachment_list", () => ({
  AttachmentList: () => null,
}));

vi.mock("@/components/email/thread_message_actions", () => ({
  ThreadMessageActions: () => null,
}));

vi.mock("@/components/email/banners/translation_banner", () => ({
  TranslationBanner: () => null,
}));

vi.mock("@/components/email/hooks/use_email_translation", () => ({
  use_email_translation: () => ({ on_document_ready: undefined }),
}));

vi.mock("@/lib/phishing_analyzer", () => ({
  analyze_email_content: () => verdict.result(),
}));

vi.mock("@/services/contact_email_index", async (import_original) => ({
  ...(await import_original<typeof import("@/services/contact_email_index")>()),
  has_contact_index: () => true,
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));

vi.mock("@/components/profile/sender_profile_trigger", () => ({
  SenderProfileTrigger: ({ children }: { children: ReactNode }) => (
    <>{children}</>
  ),
}));

vi.mock("@/hooks/use_alias_delivery", () => ({
  normalize_alias_candidates: () => "",
  use_alias_delivery: () => null,
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth_safe: () => null,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("@/hooks/use_date_format", () => ({
  use_date_format: () => ({
    format_email_detail: () => "Oct 5, 2026",
    format_exact_datetime: () => "Oct 5, 2026",
  }),
}));

const settings = vi.hoisted(() => ({
  preferences: {} as Record<string, unknown>,
  update_preference: vi.fn(),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => settings,
}));

const { DEFAULT_PREFERENCES } = await import("@/services/api/preferences");
const { ThreadMessageBlock } = await import("./thread_message_block");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const NEWSLETTER_HTML = [
  "<html><head>",
  '<link rel="stylesheet" href="https://cdn.news.example/style.css">',
  "<style>@import url(https://cdn.news.example/fonts.css); @font-face{font-family:Garden;src:url(https://cdn.news.example/garden.woff2)} .hero{background:url(https://cdn.news.example/bg.png)}</style>",
  "</head><body>",
  '<table width="600"><tr><td class="hero">',
  '<img src="https://cdn.news.example/banner.png" alt="Autumn issue">',
  "<h1>Autumn in the garden</h1>",
  "<p>Rich layout paragraph.</p>",
  '<img src="https://track.news.example/open.gif" width="1" height="1">',
  "</td></tr></table></body></html>",
].join("");

function make_message(
  id: string,
  extra: Partial<DecryptedThreadMessage> = {},
): DecryptedThreadMessage {
  return {
    id,
    item_type: "received",
    sender_name: "Garden Weekly",
    sender_email: "news@news.example",
    subject: "Autumn in the garden",
    body: NEWSLETTER_HTML,
    html_content: NEWSLETTER_HTML,
    timestamp: "2026-10-01T07:12:00.000Z",
    is_read: true,
    is_starred: false,
    is_deleted: false,
    is_external: true,
    dmarc_result: "pass",
    sender_aligned: true,
    ...extra,
  };
}

let root: Root | null = null;
let container: HTMLDivElement | null = null;
let reports: ExternalContentReport[] = [];
let load_requests: { id: string; types: string[] | undefined }[] = [];

beforeEach(() => {
  vi.useFakeTimers();
  probe.sanitize_calls = 0;
  probe.bodies.length = 0;
  reports = [];
  load_requests = [];
  settings.update_preference.mockClear();
  verdict.result = () => Promise.resolve({ level: "safe" });
  use_domains([]);
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
  vi.useRealTimers();
});

async function flush_timers(): Promise<void> {
  await act(async () => {
    vi.runAllTimers();
  });
}

async function render_block(
  extra: Partial<DecryptedThreadMessage> = {},
): Promise<void> {
  act(() => {
    root!.render(
      <ThreadMessageBlock
        is_expanded
        is_single_message
        is_own_message={false}
        loaded_content_types={new Set()}
        message={make_message("news_1", extra)}
        on_external_content_detected={(report) => reports.push(report)}
        on_load_external_content={(id, types) =>
          load_requests.push({ id, types })
        }
        on_toggle={() => {}}
      />,
    );
  });
  await flush_timers();
}

function load_button(): HTMLButtonElement | null {
  return container!.querySelector<HTMLButtonElement>(
    "[data-testid='load-external-content']",
  );
}

function trust_button(): HTMLButtonElement | null {
  return container!.querySelector<HTMLButtonElement>(
    "[data-testid='trust-image-domain']",
  );
}

function blocked_types(): string[] {
  const report = reports.at(-1);

  expect(report).toBeDefined();

  return report!.blocked_items.map((item) => item.type);
}

function use_domains(trusted_image_domains: string[]) {
  settings.preferences = {
    ...DEFAULT_PREFERENCES,
    load_remote_images: "ask",
    block_remote_images: true,
    trusted_image_domains,
  };
}

describe("ThreadMessageBlock trusted image domains", () => {
  it("offers the sender's domain and saves the choice", async () => {
    await render_block();

    expect(blocked_types()).toContain("image");
    act(() => trust_button()!.click());
    expect(settings.update_preference).toHaveBeenCalledWith(
      "trusted_image_domains",
      ["news.example"],
      true,
    );
    expect(load_requests).toHaveLength(0);
  });

  it("loads images but keeps every other type blocked", async () => {
    use_domains(["news.example"]);
    await render_block();

    expect(probe.sanitize_calls).toBe(1);
    expect(reports).toHaveLength(0);
    expect(probe.bodies.some(({ html }) => html !== "")).toBe(false);

    await flush_timers();

    expect(probe.sanitize_calls).toBe(2);
    const html = probe.bodies.at(-1)?.html;

    expect(html).toContain("banner.png");
    expect(html).not.toContain("garden.woff2");
    expect(html).not.toContain("style.css");
    expect(html).not.toContain("fonts.css");
    const rendered = new DOMParser().parseFromString(html!, "text/html");
    const tracker = rendered.querySelector("[data-tracking-pixel='true']");

    expect(tracker?.getAttribute("data-blocked")).toBe("true");
    expect(tracker?.getAttribute("src")).toMatch(/^data:image\/svg\+xml,/);
    expect(
      [...rendered.querySelectorAll("img")].filter(({ src }) =>
        src.includes("open.gif"),
      ),
    ).toHaveLength(0);
    expect(
      container!.querySelector("[data-testid='trackers-blocked']"),
    ).not.toBe(null);
    expect(trust_button()).toBe(null);
    act(() => load_button()!.click());
    expect(load_requests).toEqual([{ id: "news_1", types: ["font"] }]);
  });

  it.each<[string, Partial<DecryptedThreadMessage>]>([
    ["fails authentication", { dmarc_result: "fail" }],
    ["has no authentication result", { dmarc_result: undefined }],
    ["is spam", { is_spam: true }],
    ["comes from a subdomain", { sender_email: "news@mail.news.example" }],
  ])("keeps images blocked when the message %s", async (_name, extra) => {
    use_domains(["news.example"]);
    await render_block(extra);

    expect(blocked_types()).toContain("image");
  });

  it.each<[string, () => Promise<{ level: string }>]>([
    ["is pending", () => new Promise(() => {})],
    ["fails", () => Promise.reject(new Error("offline"))],
    ["finds a problem", () => Promise.resolve({ level: "suspicious" })],
  ])(
    "keeps images blocked when the content check %s",
    async (_name, result) => {
      verdict.result = result;
      use_domains(["news.example"]);
      await render_block();

      expect(blocked_types()).toContain("image");
      expect(trust_button()).toBe(null);
    },
  );
});

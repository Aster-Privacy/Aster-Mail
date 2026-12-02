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

const h = vi.hoisted(() => ({
  copy_text: vi.fn(async (_value: string) => true),
  show_toast: vi.fn(),
  favicon_calls: [] as Array<[string, boolean]>,
  favicon_src: "data:,",
  logos_allowed: true,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, string>) =>
      params ? `${key} ${Object.values(params).join(" ")}` : key,
  }),
}));

vi.mock("@/utils/copy_text", () => ({
  copy_text: (value: string) => h.copy_text(value),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: (...args: unknown[]) => h.show_toast(...args),
}));

vi.mock("@/hooks/use_favicon_src", () => ({
  use_favicon_src: (domain: string, enabled: boolean) => {
    h.favicon_calls.push([domain, enabled]);

    return enabled ? h.favicon_src : "data:,";
  },
}));

vi.mock("@/contexts/sender_logo_context", () => ({
  use_sender_logos_allowed: () => h.logos_allowed,
}));

const { ExternalLinkWarningModal, LONG_ADDRESS_LENGTH } =
  await import("./external_link_warning_modal");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const LONG_URL =
  "https://click.example-mail.com/ls/click?upn=u001.abcdefghijklmnopqrstuvwxyz0123456789&utm_source=newsletter&utm_medium=email&utm_campaign=autumn";

interface RenderOptions {
  url?: string;
  kind?: "link" | "unsubscribe";
  link_text?: string;
  lockdown_active?: boolean;
  return_focus_to?: HTMLElement | null;
}

let root: Root | null = null;
let container: HTMLDivElement | null = null;
const on_close = vi.fn();
const on_confirm = vi.fn();
const on_dismiss_permanently = vi.fn();

function render(options: RenderOptions = {}) {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root!.render(
      <ExternalLinkWarningModal
        is_open
        kind={options.kind}
        link_text={options.link_text}
        lockdown_active={options.lockdown_active}
        on_close={on_close}
        on_confirm={on_confirm}
        on_dismiss_permanently={on_dismiss_permanently}
        return_focus_to={options.return_focus_to}
        url={options.url ?? "https://www.forbes.com/sites/story"}
      />,
    );
  });
}

function q<T extends Element = HTMLElement>(selector: string): T | null {
  return document.body.querySelector<T>(selector);
}

function button(action: "open" | "cancel"): HTMLButtonElement | null {
  return q<HTMLButtonElement>(`[data-action="${action}"]`);
}

function click(el: Element | null) {
  expect(el).not.toBeNull();
  act(() => {
    (el as HTMLElement).click();
  });
}

function url_text(): string {
  const paragraph = q('[data-testid="link_destination_url"] p');

  if (!paragraph) return "";
  const copy = paragraph.cloneNode(true) as HTMLElement;

  copy.querySelectorAll(".sr-only").forEach((el) => el.remove());

  return copy.textContent ?? "";
}

function signals(): string[] {
  return Array.from(document.body.querySelectorAll("[data-signal]")).map(
    (el) => el.getAttribute("data-signal") ?? "",
  );
}

beforeEach(() => {
  vi.useFakeTimers();
  on_close.mockReset();
  on_confirm.mockReset();
  on_dismiss_permanently.mockReset();
  h.copy_text.mockReset();
  h.copy_text.mockResolvedValue(true);
  h.show_toast.mockReset();
  h.favicon_calls = [];
  h.favicon_src = "data:,";
  h.logos_allowed = true;
});

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  root = null;
  container = null;
  vi.useRealTimers();
});

describe("ExternalLinkWarningModal", () => {
  it("shows the registrable domain once and the full address once", () => {
    render({ url: "https://www.forbes.com/sites/story" });

    const dialog = q('[role="alertdialog"]')!;

    expect(q('[data-testid="link_destination_site"]')?.textContent).toBe(
      "forbes.com",
    );
    expect(q('[data-testid="link_destination_host"]')).toBeNull();
    expect(url_text()).toBe("https://www.forbes.com/sites/story");
    expect(dialog.textContent?.split("forbes.com")).toHaveLength(3);
    expect(dialog.textContent?.split("https://www.forbes.com")).toHaveLength(2);
    expect(dialog.textContent).toContain("common.link_dialog_title");
  });

  it("keeps the scheme and host unbroken and breaks the path only after separators", () => {
    render({ url: "https://www.forbes.com/sites/a?b=1&c=2" });

    const paragraph = q('[data-testid="link_destination_address"]')!;
    const chunks = Array.from(paragraph.children).filter(
      (el) => el.tagName !== "WBR",
    );

    expect(chunks[0].textContent).toBe("https://www.");
    expect(chunks[0].className).toContain("whitespace-nowrap");
    expect(paragraph.querySelectorAll("wbr").length).toBe(chunks.length - 1);
    for (const chunk of chunks.slice(1)) {
      const text = chunk.textContent ?? "";

      expect(text.slice(0, -1)).not.toMatch(/[/?&=]/);
    }
    expect(paragraph.getAttribute("dir")).toBe("ltr");
    expect(paragraph.parentElement?.className).toContain("text-[13px]");
    expect(paragraph.parentElement?.className).toContain("text-start");
  });

  it("lets only a segment longer than a line break anywhere", () => {
    const token = "x".repeat(64);

    render({ url: `https://example.com/a/${token}` });

    const paragraph = q('[data-testid="link_destination_url"] p')!;
    const wide = Array.from(paragraph.querySelectorAll(".break-all"));

    expect(wide).toHaveLength(1);
    expect(wide[0].textContent).toBe(token);
  });

  it("labels the dialog and describes it with the body, the address and the warnings", () => {
    render({ url: "http://example.com/" });

    const dialog = q('[role="alertdialog"]')!;
    const described = (dialog.getAttribute("aria-describedby") ?? "").split(
      " ",
    );
    const warnings = q('[data-testid="link_warnings"]')!;
    const address = q('[data-testid="link_destination_url"] p')!;
    const title = document.getElementById(
      dialog.getAttribute("aria-labelledby") ?? "",
    );

    expect(dialog.getAttribute("aria-modal")).toBe("true");
    expect(title?.textContent).toBe("common.link_dialog_title");
    expect(described).toHaveLength(3);
    expect(document.getElementById(described[0])?.textContent).toBe(
      "common.link_dialog_body",
    );
    expect(described).toContain(address.id);
    expect(described).toContain(warnings.id);
    expect(warnings.getAttribute("aria-label")).toBe(
      "common.link_dialog_warnings_label",
    );
  });

  it("puts the full address in the accessible text exactly once", () => {
    render({ url: LONG_URL });

    const dialog = q('[role="alertdialog"]')!;

    expect(dialog.textContent?.split(LONG_URL)).toHaveLength(2);
    expect(q('[data-testid="link_destination_url"] [title]')).toBeNull();
    expect(
      q('[data-testid="link_destination_site"]')?.getAttribute("title"),
    ).toBeNull();
  });

  it("shows the punycode form of an internationalized domain beside the readable one", () => {
    render({ url: "https://www.münchen.de/rathaus" });

    expect(q('[data-testid="link_destination_site"]')?.textContent).toBe(
      "münchen.de",
    );
    expect(url_text()).toBe("https://www.xn--mnchen-3ya.de/rathaus");
  });

  it("shows only the punycode form of a lookalike domain", () => {
    render({ url: "https://аpple.com/login" });

    expect(q('[data-testid="link_destination_site"]')?.textContent).toBe(
      "xn--pple-43d.com",
    );
    expect(url_text()).toBe("https://xn--pple-43d.com/login");
    expect(signals()).toContain("lookalike");
  });

  it("renders markup in an address and in link text as plain text", () => {
    const html = 'javascript:"><img src=x onerror=alert(1)><b>x</b>';

    render({ url: html });
    expect(q('[role="alertdialog"] img')).toBeNull();
    expect(q('[role="alertdialog"] b')).toBeNull();
    expect(url_text()).toBe(html);
    act(() => root?.unmount());
    container?.remove();

    render({
      url: "https://evil.example/?q=<script>alert(1)</script>",
      link_text: "<img src=x onerror=alert(1)>paypal.com",
    });
    expect(q('[role="alertdialog"] script')).toBeNull();
    expect(q('[role="alertdialog"] img')).toBeNull();
    expect(url_text()).toBe(
      "https://evil.example/?q=%3Cscript%3Ealert(1)%3C/script%3E",
    );
  });

  it("shows no warnings for a plain https link", () => {
    render();

    expect(q('[data-testid="link_warnings"]')).toBeNull();
  });

  it("warns about each signal only when it applies", () => {
    render({ url: "http://example.com/" });
    expect(signals()).toEqual(["not_encrypted"]);
    act(() => root?.unmount());

    render({ url: "https://xn--pple-43d.com/" });
    expect(signals()).toEqual(["lookalike"]);
    expect(q('[data-signal="lookalike"]')?.textContent).toContain("аpple.com");
    act(() => root?.unmount());

    render({ url: "https://evil.example/", link_text: "paypal.com" });
    expect(signals()).toEqual(["text_mismatch"]);
    expect(q('[data-signal="text_mismatch"] strong')?.textContent).toBe(
      "paypal.com",
    );
    act(() => root?.unmount());

    render({ url: "https://198.51.100.7/" });
    expect(signals()).toEqual(["ip_address"]);
  });

  it("collapses a long address and expands it on request", () => {
    expect(LONG_URL.length).toBeGreaterThan(LONG_ADDRESS_LENGTH);
    render({ url: LONG_URL });

    const region = q('[data-testid="link_destination_url"]')!;
    const toggle = q<HTMLButtonElement>("[aria-expanded]")!;

    expect(region.getAttribute("data-expanded")).toBe("false");
    expect(region.querySelector("p")?.className).toContain("line-clamp-2");
    expect(toggle.getAttribute("aria-controls")).toBe(
      region.querySelector("p")?.id,
    );
    expect(toggle.textContent).toBe("common.link_dialog_show_full");

    click(toggle);
    expect(region.getAttribute("data-expanded")).toBe("true");
    expect(region.querySelector("p")?.className).not.toContain("line-clamp-2");
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(toggle.textContent).toBe("common.show_less");
    expect(url_text()).toBe(LONG_URL);

    click(toggle);
    expect(region.getAttribute("data-expanded")).toBe("false");
  });

  it("hides the expand control for a short address", () => {
    render({ url: "https://example.com/a" });

    expect(q("[aria-expanded]")).toBeNull();
  });

  it("copies the exact link and confirms it", async () => {
    render({ url: LONG_URL });

    const copy = q<HTMLButtonElement>("[data-copied]")!;
    const icon_before = copy.innerHTML;

    await act(async () => {
      copy.click();
    });

    expect(copy.innerHTML).toBe(icon_before);
    expect(h.show_toast).toHaveBeenCalledWith("common.link_copied", "success");

    const status = q('[data-testid="link_copy_status"]')!;

    expect(h.copy_text).toHaveBeenCalledWith(LONG_URL);
    expect(copy.getAttribute("data-copied")).toBe("true");
    expect(copy.getAttribute("aria-label")).toBe("common.copied");
    expect(status.getAttribute("aria-live")).toBe("polite");
    expect(status.getAttribute("role")).toBe("status");
    expect(status.textContent).toBe("common.link_copied");

    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(copy.getAttribute("data-copied")).toBe("false");
    expect(status.textContent).toBe("");
  });

  it("announces a copied email address", async () => {
    render({ url: "mailto:ada@example.com" });

    await act(async () => {
      q<HTMLButtonElement>("[data-copied]")!.click();
    });

    expect(h.copy_text).toHaveBeenCalledWith("ada@example.com");
    expect(h.show_toast).toHaveBeenCalledWith(
      "common.address_copied_to_clipboard",
      "success",
    );
    expect(q('[data-testid="link_copy_status"]')?.textContent).toBe(
      "common.address_copied_to_clipboard",
    );
  });

  it("gives every control a target of at least 24 px", () => {
    render({ url: LONG_URL });

    expect(q("[aria-expanded]")?.className).toContain("min-h-6");
    expect(q("[aria-expanded]")?.className).toContain("focus-visible:outline");
    expect(q("[data-copied]")?.className).toContain("aster_island_icon_btn");
    expect(
      q('label[for="external-link-dont-show-checkbox"]')?.className,
    ).toContain("min-h-11");
  });

  it("names the copy button for what it copies", () => {
    render();
    expect(q("[data-copied]")?.getAttribute("aria-label")).toBe(
      "common.link_dialog_copy",
    );
    act(() => root?.unmount());
    container?.remove();

    render({ url: "mailto:ada@example.com" });
    expect(q("[data-copied]")?.getAttribute("aria-label")).toBe(
      "common.copy_address",
    );
  });

  it("groups the site, the address and the copy button in one card", () => {
    render({ url: LONG_URL });

    const card = q('[data-testid="link_destination_card"]')!;

    expect(card.className).toContain("aster_island");
    expect(
      card.querySelector('[data-testid="link_destination_site"]'),
    ).not.toBeNull();
    expect(
      card.querySelector('[data-testid="link_destination_url"]'),
    ).not.toBeNull();
    expect(card.querySelector("[data-copied]")).not.toBeNull();
    expect(card.querySelector("[aria-expanded]")).not.toBeNull();
  });

  it("starts the address and the toggle on the same edge as the site name", () => {
    render({ url: LONG_URL });

    const icon = q('[data-testid="link_destination_icon"]')!;
    const grid = icon.parentElement!;

    expect(grid.className).toContain("grid-cols-[20px_minmax(0,1fr)]");
    expect(icon.className).toContain("h-5 w-5");
    expect(q('[data-testid="link_destination_url"]')?.className).toContain(
      "col-start-2",
    );
    expect(q("[aria-expanded]")?.className).toContain("col-start-2");
  });

  it("shows a fallback glyph at the icon size when no site icon is available", () => {
    render({ url: "https://www.forbes.com/sites/story" });

    const glyph = q('[data-testid="link_destination_glyph"]');

    expect(glyph).not.toBeNull();
    expect(glyph?.getAttribute("class")).toContain("h-4 w-4");
    expect(q('[data-testid="link_destination_favicon"]')).toBeNull();
  });

  it("keeps the glyph slot for mail and blocked links", () => {
    for (const url of ["mailto:ada@example.com", "javascript:alert(1)"]) {
      render({ url });
      expect(
        q(
          '[data-testid="link_destination_icon"] [data-testid="link_destination_glyph"]',
        ),
      ).not.toBeNull();
      act(() => root?.unmount());
      container?.remove();
    }
  });

  it("draws the Don't show again option as a full-width row", () => {
    render();

    const row = q('[data-testid="link_dont_show_row"]')!;

    expect(row.tagName).toBe("LABEL");
    expect(row.className).toContain("aster_island_row");
    expect(row.className).toContain("aster_island_row_pressable");
    expect(row.className).toContain("w-[calc(100%+1.5rem)]");
    expect(row.className).not.toContain("w-fit");
  });

  it("reports a failed copy", async () => {
    h.copy_text.mockResolvedValue(false);
    render();

    await act(async () => {
      q<HTMLButtonElement>("[data-copied]")!.click();
    });

    expect(h.show_toast).toHaveBeenCalledWith("common.failed_to_copy", "error");
    expect(q("[data-copied]")?.getAttribute("data-copied")).toBe("false");
  });

  it("focuses Cancel first for every kind of link", () => {
    for (const url of [
      "https://www.forbes.com/sites/story",
      "http://example.com/",
      "mailto:ada@example.com",
      "javascript:alert(1)",
    ]) {
      render({ url });
      expect(document.activeElement).toBe(button("cancel"));
      act(() => root?.unmount());
      container?.remove();
    }
    root = null;
    container = null;
  });

  it("never opens on a stray Enter outside the buttons", () => {
    render();

    act(() => {
      q('[data-testid="link_destination_url"]')!.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
      );
    });
    act(() => {
      vi.advanceTimersByTime(200);
    });

    expect(on_confirm).not.toHaveBeenCalled();
  });

  it("returns focus to the link that opened it", () => {
    const link = document.createElement("a");

    link.href = "https://www.forbes.com/sites/story";
    link.textContent = "story";
    document.body.appendChild(link);
    render({ return_focus_to: link });

    act(() => {
      q('[role="alertdialog"]')!.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
      );
    });
    act(() => {
      vi.advanceTimersByTime(400);
    });

    expect(on_close).toHaveBeenCalledTimes(1);
    expect(document.activeElement).toBe(link);
    link.remove();
  });

  it("cancels with Escape", () => {
    render();

    act(() => {
      q('[role="alertdialog"]')!.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
      );
    });
    act(() => {
      vi.advanceTimersByTime(200);
    });

    expect(on_close).toHaveBeenCalledTimes(1);
    expect(on_confirm).not.toHaveBeenCalled();
  });

  it("remembers Don't show again only when the link opens", () => {
    render();

    const checkbox = q<HTMLInputElement>("#external-link-dont-show-checkbox")!;

    click(checkbox);
    expect(checkbox.checked).toBe(true);
    click(button("open"));
    act(() => {
      vi.advanceTimersByTime(200);
    });

    expect(on_dismiss_permanently).toHaveBeenCalledTimes(1);
    expect(on_confirm).toHaveBeenCalledTimes(1);
  });

  it("does not remember Don't show again on cancel", () => {
    render();

    click(q("#external-link-dont-show-checkbox"));
    click(button("cancel"));
    act(() => {
      vi.advanceTimersByTime(200);
    });

    expect(on_dismiss_permanently).not.toHaveBeenCalled();
    expect(on_close).toHaveBeenCalledTimes(1);
  });

  it("offers no way to open a javascript or data link", () => {
    for (const url of ["javascript:alert(1)", "data:text/html,hi"]) {
      render({ url });

      expect(button("open")).toBeNull();
      expect(q("#external-link-dont-show-checkbox")).toBeNull();
      expect(q("[data-copied]")).toBeNull();
      expect(q('[role="alertdialog"]')?.getAttribute("data-link-kind")).toBe(
        "blocked",
      );
      expect(button("cancel")?.textContent).toBe("common.close");
      act(() => root?.unmount());
      container?.remove();
    }
    root = null;
    container = null;
  });

  it("hides Open link in lockdown", () => {
    render({ lockdown_active: true });

    expect(button("open")).toBeNull();
    expect(q("#external-link-dont-show-checkbox")).toBeNull();
  });

  it("explains why links stay closed in lockdown", () => {
    render({ lockdown_active: true });

    const dialog = q('[role="alertdialog"]');

    expect(dialog?.textContent).toContain("common.link_dialog_lockdown_title");
    expect(dialog?.textContent).toContain("common.link_dialog_lockdown_body");
    expect(dialog?.textContent).not.toContain("common.link_dialog_body");
  });

  it("shows the address of a mailto link", () => {
    render({ url: "mailto:ada@example.com?subject=Hi" });

    expect(q('[data-testid="link_destination_site"]')?.textContent).toBe(
      "ada@example.com",
    );
    expect(q('[role="alertdialog"]')?.textContent).toContain(
      "common.link_dialog_mail_title",
    );
  });

  it("shows the proxied site icon for a plain web link", () => {
    h.favicon_src = "blob:favicon";
    render({ url: "https://www.forbes.com/sites/story" });

    expect(h.favicon_calls).toContainEqual(["forbes.com", true]);
    expect(
      q<HTMLImageElement>(
        '[data-testid="link_destination_favicon"]',
      )?.getAttribute("src"),
    ).toBe("blob:favicon");
  });

  it("shows no icon while the proxied icon is unavailable", () => {
    render({ url: "https://www.forbes.com/sites/story" });

    expect(q('[data-testid="link_destination_favicon"]')).toBeNull();
  });

  it("never requests an icon for a link with a warning, an IP host, or with logos off", () => {
    h.favicon_src = "blob:favicon";
    render({ url: "http://deals.example.net/offer" });
    expect(q('[data-testid="link_destination_favicon"]')).toBeNull();
    act(() => root?.unmount());
    container?.remove();

    render({ url: "https://203.0.113.9/download" });
    expect(q('[data-testid="link_destination_favicon"]')).toBeNull();
    act(() => root?.unmount());
    container?.remove();

    h.logos_allowed = false;
    render({ url: "https://www.forbes.com/sites/story" });
    expect(q('[data-testid="link_destination_favicon"]')).toBeNull();
    expect(h.favicon_calls.every(([, enabled]) => !enabled)).toBe(true);
  });

  it("asks before opening an unsubscribe page and keeps the site visible", () => {
    render({ kind: "unsubscribe", url: "https://news.example.com/unsub?u=1" });

    expect(q("h2")?.textContent ?? document.body.textContent).toContain(
      "common.unsubscribe_dialog_title",
    );
    expect(document.body.textContent).toContain(
      "common.unsubscribe_dialog_body",
    );
    expect(button("open")?.textContent).toBe("common.unsubscribe_dialog_open");
    expect(q('[data-testid="link_destination_site"]')?.textContent).toBe(
      "example.com",
    );
    expect(q("#external-link-dont-show-checkbox")).not.toBeNull();
  });

  it("remembers Don't show again for an unsubscribe page when it opens", () => {
    render({ kind: "unsubscribe", url: "https://news.example.com/unsub" });

    click(q("#external-link-dont-show-checkbox"));
    click(button("open"));
    act(() => {
      vi.advanceTimersByTime(200);
    });

    expect(on_dismiss_permanently).toHaveBeenCalledTimes(1);
    expect(on_confirm).toHaveBeenCalledTimes(1);
  });

  it("keeps the blocked copy for an unsafe unsubscribe link", () => {
    render({ kind: "unsubscribe", url: "javascript:alert(1)" });

    expect(button("open")).toBeNull();
    expect(document.body.textContent).toContain(
      "common.link_dialog_blocked_title",
    );
  });
});

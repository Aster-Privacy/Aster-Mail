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

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, values?: Record<string, string | number>) =>
      values ? `${key}:${Object.values(values).join("|")}` : key,
    language: "en",
  }),
}));

const copy_text = vi.fn<(value: string) => Promise<boolean>>();
const show_toast = vi.fn();
const mark_copied_code_read = vi.fn();
let phishing_level: "safe" | "suspicious" | "dangerous" = "safe";
let own_addresses: string[] = [];

vi.mock("@/utils/copy_text", () => ({
  copy_text: (value: string) => copy_text(value),
}));

vi.mock("@/services/copied_code_read", () => ({
  mark_copied_code_read: (...args: unknown[]) => mark_copied_code_read(...args),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: (...args: unknown[]) => show_toast(...args),
}));

vi.mock("@/lib/phishing_analyzer", () => ({
  analyze_email_content: () =>
    Promise.resolve({ level: phishing_level, score: 0, signals: [] }),
}));

vi.mock("@/lib/sender_trust_store", () => ({
  get_sender_trust_context: () => ({ own_addresses }),
  subscribe_sender_trust_context: () => () => undefined,
}));

const { VerificationCodeCard } = await import("./verification_code_card");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

type CardProps = Parameters<typeof VerificationCodeCard>[0];

function props(overrides: Partial<CardProps> = {}): CardProps {
  return {
    code: "482913",
    email_id: "mail_1",
    body_text: "Your sign-in code is 482913.",
    body_html: undefined,
    sender_email: "no-reply@service.example",
    sender_name: "Service",
    read_target: { id: "mail_1", is_read: false },
    ...overrides,
  };
}

async function render(card_props: CardProps): Promise<HTMLDivElement> {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(<VerificationCodeCard {...card_props} />);
  });

  return container;
}

async function rerender(card_props: CardProps) {
  await act(async () => {
    root!.render(<VerificationCodeCard {...card_props} />);
  });
}

beforeEach(() => {
  copy_text.mockReset();
  copy_text.mockResolvedValue(true);
  show_toast.mockReset();
  mark_copied_code_read.mockReset();
  phishing_level = "safe";
  own_addresses = [];
});

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  root = null;
  container = null;
  vi.useRealTimers();
});

describe("VerificationCodeCard", () => {
  it("shows the code and copies it", async () => {
    const view = await render(props());

    expect(
      view.querySelector('[data-testid="verification_code_value"]')
        ?.textContent,
    ).toBe("482913");

    const button = view.querySelector<HTMLButtonElement>(
      '[data-testid="verification_code_copy"]',
    )!;

    expect(button.getAttribute("aria-label")).toBe(
      "mail.copy_code_value:482913",
    );
    await act(async () => {
      button.click();
    });

    expect(copy_text).toHaveBeenCalledWith("482913");
    expect(show_toast).toHaveBeenCalledWith("mail.code_copied", "success");
  });

  it("centers the copy button beside the whole text block", async () => {
    const view = await render(props());
    const card = view.querySelector('[data-testid="verification_code_card"]')!;
    const text = card.querySelector('[data-testid="verification_code_text"]')!;
    const button = card.querySelector(
      '[data-testid="verification_code_copy"]',
    )!;

    expect(text.textContent).toContain("mail.code_card_title");
    expect(text.textContent).toContain("mail.code_card_caption");
    expect(
      text.querySelector('[data-testid="verification_code_value"]'),
    ).not.toBeNull();
    expect(text.parentElement).toBe(card);
    expect(button.parentElement).toBe(card);
    expect(card.classList.contains("items-center")).toBe(true);
  });

  it("keeps the button label and icon the same after copying", async () => {
    const view = await render(props());
    const button = view.querySelector<HTMLButtonElement>(
      '[data-testid="verification_code_copy"]',
    )!;
    const before = button.innerHTML;

    await act(async () => {
      button.click();
    });
    await act(async () => {
      button.click();
    });

    expect(button.innerHTML).toBe(before);
    expect(button.textContent).toContain("mail.copy_code");
    expect(show_toast).toHaveBeenCalledTimes(2);
  });

  it("reports a failed copy", async () => {
    copy_text.mockResolvedValue(false);
    const view = await render(props());

    await act(async () => {
      view
        .querySelector<HTMLButtonElement>(
          '[data-testid="verification_code_copy"]',
        )!
        .click();
    });

    expect(show_toast).toHaveBeenCalledWith("common.failed_to_copy", "error");
    expect(show_toast).not.toHaveBeenCalledWith("mail.code_copied", "success");
    expect(mark_copied_code_read).not.toHaveBeenCalled();
  });

  it("marks the message it belongs to read after a copy", async () => {
    const view = await render(props());

    expect(mark_copied_code_read).not.toHaveBeenCalled();
    await act(async () => {
      view
        .querySelector<HTMLButtonElement>(
          '[data-testid="verification_code_copy"]',
        )!
        .click();
    });

    expect(mark_copied_code_read).toHaveBeenCalledTimes(1);
    expect(mark_copied_code_read.mock.calls[0][0]).toEqual({
      id: "mail_1",
      is_read: false,
    });
  });

  it("renders nothing without a code", async () => {
    const view = await render(props({ code: null }));

    expect(view.innerHTML).toBe("");
  });

  it("hides the code for spam", async () => {
    const view = await render(props({ is_spam: true }));

    expect(view.innerHTML).toBe("");
  });

  it.each(["suspicious", "dangerous"] as const)(
    "hides the code when the message looks %s",
    async (level) => {
      phishing_level = level;
      const view = await render(props());

      expect(view.innerHTML).toBe("");
    },
  );

  it("hides the code on your own messages", async () => {
    own_addresses = ["me@astermail.org"];
    const view = await render(props({ sender_email: " Me@astermail.org " }));

    expect(view.innerHTML).toBe("");
  });

  it("rejects values that are not a plain code", async () => {
    for (const code of ["12", "<b>1234</b>", "123456789", "12 34"]) {
      const view = await render(props({ code }));

      expect(view.innerHTML).toBe("");
      act(() => root?.unmount());
      view.remove();
    }
    root = null;
    container = null;
  });

  it("shows the next message's code with the same button", async () => {
    const view = await render(props());

    await act(async () => {
      view
        .querySelector<HTMLButtonElement>(
          '[data-testid="verification_code_copy"]',
        )!
        .click();
    });
    await rerender(props({ email_id: "mail_2", code: "AB12CD" }));

    expect(
      view.querySelector('[data-testid="verification_code_value"]')
        ?.textContent,
    ).toBe("AB12CD");
    expect(view.textContent).toContain("mail.copy_code");
    expect(view.textContent).not.toContain("common.copied");
  });
});

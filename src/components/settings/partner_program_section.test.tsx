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
import { act, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";

const apply_mock = vi.hoisted(() => vi.fn());
const toast_mock = vi.hoisted(() => vi.fn());
const i18n = vi.hoisted(() => ({ t: (key: string) => key }));

vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => i18n }));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: toast_mock }));
vi.mock("@/services/api/billing", () => ({
  apply_for_affiliate: apply_mock,
  format_date: (value: string) => value,
}));
vi.mock("@/components/ui/modal", () => {
  const pass = ({ children }: { children?: ReactNode }) => (
    <div>{children}</div>
  );

  return {
    Modal: ({
      is_open,
      children,
    }: {
      is_open: boolean;
      children?: ReactNode;
    }) => (is_open ? <div role="dialog">{children}</div> : null),
    ModalBody: pass,
    ModalDescription: pass,
    ModalFooter: pass,
    ModalHeader: pass,
    ModalTitle: pass,
  };
});
vi.mock("@/components/ui/select", () => ({
  Select: ({
    value,
    onValueChange,
    children,
  }: {
    value: string;
    onValueChange: (value: string) => void;
    children?: ReactNode;
  }) => (
    <select
      value={value}
      onChange={(event) => onValueChange(event.target.value)}
    >
      <option value="" />
      {children}
    </select>
  ),
  SelectTrigger: () => null,
  SelectValue: () => null,
  SelectContent: ({ children }: { children?: ReactNode }) => <>{children}</>,
  SelectItem: ({ value }: { value: string }) => <option value={value} />,
}));

import { PartnerProgramSection } from "./partner_program_section";

let container: HTMLDivElement;
let root: Root;
const on_submitted = vi.fn();

function render(submitted_at: string | null = null) {
  act(() => {
    root.render(
      <PartnerProgramSection
        account_email="robin@astermail.org"
        on_submitted={on_submitted}
        submitted_at={submitted_at}
      />,
    );
  });
}

function button(text: string) {
  return [...container.querySelectorAll("button")].find((item) =>
    item.textContent?.includes(text),
  ) as HTMLButtonElement;
}

function field(name: string) {
  return container.querySelector(`[id$="_${name}"]`) as HTMLInputElement;
}

function type(element: HTMLElement, value: string) {
  const prototype = Object.getPrototypeOf(element);

  Object.getOwnPropertyDescriptor(prototype, "value")!.set!.call(
    element,
    value,
  );
  element.dispatchEvent(
    new Event(element.tagName === "SELECT" ? "change" : "input", {
      bubbles: true,
    }),
  );
}

async function submit() {
  await act(async () => {
    container
      .querySelector("form")!
      .dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
  });
}

function open_and_fill() {
  render();
  act(() => button("settings.partner_apply").click());
  act(() => {
    type(field("company"), "  Example Reviews ");
    type(field("website"), "example.com");
    type(field("contact_name"), "Robin Example");
    type(
      field("promotion_plan"),
      "A place in our yearly list of private email services.",
    );
    const selects = container.querySelectorAll("select");

    type(selects[0], "review_site");
    type(selects[1], "10k_100k");
    type(selects[2], "30");
  });
}

describe("partner program section", () => {
  beforeEach(() => {
    (
      globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    apply_mock.mockReset();
    toast_mock.mockReset();
    on_submitted.mockReset();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it("sends a trimmed application and reports it as submitted", async () => {
    apply_mock.mockResolvedValue({
      data: { submitted_at: "2026-12-18T10:00:00Z" },
    });
    open_and_fill();
    await submit();

    expect(apply_mock).toHaveBeenCalledExactlyOnceWith({
      company: "Example Reviews",
      website: "example.com",
      contact_name: "Robin Example",
      site_type: "review_site",
      audience: "10k_100k",
      commission: "30",
      promotion_plan: "A place in our yearly list of private email services.",
    });
    expect(on_submitted).toHaveBeenCalledWith("2026-12-18T10:00:00Z");
    expect(toast_mock).toHaveBeenCalledWith("settings.partner_sent", "success");
    expect(container.querySelector("form")).toBeNull();
  });

  it("shows an example in every field the person types in", () => {
    render();
    act(() => button("settings.partner_apply").click());

    expect(field("company").placeholder).toBe(
      "settings.partner_company_placeholder",
    );
    expect(field("website").placeholder).toBe("common.website_placeholder");
    expect(field("contact_name").placeholder).toBe(
      "settings.partner_contact_name_placeholder",
    );
    expect(field("promotion_plan").placeholder).toBe(
      "settings.partner_plan_placeholder",
    );
  });

  it("shows the account address and keeps it fixed", () => {
    render();
    act(() => button("settings.partner_apply").click());

    expect(field("account_email").value).toBe("robin@astermail.org");
    expect(field("account_email").readOnly).toBe(true);
  });

  it("sends nothing while fields are missing and focuses the first one", async () => {
    render();
    act(() => button("settings.partner_apply").click());
    await submit();

    expect(apply_mock).not.toHaveBeenCalled();
    expect(container.textContent).toContain("settings.partner_error_company");
    expect(container.textContent).toContain("settings.partner_error_plan");
    expect(document.activeElement).toBe(field("company"));
  });

  it("keeps the typed text and shows an error when sending fails", async () => {
    apply_mock.mockResolvedValue({ error: "x", code: "SERVER_ERROR" });
    open_and_fill();
    await submit();

    expect(container.textContent).toContain("settings.partner_error_send");
    expect(field("website").value).toBe("example.com");
    expect(on_submitted).not.toHaveBeenCalled();
    expect(toast_mock).not.toHaveBeenCalled();
  });

  it("shows the daily limit and the field the server refused", async () => {
    apply_mock.mockResolvedValueOnce({
      error: "x",
      code: "RATE_LIMIT_EXCEEDED",
    });
    open_and_fill();
    await submit();
    expect(container.textContent).toContain(
      "settings.partner_error_rate_limited",
    );

    apply_mock.mockResolvedValueOnce({
      error: "x",
      server_code: "AFFILIATE_WEBSITE_INVALID",
    });
    await submit();
    expect(container.textContent).toContain("settings.partner_error_website");
    expect(document.activeElement).toBe(field("website"));
  });

  it("moves to the review state when an application is already pending", async () => {
    apply_mock.mockResolvedValue({
      error: "x",
      server_code: "AFFILIATE_APPLICATION_PENDING",
    });
    open_and_fill();
    await submit();

    expect(on_submitted).toHaveBeenCalledOnce();
  });

  it("offers contact but no second application while under review", () => {
    render("2026-12-18T10:00:00Z");
    const opened = vi.fn();

    window.addEventListener("aster:open-compose-prefilled", opened, {
      once: true,
    });

    expect(container.textContent).toContain("settings.partner_pending_title");
    expect(button("settings.partner_apply")).toBeUndefined();
    act(() => button("settings.partner_contact").click());
    expect((opened.mock.calls[0][0] as CustomEvent).detail.to).toEqual([
      "hello@astermail.org",
    ]);
  });
});

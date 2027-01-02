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
import type { UseRegistrationReturn } from "@/components/register/hooks/use_registration";

import { act, useState } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { RegisterStepAccount } from "@/components/register/register_step_account";

const address = vi.hoisted(() => ({ status: "available" }));

vi.mock("@/components/register/hooks/use_address_status", () => ({
  use_address_status: () => ({ status: address.status, suggestions: [] }),
}));
vi.mock("@/components/auth/turnstile_widget", () => ({
  TurnstileWidget: () => null,
  TURNSTILE_SITE_KEY: "",
}));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

const handle_address_submit = vi.fn();
let container: HTMLDivElement;
let root: ReturnType<typeof createRoot>;

const render = (overrides: Record<string, unknown> = {}) =>
  act(async () => {
    root.render(
      <RegisterStepAccount
        reg={
          {
            step: "email",
            username: "lucas",
            email_domain: "aster.me",
            password: "Correct-horse-7",
            confirm_password: "Correct-horse-7",
            error: "",
            is_abuse_blocked: false,
            is_checking_username: false,
            handle_address_submit,
            set_error: () => {},
            set_display_name: () => {},
            t: (key: string) => key,
            ...overrides,
          } as unknown as UseRegistrationReturn
        }
      />,
    );
  });

const submit = () =>
  act(async () => {
    container
      .querySelector("form")!
      .dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
  });

beforeEach(() => {
  address.status = "available";
  handle_address_submit.mockClear();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
});

it("asks for the address and password on one page", async () => {
  await render();
  expect(container.querySelector("h1")!.textContent).toBe(
    "auth.create_your_account",
  );
  expect(container.querySelector("#register_username")).not.toBeNull();
  expect(container.querySelectorAll('input[type="password"]')).toHaveLength(2);
  await submit();
  expect(handle_address_submit).toHaveBeenCalledTimes(1);
});

it("stops a taken address before it submits", async () => {
  address.status = "taken";
  await render();
  await submit();
  expect(handle_address_submit).not.toHaveBeenCalled();
});

it("submits once while the address is being checked", async () => {
  await render({ is_checking_username: true });
  await submit();
  expect(handle_address_submit).not.toHaveBeenCalled();
});

it("shows a sign-up error next to the button", async () => {
  await render({ error: "failed" });
  expect(container.querySelector('[role="alert"]')!.textContent).toBe("failed");
});

it("shows a sign-up error next to the button before the address is checked", async () => {
  address.status = "idle";
  await render({ error: "failed" });
  expect(container.querySelector('[role="alert"]')!.textContent).toBe("failed");
  expect(
    container.querySelector("#register_username_status")!.textContent,
  ).toBe("");
});

it("passes on the suggested name when it was not edited", async () => {
  await render({ username: "lucas.moore" });
  await submit();
  expect(handle_address_submit).toHaveBeenCalledWith("Lucas Moore");
});

it("reads a full address typed one character at a time", async () => {
  vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "true");
  let typed = { username: "", email_domain: "astermail.org" };

  const Harness = () => {
    const [username, set_username] = useState("");
    const [email_domain, set_email_domain] = useState("astermail.org");

    typed = { username, email_domain };

    return (
      <RegisterStepAccount
        reg={
          {
            step: "email",
            username,
            set_username,
            email_domain,
            set_email_domain,
            password: "",
            confirm_password: "",
            error: "",
            set_error: () => {},
            t: (key: string) => key,
          } as unknown as UseRegistrationReturn
        }
      />
    );
  };

  await act(async () => root.render(<Harness />));
  const input =
    container.querySelector<HTMLInputElement>("#register_username")!;

  for (const character of "jane@aster.me") {
    await act(async () => {
      Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        "value",
      )!.set!.call(input, `${input.value}${character}`);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
  }
  expect(typed).toEqual({ username: "jane", email_domain: "aster.me" });
  expect(input.value).toBe("jane");
  vi.unstubAllEnvs();
});

it.each([
  ["", "", "auth.recommend_strong_password", "register_password"],
  ["short", "short", "auth.password_hint_length", "register_password"],
  [
    "Correct-horse-7",
    "Correct-horse-8",
    "settings.passwords_do_not_match",
    "register_confirm_password",
  ],
])(
  "explains a refused password once (%s, %s)",
  async (password, confirm_password, message, focused) => {
    await render({ password, confirm_password });
    await submit();
    const hint = container.querySelector("#register_password_hint")!;

    expect(handle_address_submit).not.toHaveBeenCalled();
    expect(hint.textContent).toBe(message);
    expect(hint.className).toContain("text-red-600");
    expect(container.querySelector('[role="alert"]')).toBeNull();
    expect(document.activeElement?.id).toBe(focused);
  },
);

it.each(["auth.username_not_available", "auth.username_check_rate_limited"])(
  "replaces the available message when sign-up refuses the address (%s)",
  async (error) => {
    await render({ error });
    expect(
      container.querySelector("#register_username_status")!.textContent,
    ).toBe(error);
    expect(container.querySelector('[role="alert"]')).toBeNull();
  },
);

it("asks for a display name", async () => {
  await render({ username: "lucas.moore" });
  expect(
    container.querySelector<HTMLInputElement>("#register_display_name")!.value,
  ).toBe("Lucas Moore");
});

it("marks every required box red until it is filled", async () => {
  const invalid = () =>
    Array.from(container.querySelectorAll("input[aria-invalid]")).map(
      (input) => input.id,
    );
  const type = (id: string, value: string) =>
    act(async () => {
      const input = container.querySelector<HTMLInputElement>(`#${id}`)!;

      Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        "value",
      )!.set!.call(input, value);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
  const empty = {
    username: "",
    password: "",
    confirm_password: "",
    set_password: () => {},
    set_username: () => {},
  };

  address.status = "idle";
  await render(empty);
  expect(invalid()).toEqual([]);
  await submit();
  expect(invalid()).toEqual([
    "register_username",
    "register_password",
    "register_confirm_password",
  ]);
  expect(
    container.querySelector("#register_username")!.className,
  ).toContain("aster_input_error");
  expect(document.activeElement?.id).toBe("register_username");
  expect(handle_address_submit).not.toHaveBeenCalled();
  await type("register_password", "C");
  expect(invalid()).toEqual(["register_username", "register_confirm_password"]);
  await type("register_username", "l");
  expect(invalid()).toEqual(["register_confirm_password"]);
});

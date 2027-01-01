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

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const chips = vi.hoisted(() => ({
  address_status: "available",
  alias_status: "available",
  state: {
    addresses: ["lucas.shop@aster.me"],
    is_loading: false,
    saved: [] as string[],
    shown: [] as string[],
    limit: 5,
    error: "",
    clear_error: vi.fn(),
    toggle: vi.fn(),
    add_own: vi.fn(),
    save: vi.fn(),
    turnstile_ref: { current: null },
    set_token: vi.fn(),
  },
}));

vi.mock("@/components/auth/turnstile_widget", () => ({
  TurnstileWidget: () => null,
  TURNSTILE_SITE_KEY: "",
}));
vi.mock("@/components/register/hooks/use_alias_chips", () => ({
  read_alias_draft: () => undefined,
  use_alias_chips: () => chips.state,
}));

vi.mock("@/components/register/hooks/use_alias_status", () => ({
  use_alias_status: () => chips.alias_status,
}));
vi.mock("@/components/register/hooks/use_address_status", () => ({
  use_address_status: () => ({
    status: chips.address_status,
    suggestions: [],
  }),
}));
const totp = vi.hoisted(() => ({
  initiate_totp_setup: vi.fn(),
  verify_totp_setup: vi.fn(),
}));

vi.mock("@/services/api/totp", async (original) => ({
  ...(await original<object>()),
  ...totp,
}));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

import { RegisterStepAccount } from "./register_step_account";
import { RegisterStepPassword } from "./register_step_password";
import { RegisterStepSetupMail } from "./register_step_setup_mail";
import { RegisterStepSource } from "./register_step_source";

let container: HTMLDivElement;
let root: Root;

const build_reg = (overrides: Record<string, unknown> = {}) =>
  ({
    t: (key: string) => key,
    email_domain: "aster.me",
    added_addresses: [],
    import_progress: null,
    handle_setup_save: vi.fn(),
    handle_setup_skip: vi.fn(),
    handle_source_pick: vi.fn(),
    handle_source_new: vi.fn(),
    ...overrides,
  }) as unknown as UseRegistrationReturn;

const button = (label: string) => {
  const match = Array.from(container.querySelectorAll("button")).find((el) =>
    el.textContent?.includes(label),
  );

  if (!match) throw new Error(`missing button ${label}`);

  return match;
};

const type_into = (
  field: HTMLInputElement | HTMLTextAreaElement,
  value: string,
) => {
  const prototype = Object.getPrototypeOf(field);

  act(() => {
    Object.getOwnPropertyDescriptor(prototype, "value")?.set?.call(
      field,
      value,
    );
    field.dispatchEvent(new Event("input", { bubbles: true }));
  });
};

const click = (element: Element) =>
  act(() => {
    element.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });

beforeEach(() => {
  (
    globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  chips.alias_status = "available";
  chips.state.toggle.mockClear();
  chips.state.add_own.mockReset();
  chips.state.save.mockReset();
  chips.state.save.mockResolvedValue(undefined);
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  vi.unstubAllGlobals();
  act(() => root.unmount());
  container.remove();
});

describe("mail setup step", () => {
  const save = async (reg: UseRegistrationReturn) => {
    await act(async () => button("auth.setup_mail_continue").click());

    return vi.mocked(reg.handle_setup_save).mock.calls[0][0];
  };

  it("toggles a setting when the row is tapped outside the switch", async () => {
    const reg = build_reg();

    act(() => root.render(<RegisterStepSetupMail reg={reg} />));
    const label = Array.from(
      container.querySelectorAll(".aster_island_row_label"),
    ).find((el) => el.textContent === "auth.setup_mail_images");

    click(label!);

    expect((await save(reg)).block_images).toBe(false);
  });

  it("starts with an empty signature and saves what is typed", async () => {
    const reg = build_reg();

    act(() => root.render(<RegisterStepSetupMail reg={reg} />));
    expect(container.querySelector("textarea")).toBeNull();
    click(button("common.edit"));
    type_into(container.querySelector("textarea")!, "Lucas");
    click(button("common.done"));

    expect((await save(reg)).signature).toBe("Lucas");
  });

  it("leaves out notifications when the browser has none", () => {
    act(() => root.render(<RegisterStepSetupMail reg={build_reg()} />));

    expect("Notification" in window).toBe(false);
    expect(container.textContent).toContain("auth.setup_mail_images");
    expect(container.textContent).not.toContain("auth.setup_mail_notify");
  });

  it("turns on notifications only when the browser allows them", async () => {
    vi.stubGlobal("Notification", { permission: "default" });
    const handle_setup_notifications_on = vi
      .fn()
      .mockResolvedValueOnce(false)
      .mockResolvedValueOnce(true);
    const reg = build_reg({ handle_setup_notifications_on });

    act(() => root.render(<RegisterStepSetupMail reg={reg} />));
    const bell = Array.from(
      container.querySelectorAll(".aster_island_row_label"),
    ).find((el) => el.textContent === "auth.setup_mail_notify")!;
    const is_on = () =>
      bell
        .closest(".aster_island_row")!
        .querySelector<HTMLInputElement>('input[type="checkbox"]')!.checked;

    await act(async () => click(bell));
    expect(is_on()).toBe(false);
    await act(async () => click(bell));
    expect(is_on()).toBe(true);
  });

  it("previews a signature without its blank lines", () => {
    act(() => root.render(<RegisterStepSetupMail reg={build_reg()} />));
    click(button("common.edit"));
    type_into(container.querySelector("textarea")!, "Lucas\n\n\n\nAster");
    click(button("common.done"));

    expect(container.querySelector(".line-clamp-2")!.textContent).toBe(
      "Lucas\nAster",
    );
  });

  it("creates the chosen aliases when setup continues", async () => {
    const reg = build_reg();

    act(() => root.render(<RegisterStepSetupMail reg={reg} />));
    await save(reg);

    expect(chips.state.save).toHaveBeenCalledTimes(1);
  });

  it("creates the alias typed in the box when setup continues", async () => {
    const reg = build_reg();

    chips.state.add_own.mockResolvedValueOnce(true);
    act(() => root.render(<RegisterStepSetupMail reg={reg} />));
    click(button("auth.setup_alias_own"));
    type_into(container.querySelector("form input")!, "lucas.travel");
    await save(reg);

    expect(chips.state.add_own).toHaveBeenCalledWith(
      "lucas.travel",
      "aster.me",
    );
    expect(chips.state.save).toHaveBeenCalledWith(["lucas.travel@aster.me"]);
  });

  it("stays on the page while the typed alias is taken", async () => {
    const reg = build_reg();

    chips.alias_status = "taken";
    act(() => root.render(<RegisterStepSetupMail reg={reg} />));
    click(button("auth.setup_alias_own"));
    type_into(container.querySelector("form input")!, "lucas.shop");
    await act(async () => button("auth.setup_mail_continue").click());

    expect(chips.state.save).not.toHaveBeenCalled();
    expect(reg.handle_setup_save).not.toHaveBeenCalled();
    expect(container.querySelector<HTMLInputElement>("form input")!.value).toBe(
      "lucas.shop",
    );
    expect(button("auth.setup_mail_continue").disabled).toBe(false);
  });

  it("continues with an empty alias box", async () => {
    const reg = build_reg();

    act(() => root.render(<RegisterStepSetupMail reg={reg} />));
    click(button("auth.setup_alias_own"));
    await save(reg);

    expect(chips.state.save).toHaveBeenCalledWith([]);
  });

  it("can't leave or cancel two-factor setup while the code is verified", async () => {
    let answer!: (value: unknown) => void;

    totp.initiate_totp_setup.mockResolvedValue({
      data: {
        secret: "ABCDEFGH",
        otpauth_uri: "otpauth://totp/Aster?secret=ABCDEFGH",
        setup_token: "token",
      },
    });
    totp.verify_totp_setup.mockImplementation(
      () => new Promise((resolve) => (answer = resolve)),
    );
    act(() => root.render(<RegisterStepSetupMail reg={build_reg()} />));
    await act(async () => button("auth.setup_mail_two_factor_now").click());
    expect(button("common.cancel").disabled).toBe(false);
    await act(async () =>
      type_into(
        container.querySelector<HTMLInputElement>(
          '[aria-label="settings.authenticator_code"]',
        )!,
        "123456",
      ),
    );

    expect(totp.verify_totp_setup).toHaveBeenCalledTimes(1);
    const exits = ["common.cancel", "auth.setup_mail_continue", "common.skip"];

    expect(exits.map((label) => button(label).disabled)).toEqual([
      true,
      true,
      true,
    ]);
    await act(async () => answer({ error: "wrong_code" }));
    expect(exits.map((label) => button(label).disabled)).toEqual([
      false,
      false,
      false,
    ]);
  });

  it("does not add an alias that is taken", async () => {
    chips.alias_status = "taken";
    await submit_alias("lucas.shop");

    expect(chips.state.add_own).not.toHaveBeenCalled();
    expect(button("common.add").disabled).toBe(true);
    expect(
      container.querySelector("#register_custom_alias_status")!.textContent,
    ).toBe("auth.setup_alias_taken");
  });

  const open_alias_form = () => {
    act(() => root.render(<RegisterStepSetupMail reg={build_reg()} />));
    click(button("auth.setup_alias_own"));
  };

  const submit_open_alias = async (name: string) => {
    type_into(container.querySelector("form input")!, name);
    await act(async () => container.querySelector("form")!.requestSubmit());
  };

  const submit_alias = async (name: string) => {
    open_alias_form();
    await submit_open_alias(name);
  };

  it("keeps a typed alias when it can't be added", async () => {
    chips.state.add_own.mockResolvedValueOnce(false);
    await submit_alias("lucas.travel");

    expect(chips.state.add_own).toHaveBeenCalledWith(
      "lucas.travel",
      "aster.me",
    );
    expect(container.querySelector<HTMLInputElement>("form input")!.value).toBe(
      "lucas.travel",
    );
  });

  it("closes the alias form once the alias is added", async () => {
    chips.state.add_own.mockResolvedValueOnce(true);
    await submit_alias("lucas.travel");

    expect(container.querySelector("form")).toBeNull();
  });

  it("adds the alias on the domain picked in the menu", async () => {
    chips.state.add_own.mockResolvedValueOnce(true);
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "true");
    open_alias_form();
    const trigger = container.querySelector<HTMLButtonElement>(
      '[aria-label^="auth.switch_domain"]',
    )!;

    await act(async () => {
      trigger.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
      );
    });
    const item = Array.from(
      document.body.querySelectorAll<HTMLElement>('[role="menuitem"]'),
    ).find((el) => el.textContent === "@astermail.org")!;

    await act(async () => item.click());
    expect(trigger.textContent).toContain("@astermail.org");
    await submit_open_alias("lucas.travel");
    expect(chips.state.add_own).toHaveBeenCalledWith(
      "lucas.travel",
      "astermail.org",
    );
    vi.unstubAllEnvs();
  });

  it("explains a short alias and can be canceled", async () => {
    await submit_alias("ab");

    expect(chips.state.add_own).not.toHaveBeenCalled();
    expect(
      container.querySelector("#register_custom_alias_status")!.textContent,
    ).toBe("auth.username_min_length");
    click(button("common.cancel"));
    expect(container.querySelector("form")).toBeNull();
  });
});

describe("mail source step", () => {
  it("continues from a typed address with a button", () => {
    const reg = build_reg();

    act(() => root.render(<RegisterStepSource reg={reg} />));
    click(button("auth.setup_source_other"));
    expect(button("common.continue").disabled).toBe(true);
    type_into(container.querySelector("form input")!, "me@hotmail.co.uk");
    expect(button("common.continue").disabled).toBe(false);
    act(() => container.querySelector("form")!.requestSubmit());

    expect(reg.handle_source_pick).toHaveBeenCalledWith("outlook");
  });
});

describe("signup fields", () => {
  const expect_described_fields = () => {
    const fields = Array.from(
      container.querySelectorAll<HTMLInputElement>("input:not([hidden])"),
    );

    expect(fields.length).toBeGreaterThan(1);
    for (const field of fields) {
      expect(field.placeholder, field.id).not.toBe("");
      expect(
        container.querySelector(`label[for="${field.id}"]`),
        field.id,
      ).not.toBeNull();
    }
  };

  it("gives every account field a label and a placeholder", () => {
    const reg = build_reg({ username: "", password: "", confirm_password: "" });

    act(() => root.render(<RegisterStepAccount reg={reg} />));
    expect_described_fields();
  });

  it("keeps the form still while the address status changes", () => {
    const reg = build_reg({ username: "", password: "", confirm_password: "" });
    const status_line = () =>
      container.querySelector("#register_username_status")!;

    chips.address_status = "idle";
    act(() => root.render(<RegisterStepAccount reg={reg} />));
    expect(status_line().childElementCount).toBe(0);
    expect(status_line().className).toMatch(/min-h-5/);

    chips.address_status = "checking";
    act(() => root.render(<RegisterStepAccount reg={{ ...reg }} />));
    expect(status_line().textContent).toBe("settings.address_change_checking");
    chips.address_status = "available";
  });

  it("gives every password field a label and a placeholder", () => {
    const reg = build_reg({ username: "", password: "", confirm_password: "" });

    act(() => root.render(<RegisterStepPassword reg={reg} />));
    expect_described_fields();
    expect(container.querySelector('button[tabindex="-1"]')).toBeNull();
  });

  it("submits the account form once", () => {
    const handle_address_submit = vi.fn();
    const reg = build_reg({
      username: "lucas",
      password: "Correct-horse-7",
      confirm_password: "Correct-horse-7",
      set_display_name: vi.fn(),
      handle_address_submit,
    });

    act(() => root.render(<RegisterStepAccount reg={reg} />));
    act(() => container.querySelector("form")!.requestSubmit());

    expect(handle_address_submit).toHaveBeenCalledTimes(1);
  });
});

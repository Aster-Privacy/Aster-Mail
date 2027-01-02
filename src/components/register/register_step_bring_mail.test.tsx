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
import type { MailProvider } from "@/lib/onboarding/provider_recognition";

import { act, useState } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  state: {} as Record<string, unknown>,
  connect: vi.fn(),
  connect_options: {} as {
    stay_on_page?: boolean;
    on_oauth_success?: (provider: string) => void;
    on_error?: (message: string) => void;
    on_limit?: () => void;
  },
  modal: {} as {
    is_open?: boolean;
    provider?: string | null;
    on_close?: () => void;
    on_imported?: () => void;
  },
  picker: {} as {
    account_token?: string | null;
    on_confirm?: (result: unknown) => void;
  },
  syncing: new Set<string>(),
  progress: new Map<string, Record<string, unknown>>(),
  notify: () => {},
}));

vi.mock("@/components/settings/hooks/use_external_accounts", () => ({
  use_external_accounts: () => mocks.state,
}));
vi.mock("@/components/settings/connect_provider_modal", () => ({
  use_connect_provider: (options: typeof mocks.connect_options) => {
    mocks.connect_options = options;

    return { is_loading: false, desktop: false, handle_connect: mocks.connect };
  },
}));
vi.mock("@/components/settings/import_modal", () => ({
  ImportModal: (props: typeof mocks.modal) => {
    mocks.modal = props;

    return null;
  },
}));
vi.mock("@/components/settings/oauth_folder_picker_modal", () => ({
  OAuthFolderPickerModal: (props: typeof mocks.picker) => {
    mocks.picker = props;

    return null;
  },
}));
vi.mock("@/services/sync_manager", () => ({
  is_syncing: (id: string) => mocks.syncing.has(id),
  get_sync_progress_state: (id: string) => mocks.progress.get(id),
  subscribe_sync_manager: (listener: () => void) => {
    mocks.notify = listener;

    return () => undefined;
  },
}));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

import {
  use_import_progress,
  type ImportAccount,
} from "./hooks/use_import_progress";
import { RegisterStepBringMail } from "./register_step_bring_mail";

let container: HTMLDivElement;
let root: Root;
let restored_account: ImportAccount | null = null;
let reg_calls: Record<string, ReturnType<typeof vi.fn>>;

function Harness({ source }: { source: MailProvider }) {
  const [account, set_import_account] = useState<ImportAccount | null>(
    restored_account,
  );
  const [mail_mode, set_mail_mode] = useState<"all" | "new" | null>(null);
  const reg = {
    ...reg_calls,
    t: (key: string) => key,
    mail_source: source,
    import_progress: use_import_progress(account),
    import_account: account,
    set_import_account,
    mail_mode,
    set_mail_mode,
  } as unknown as UseRegistrationReturn;

  return <RegisterStepBringMail reg={reg} />;
}

const open = (source: MailProvider) =>
  act(async () => root.render(<Harness source={source} />));

const show = async (source: MailProvider) => {
  await open(source);
  const all_mail = Array.from(container.querySelectorAll("button")).find((el) =>
    el.textContent?.includes("auth.setup_mode_all"),
  );

  if (all_mail) await act(async () => all_mail.click());
};

const render = async (source: MailProvider) => {
  await show(source);
  const known = Array.from(container.querySelectorAll("button")).find(
    (el) => el.textContent === "auth.setup_guide_skip",
  );

  if (known) await act(async () => known.click());
};

const button = (label: string) => {
  const match = Array.from(container.querySelectorAll("button")).find((el) =>
    el.textContent?.includes(label),
  );

  if (!match) throw new Error(`missing button ${label}`);

  return match;
};

const submit = () =>
  act(async () => container.querySelector("form")!.requestSubmit());

const account = (overrides: Record<string, unknown> = {}) => ({
  id: "a1",
  account_token: "t1",
  email: "me@example.com",
  protocol: "imap",
  last_sync_at: null,
  last_sync_status: null,
  ...overrides,
});

const type_details = () => {
  mocks.state.form_email = "me@example.com";
  mocks.state.form_password = "abcd efgh ijkl mnop";
};

beforeEach(() => {
  restored_account = null;
  mocks.syncing.clear();
  mocks.progress.clear();
  mocks.connect.mockReset();
  mocks.state = {
    accounts: [],
    show_add_form: false,
    form_email: "",
    form_password: "",
    active_preset: null,
    test_result: null,
    is_testing: false,
    is_submitting: false,
    is_applying_selection: false,
    picker_account: null,
    open_add_form: vi.fn(),
    set_form_import_existing: vi.fn(),
    handle_email_change: vi.fn(),
    handle_password_change: vi.fn(),
    handle_test_connection: vi.fn(),
    handle_submit: vi.fn(),
    handle_sync: vi.fn(),
    open_microsoft_connect: vi.fn(),
    close_microsoft_connect: vi.fn(),
    handle_microsoft_connected: vi.fn(),
    handle_picker_confirm: vi.fn(),
    close_picker: vi.fn(),
  };
  reg_calls = {
    set_step: vi.fn(),
    handle_bring_done: vi.fn(),
    handle_bring_upgrade: vi.fn(),
  };
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("transfer old mail during setup", () => {
  it("asks which mail to bring in before anything else", async () => {
    await open("gmail");
    expect(container.textContent).toContain("auth.setup_mode_title");
    expect(container.querySelector("input")).toBeNull();
    await act(async () => button("auth.setup_mode_new_tip").click());
    expect(container.textContent).toContain("auth.setup_guide_two_title");
    expect(mocks.state.set_form_import_existing).toHaveBeenLastCalledWith(
      false,
    );
  });

  it("shows an import that finished while the page was closed", async () => {
    restored_account = { id: "a1", provider_name: "Gmail" };
    mocks.state.accounts = [account({ last_sync_at: "2026-12-31T00:00:00Z" })];
    await open("gmail");
    expect(container.textContent).toContain("auth.setup_import_done");
    expect(button("common.continue").className).toContain("mt-6");
  });

  it.each([
    ["gmail", "google"],
    ["yahoo", "yahoo"],
    ["icloud", "icloud"],
  ] as const)("connects %s on the page", async (source, provider) => {
    type_details();
    await render(source);
    expect(mocks.state.open_add_form).toHaveBeenCalledWith({
      import_existing: true,
      provider,
    });
    expect(container.querySelector("a")!.href).toMatch(/^https:/);
    await submit();
    expect(mocks.state.handle_test_connection).toHaveBeenCalledTimes(1);

    mocks.state.test_result = { success: true, message: "" };
    await render(source);
    expect(mocks.state.handle_submit).toHaveBeenCalledTimes(1);

    mocks.state.accounts = [account()];
    await render(source);
    expect(container.textContent).toContain("auth.setup_import_starting");
    expect(container.textContent).toContain("auth.setup_bring_started");
  });

  it("asks for the address and password before it connects", async () => {
    await render("gmail");
    await submit();
    const email_input = container.querySelector("#register_import_email")!;

    expect(email_input.getAttribute("aria-invalid")).toBe("true");
    expect(
      document.getElementById(email_input.getAttribute("aria-describedby")!)
        ?.textContent,
    ).toBe("settings.valid_email_required");
    expect(container.querySelector('[role="alert"]')!.textContent).toBe(
      "settings.valid_email_required",
    );
    mocks.state.form_email = "me@example.com";
    await submit();
    await render("gmail");
    await submit();
    expect(container.querySelector('[role="alert"]')!.textContent).toBe(
      "settings.password_required",
    );
    expect(mocks.state.handle_test_connection).not.toHaveBeenCalled();
  });

  it.each([
    ["IMAP authentication failed: NO", "auth.setup_bring_password_refused"],
    ["timed out", "auth.setup_bring_failed"],
  ])("explains %s on the page", async (message, shown) => {
    type_details();
    await render("yahoo");
    await submit();
    mocks.state.test_result = { success: false, message };
    await render("yahoo");
    expect(container.querySelector('[role="alert"]')!.textContent).toBe(shown);
    expect(mocks.state.handle_submit).not.toHaveBeenCalled();
  });

  it("signs in to Outlook without leaving setup", async () => {
    await render("outlook");
    expect(container.querySelector("input")).toBeNull();
    await submit();
    expect(mocks.connect).toHaveBeenCalledTimes(1);
    expect(mocks.connect_options.stay_on_page).toBe(true);

    await act(async () => mocks.connect_options.on_oauth_success!("microsoft"));
    expect(mocks.state.handle_microsoft_connected).toHaveBeenCalledTimes(1);

    mocks.state.picker_account = account({ protocol: "oauth_imap" });
    await render("outlook");
    expect(mocks.picker.account_token).toBe("t1");
    await act(async () => mocks.picker.on_confirm!({}));
    mocks.state.picker_account = null;
    await render("outlook");
    expect(container.textContent).toContain("auth.setup_import_starting");
  });

  it("picks up an Outlook account that still needs its folders", async () => {
    const unfinished = account({ protocol: "oauth_imap" });

    mocks.state.accounts = [unfinished];
    await render("outlook");
    await submit();
    expect(mocks.state.handle_sync).toHaveBeenCalledWith(unfinished);
    expect(mocks.connect).not.toHaveBeenCalled();
  });

  it.each(["proton", "other"] as const)(
    "imports a file for %s",
    async (source) => {
      await render(source);
      await submit();
      expect(mocks.modal.is_open).toBe(true);
      expect(mocks.modal.provider).toBe("mbox");
      await act(async () => mocks.modal.on_close!());
      expect(reg_calls.handle_bring_done).not.toHaveBeenCalled();
      await act(async () => mocks.modal.on_imported!());
      await act(async () => mocks.modal.on_close!());
      expect(reg_calls.handle_bring_done).toHaveBeenCalledTimes(1);
    },
  );

  it("shows progress and keeps the finished state", async () => {
    mocks.syncing.add("a1");
    mocks.state.accounts = [account({ last_sync_status: "syncing" })];
    await render("gmail");
    mocks.progress.set("a1", { status: "syncing", processed: 5, total: 20 });
    await act(async () => mocks.notify());
    expect(
      container
        .querySelector('[role="progressbar"]')!
        .getAttribute("aria-valuenow"),
    ).toBe("25");

    mocks.progress.set("a1", { status: "complete", processed: 20, total: 20 });
    mocks.syncing.clear();
    await act(async () => mocks.notify());
    mocks.progress.clear();
    await act(async () => mocks.notify());
    mocks.state.accounts = [account({ last_sync_status: "syncing" })];
    await render("gmail");
    expect(container.textContent).toContain("auth.setup_import_done");
  });

  it("offers another try when the import stops", async () => {
    mocks.syncing.add("a1");
    mocks.state.accounts = [account({ last_sync_status: "syncing" })];
    await render("gmail");
    mocks.progress.set("a1", { status: "error", processed: 1, total: 20 });
    await act(async () => mocks.notify());
    expect(container.querySelector('[role="alert"]')!.textContent).toBe(
      "auth.setup_import_failed",
    );
    expect(container.querySelector("#register_import_email")).not.toBeNull();
  });

  it.each([
    ["limit", "auth.setup_bring_limit"],
    ["other", "auth.setup_bring_sign_in_failed"],
  ])("explains a failed connection (%s)", async (failure, message) => {
    await render("gmail");
    mocks.state.add_failure = failure;
    await render("gmail");
    expect(container.querySelector('[role="alert"]')!.textContent).toBe(
      message,
    );
  });

  it("explains a full plan after the sign-in window closes", async () => {
    await render("outlook");
    await act(async () => mocks.connect_options.on_limit!());
    expect(container.querySelector('[role="alert"]')!.textContent).toBe(
      "auth.setup_bring_limit",
    );
  });

  it.each([
    ["auth.setup_bring_popup", "auth.setup_bring_popup"],
    ["anything else", "auth.setup_bring_sign_in_failed"],
  ])("shows a sign-in problem on the page (%s)", async (given, shown) => {
    await render("outlook");
    await act(async () => mocks.connect_options.on_error!(given));
    expect(container.querySelector('[role="alert"]')!.textContent).toBe(shown);
  });

  it.each([
    ["gmail", 2, "https://myaccount.google.com/"],
    ["yahoo", 1, "https://login.yahoo.com/"],
    ["icloud", 1, "https://account.apple.com/"],
  ] as const)(
    "walks through %s before the form",
    async (source, count, url) => {
      await show(source);
      for (let index = 0; index < count; index += 1) {
        expect(container.querySelector("input")).toBeNull();
        expect(container.querySelector("a")!.href.startsWith(url)).toBe(true);
        expect(
          container.querySelectorAll('[role="listitem"]').length,
        ).toBeGreaterThan(2);
        await act(async () => button("auth.setup_guide_next").click());
      }
      expect(
        container.querySelector("#register_import_password"),
      ).not.toBeNull();
      await act(async () => button("auth.setup_guide_show").click());
      expect(container.querySelector("#register_import_password")).toBeNull();
    },
  );

  it.each(["proton", "other"] as const)(
    "explains how to download mail from %s",
    async (source) => {
      await show(source);
      expect(container.textContent).toContain("auth.setup_guide_export_title");
      await act(async () => button("auth.setup_guide_next").click());
      expect(container.textContent).toContain("auth.setup_bring_file");
      await act(async () => button("auth.setup_guide_show").click());
      expect(container.textContent).toContain("auth.setup_guide_export_title");
    },
  );

  it("goes back one page at a time, then to the provider list", async () => {
    await show("gmail");
    await act(async () => button("auth.setup_guide_next").click());
    expect(container.textContent).toContain("auth.setup_guide_code_title");
    await act(async () => button("common.back").click());
    expect(container.textContent).toContain("auth.setup_guide_two_title");
    await act(async () => button("common.back").click());
    expect(container.textContent).toContain("auth.setup_mode_title");
    await act(async () => button("auth.setup_bring_change").click());
    expect(reg_calls.set_step).toHaveBeenCalledWith("source");
  });

  it("keeps the form open when an error clears", async () => {
    await render("gmail");
    mocks.state.add_failure = "other";
    await open("gmail");
    expect(container.querySelector('[role="alert"]')).not.toBeNull();
    const input = container.querySelector<HTMLInputElement>(
      "#register_import_email",
    )!;

    await act(async () => {
      Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        "value",
      )!.set!.call(input, "m");
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    expect(container.querySelector('[role="alert"]')).toBeNull();
    expect(container.querySelector("#register_import_email")).not.toBeNull();
  });

  it("goes back to the provider list and skips", async () => {
    await render("gmail");
    await act(async () => button("auth.setup_bring_change").click());
    expect(reg_calls.set_step).toHaveBeenCalledWith("source");
    await act(async () => button("auth.skip_for_now").click());
    expect(reg_calls.handle_bring_done).toHaveBeenCalledTimes(1);
  });
});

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
import type { DecryptedFolder } from "@/hooks/use_folders";
import type {
  RuleScriptOutcome,
  RuleScriptState,
} from "@/hooks/use_rule_script";
import type { Rule } from "@/services/api/mail_rules";

import { act, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const download = vi.hoisted(() => vi.fn());
const toast = vi.hoisted(() => vi.fn());

vi.mock("@/lib/i18n/context", () => {
  const t = (key: string, params?: Record<string, unknown>) =>
    params ? `${key} ${JSON.stringify(params)}` : key;

  return { use_i18n: () => ({ t }) };
});
vi.mock("@/components/settings/aliases/alias_export_utils", () => ({
  download_text_file: download,
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: toast }));
vi.mock("@/components/ui/modal", () => {
  const part = ({ children }: { children: ReactNode }) => <div>{children}</div>;

  return {
    Modal: ({
      is_open,
      children,
    }: {
      is_open: boolean;
      children: ReactNode;
    }) => (is_open ? <div>{children}</div> : null),
    ModalBody: part,
    ModalHeader: part,
    ModalTitle: part,
    ModalDescription: part,
    ModalFooter: part,
  };
});
vi.mock("@/components/ui/dropdown_menu", () => ({
  DropdownMenu: ({ children }: { children: ReactNode }) => <>{children}</>,
  DropdownMenuTrigger: ({ children }: { children: ReactNode }) => (
    <>{children}</>
  ),
  DropdownMenuContent: ({ children }: { children: ReactNode }) => (
    <>{children}</>
  ),
  DropdownMenuItem: ({
    children,
    disabled,
    onClick,
  }: {
    children: ReactNode;
    disabled?: boolean;
    onClick: () => void;
  }) => (
    <button disabled={disabled} type="button" onClick={onClick}>
      {children}
    </button>
  ),
}));
vi.mock("@/components/modals/confirmation_modal", () => ({
  ConfirmationModal: ({
    is_open,
    title,
    on_confirm,
  }: {
    is_open: boolean;
    title: string;
    on_confirm: () => void;
  }) =>
    is_open ? (
      <button type="button" onClick={on_confirm}>
        {`confirm ${title}`}
      </button>
    ) : null,
}));

import { SieveScriptModal } from "./sieve_script_modal";
import { EXAMPLE_SCRIPT } from "./sieve_script_model";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const WORK = {
  id: "w",
  folder_token: "token_work",
  name: "Work",
  is_system: false,
  folder_type: "folder",
  sort_order: 0,
} as unknown as DecryptedFolder;
const FILE_WORK =
  'require "fileinto";\nif header :contains "subject" "a" { fileinto "Work"; }';
const STORED = {
  revision: "r1",
  encrypted_source: "",
  source_nonce: "",
  enabled: true,
  updated_at: "",
};

let container: HTMLDivElement;
let root: Root;
const api = {
  state: { status: "ready", script: null } as RuleScriptState,
  reload: vi.fn(),
  save: vi.fn(async (): Promise<RuleScriptOutcome> => "saved"),
  turn_off: vi.fn(),
  remove: vi.fn(async (): Promise<RuleScriptOutcome> => "saved"),
};
const create_folder = vi.fn();
const on_close = vi.fn();

async function render(
  props: Partial<React.ComponentProps<typeof SieveScriptModal>> = {},
) {
  await act(async () => {
    root.render(
      <SieveScriptModal
        folders_ready
        api={api as never}
        create_folder={create_folder}
        folders={[WORK]}
        label_names={[]}
        on_close={on_close}
        other_rules={[]}
        rules_limit={-1}
        script_rules={[]}
        {...props}
      />,
    );
  });
}

function editor(): HTMLTextAreaElement {
  return container.querySelector('[data-testid="script_source"]')!;
}

function part(id: string) {
  return container.querySelector<HTMLElement>(`[data-testid="${id}"]`);
}

function button(text: string): HTMLButtonElement {
  const found = Array.from(container.querySelectorAll("button")).find(
    (el) => el.textContent === text,
  );

  if (!found) throw new Error(`no button ${text}`);

  return found;
}

async function click(text: string) {
  await act(async () => button(text).click());
}

async function type(text: string) {
  await act(async () => {
    Object.getOwnPropertyDescriptor(
      HTMLTextAreaElement.prototype,
      "value",
    )!.set!.call(editor(), text);
    editor().dispatchEvent(new Event("input", { bubbles: true }));
  });
  await act(async () => {
    await vi.advanceTimersByTimeAsync(600);
  });
}

async function choose_file(content: BlobPart) {
  const input = part("script_file") as HTMLInputElement;
  const bytes =
    typeof content === "string"
      ? new TextEncoder().encode(content)
      : (content as Uint8Array);

  Object.defineProperty(input, "files", {
    configurable: true,
    value: [
      { size: bytes.length, arrayBuffer: async () => bytes.slice().buffer },
    ],
  });
  await act(async () => {
    input.dispatchEvent(new Event("change", { bubbles: true }));
  });
}

describe("SieveScriptModal", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
    api.state = { status: "ready", script: null };
    api.save.mockResolvedValue("saved");
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    vi.useRealTimers();
  });

  it("keeps the server notice visible and opens the notes on request", async () => {
    vi.useRealTimers();
    const notes = () =>
      document.body.querySelector('[data-testid="script_notes"]');

    await render({ other_rules: [{ id: "o", name: "Other" } as Rule] });
    expect(container.textContent).toContain("mail_rules.editor_server_notice");
    expect(container.textContent).not.toContain("mail_rules.script_note_");
    const info = container.querySelector<HTMLButtonElement>(
      'button[aria-label="mail_rules.script_notes_title"]',
    )!;

    expect(info.getAttribute("aria-expanded")).toBe("false");
    expect(notes()).toBeNull();
    await act(async () => info.click());
    expect(info.getAttribute("aria-expanded")).toBe("true");
    for (const note of ["aster", "spam", "other_rules"]) {
      expect(notes()?.textContent).toContain(`mail_rules.script_note_${note}`);
    }
    await act(async () => {
      document.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
      );
    });
    expect(info.getAttribute("aria-expanded")).toBe("false");
  });

  it("puts an icon before the import and export labels", async () => {
    await render();
    for (const key of ["script_import", "script_export"]) {
      const first = button(`mail_rules.${key}`).firstElementChild;

      expect(first?.tagName.toLowerCase()).toBe("svg");
      expect(first?.getAttribute("aria-hidden")).toBe("true");
    }
  });

  it("puts an alert icon before each problem", async () => {
    await render();
    await type('require "nope";');
    const items = part("script_problems")!.querySelectorAll("li");

    expect(items.length).toBeGreaterThan(0);
    for (const item of items) {
      expect(item.querySelector('svg[aria-hidden="true"]')).not.toBeNull();
    }
    await choose_file("a".repeat(33 * 1024));
    expect(
      container.querySelector('[role="alert"] svg[aria-hidden="true"]'),
    ).not.toBeNull();
  });

  it("shows script text and problems as plain text", async () => {
    await render();
    await type('require "<img src=x onerror=alert(1)>";');
    expect(part("script_problems")?.textContent).toContain("<img src=x");
    expect(container.querySelector("img")).toBeNull();
  });

  it("never treats the example as script text", async () => {
    await render();
    expect(editor().placeholder).toBe(EXAMPLE_SCRIPT);
    expect(editor().value).toBe("");
    expect(part("script_effects")).toBeNull();
    expect(part("script_problems")).toBeNull();
    for (const key of [
      "common.save",
      "mail_rules.script_export",
      "mail_rules.script_export_this",
    ]) {
      expect(button(key).disabled).toBe(true);
      await click(key);
    }
    expect(api.save).not.toHaveBeenCalled();
    expect(download).not.toHaveBeenCalled();
    await click("common.cancel");
    expect(on_close).toHaveBeenCalled();
  });

  it("turns off typing corrections", async () => {
    await render();
    expect(editor().getAttribute("autocapitalize")).toBe("none");
    expect(editor().getAttribute("autocorrect")).toBe("off");
    expect(editor().getAttribute("spellcheck")).toBe("false");
  });

  it("saves the script with its rules and closes", async () => {
    await render();
    await type(FILE_WORK);
    expect(part("script_effects")?.textContent).toContain("Work");
    await click("common.save");
    expect(api.save).toHaveBeenCalledTimes(1);
    const [text, enabled, rules] = api.save.mock.calls[0] as unknown as [
      { source: string; folders: Record<string, string> },
      boolean,
      unknown[],
    ];

    expect(text.source).toBe(FILE_WORK);
    expect({ ...text.folders }).toEqual({ Work: "token_work" });
    expect(enabled).toBe(true);
    expect(rules).toHaveLength(1);
    expect(on_close).toHaveBeenCalled();
  });

  it("lists problems by line, moves there and blocks saving", async () => {
    await render();
    await type('require "fileinto";\nredirect "a@example.com";\nkeep;');
    expect(button("common.save").disabled).toBe(true);
    const problem = part("script_problems")!.querySelector("button")!;

    expect(problem.textContent).toContain('"line":2');
    await act(async () => problem.click());
    expect(document.activeElement).toBe(editor());
    expect(
      editor().value.slice(editor().selectionStart, editor().selectionEnd),
    ).toBe('redirect "a@example.com";');
  });

  it("says that discard moves mail to Trash", async () => {
    await render();
    await type('if header :is "subject" "x" { discard; }');
    expect(part("script_effects")?.textContent).toContain(
      "mail_rules.script_effect_trash",
    );
  });

  it("creates a folder first and saves nothing when that fails", async () => {
    const source =
      'require ["fileinto", "mailbox"];\nif header :is "subject" "x" { fileinto :create "New"; }';

    await render();
    await type(source);
    create_folder.mockResolvedValueOnce(null);
    await click("common.save");
    expect(api.save).not.toHaveBeenCalled();
    expect(container.querySelector('[role="alert"]')?.textContent).toContain(
      "mail_rules.script_folder_failed",
    );
    create_folder.mockResolvedValueOnce({
      ...WORK,
      name: "New",
      id: "n",
      folder_token: "token_new",
    });
    await click("common.save");
    expect(api.save).toHaveBeenCalledTimes(1);
    expect(JSON.stringify(api.save.mock.calls[0])).toContain("token_new");
  });

  it("keeps the text when another device changed the script", async () => {
    api.save.mockResolvedValue("changed");
    await render();
    await type(FILE_WORK);
    await click("common.save");
    expect(on_close).not.toHaveBeenCalled();
    expect(editor().value).toBe(FILE_WORK);
    expect(container.querySelector('[role="alert"]')?.textContent).toBe(
      "mail_rules.script_changed",
    );
    expect(button("common.save").disabled).toBe(false);
  });

  it("stops at the plan limit", async () => {
    await render({ rules_limit: 0 });
    await type(FILE_WORK);
    expect(container.textContent).toContain("mail_rules.script_over_limit");
    expect(button("common.save").disabled).toBe(true);
  });

  it("offers replace and delete when the text can't be opened", async () => {
    api.state = { status: "ready", script: { ...STORED, text: null } };
    await render();
    expect(container.textContent).toContain("mail_rules.script_unreadable");
    expect(editor().value).toBe("");
    await click("common.delete");
    await click("confirm mail_rules.script_delete_title");
    expect(api.remove).toHaveBeenCalled();
    expect(on_close).toHaveBeenCalled();
  });

  it("shows the example only when no script is saved", async () => {
    await render();
    expect(editor().placeholder).toContain("fileinto");
    act(() => root.unmount());
    root = createRoot(container);
    api.state = { status: "ready", script: { ...STORED, text: null } };
    await render();
    expect(editor().placeholder).toBe("");
  });

  it("exports nothing until a replacement is typed", async () => {
    const other = {
      id: "o",
      name: "Other",
      enabled: false,
      match_mode: "all",
      conditions: [],
      actions: [],
    } as unknown as Rule;

    api.state = { status: "ready", script: { ...STORED, text: null } };
    await render({ other_rules: [other] });
    expect(button("mail_rules.script_export").disabled).toBe(true);
    expect(button("mail_rules.script_export_this").disabled).toBe(true);
    await click("mail_rules.script_export_this");
    expect(download).not.toHaveBeenCalled();
    await type(FILE_WORK);
    expect(button("mail_rules.script_export").disabled).toBe(false);
    await click("mail_rules.script_export_this");
    expect(download).toHaveBeenCalledTimes(1);
    expect(download.mock.calls[0][1]).toBe(FILE_WORK.replace(/\n/g, "\r\n"));
  });

  it("offers saving again when the saved rules drifted", async () => {
    api.state = {
      status: "ready",
      script: { ...STORED, text: { source: FILE_WORK, folders: {} } },
    };
    await render();
    expect(container.textContent).toContain("mail_rules.script_out_of_date");
    expect(button("common.save").disabled).toBe(false);
  });

  it("asks before unsaved text is discarded", async () => {
    await render();
    await type("keep;");
    await click("common.cancel");
    expect(on_close).not.toHaveBeenCalled();
    await click("confirm common.discard_changes_title");
    expect(on_close).toHaveBeenCalled();
  });

  it("imports a file and asks before replacing text", async () => {
    await render();
    await choose_file("\uFEFFkeep;\r\n");
    expect(editor().value).toBe("keep;\n");
    await choose_file("stop;");
    expect(editor().value).toBe("keep;\n");
    await click("confirm mail_rules.script_replace_title");
    expect(editor().value).toBe("stop;");
  });

  it("refuses files that are too large or not text", async () => {
    await render();
    await choose_file("a".repeat(33 * 1024));
    expect(container.querySelector('[role="alert"]')?.textContent).toBe(
      "mail_rules.script_problem_too_large",
    );
    await choose_file(new Uint8Array([0xff, 0xfe, 0x00]));
    expect(container.querySelector('[role="alert"]')?.textContent).toBe(
      "mail_rules.script_import_failed",
    );
    expect(editor().value).toBe("");
  });

  it("names rules without a Sieve form before the download", async () => {
    const off = {
      id: "o",
      name: "Old one",
      enabled: false,
      match_mode: "all",
      conditions: [],
      actions: [],
    } as unknown as Rule;

    await render({ other_rules: [off] });
    await click("mail_rules.script_export_rules");
    expect(container.textContent).toContain("Old one");
    expect(container.textContent).toContain("mail_rules.script_skipped_all");
    expect(download).not.toHaveBeenCalled();
  });
});

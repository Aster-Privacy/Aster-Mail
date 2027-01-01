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
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { describe, it, expect, afterEach, beforeEach, vi } from "vitest";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const state = vi.hoisted(() => {
  class FakePasswordError extends Error {
    reason: "required" | "incorrect";

    constructor(reason: "required" | "incorrect") {
      super(reason);
      this.reason = reason;
    }
  }

  return {
    FakePasswordError,
    correct: "open-sesame",
    attempts: [] as (string | undefined)[],
    destroyed: 0,
    lengths: [] as number[],
    readback_trusted: true,
  };
});

vi.mock("@/lib/canvas_readback", () => ({
  canvas_readback_trusted: () => state.readback_trusted,
}));

vi.mock("@/lib/i18n/context", () => {
  const t = (k: string) => k;

  return { use_i18n: () => ({ t }) };
});

vi.mock("@/lib/use_dialog_shell", () => ({
  use_dialog_shell: () => ({
    dialog_ref: { current: null },
    handle_backdrop_pointer_down: () => {},
  }),
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

vi.mock("@/services/crypto/attachment_crypto", () => ({
  decrypt_attachment_meta: vi.fn(async () => ({
    session_key: "k",
    filename: "statement.pdf",
    content_type: "application/pdf",
  })),
  decrypt_attachment_data: vi.fn(async () => new Uint8Array(16).buffer),
  download_decrypted_attachment: vi.fn(),
}));

vi.mock("@/lib/pdf_utils", () => ({
  is_pdf_password_error: (e: unknown) => e instanceof state.FakePasswordError,
  load_pdf_document: vi.fn(async (data: ArrayBuffer, password?: string) => {
    state.attempts.push(password);
    state.lengths.push(data.byteLength);
    if (password === undefined) throw new state.FakePasswordError("required");
    if (password !== state.correct)
      throw new state.FakePasswordError("incorrect");

    return {
      numPages: 2,
      destroy: () => {
        state.destroyed += 1;
      },
    };
  }),
  get_pdf_page_sizes: vi.fn(async (doc: { numPages: number }) =>
    Array.from({ length: doc.numPages }, () => ({ width: 600, height: 800 })),
  ),
  render_pdf_page_scaled: vi.fn(async () => {}),
  render_pdf_text_layer: vi.fn(
    async (_doc: unknown, page_number: number, container: HTMLElement) => {
      const span = document.createElement("span");

      span.textContent = `page ${page_number} text`;
      container.append(span);
    },
  ),
  cleanup_pdf_text_layers: vi.fn(),
  is_pdf_abort_error: () => false,
}));

import { PdfPreviewModal } from "./pdf_preview_modal";

import { load_pdf_document } from "@/lib/pdf_utils";

const att = {
  id: "a1",
  mail_item_id: "m1",
  seq_num: 0,
  filename: "statement.pdf",
  content_type: "application/pdf",
  size_bytes: 16,
  encrypted_data: "x",
  data_nonce: "n",
  encrypted_meta: "m",
  meta_nonce: "mn",
};

let root: Root | null = null;
let container: HTMLDivElement | null = null;

async function flush() {
  for (let i = 0; i < 10; i++) {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
  }
}

async function mount(on_close: () => void = () => {}) {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(
      createElement(PdfPreviewModal, {
        att,
        filename: "statement.pdf",
        on_close,
        reduce_motion: true,
      }),
    );
  });
  await flush();
}

function q(id: string) {
  return document.querySelector(`[data-testid='${id}']`);
}

async function type_and_submit(value: string) {
  const input = q("pdf-password-input") as HTMLInputElement;
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )!.set!;

  await act(async () => {
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await act(async () => {
    (q("pdf-password-form") as HTMLFormElement).requestSubmit();
  });
  await flush();
}

describe("PdfPreviewModal password flow", () => {
  let url_counter = 0;

  beforeEach(() => {
    state.attempts = [];
    state.lengths = [];
    state.destroyed = 0;
    state.readback_trusted = true;
    url_counter = 0;
    URL.createObjectURL = vi.fn(() => `blob:page-${++url_counter}`);
    URL.revokeObjectURL = vi.fn();
    HTMLCanvasElement.prototype.toBlob = function (cb: BlobCallback) {
      cb(new Blob(["png"]));
    };
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        private readonly callback: IntersectionObserverCallback;

        constructor(callback: IntersectionObserverCallback) {
          this.callback = callback;
        }

        observe(target: Element) {
          this.callback(
            [{ isIntersecting: true, target } as IntersectionObserverEntry],
            this as unknown as IntersectionObserver,
          );
        }

        unobserve() {}

        disconnect() {}
      },
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    act(() => {
      root?.unmount();
    });
    container?.remove();
    root = null;
    container = null;
  });

  it("shows the name, download and close while the file loads", async () => {
    const on_close = vi.fn();

    vi.mocked(load_pdf_document).mockImplementationOnce(
      () => new Promise<never>(() => {}),
    );
    await mount(on_close);

    expect(q("pdf-toolbar")!.textContent).toContain("statement.pdf");
    expect(q("pdf-download")).not.toBeNull();
    expect(q("pdf-zoom-in")).toBeNull();

    await act(async () => (q("pdf-close") as HTMLButtonElement).click());
    expect(on_close).toHaveBeenCalledTimes(1);
  });

  it("asks for a password instead of failing", async () => {
    await mount();

    expect(q("pdf-password-form")).not.toBeNull();
    expect(q("pdf-password-error")).toBeNull();
    expect(document.body.textContent).not.toContain("mail.pdf_preview_failed");
    expect(state.attempts).toEqual([undefined]);
  });

  it("uses a masked input that password managers skip", async () => {
    await mount();

    const input = q("pdf-password-input") as HTMLInputElement;

    expect(input.type).toBe("password");
    expect(input.getAttribute("autocomplete")).toBe("off");
    expect(input.getAttribute("data-lpignore")).toBe("true");
    expect(input.maxLength).toBe(1024);
    expect(input.name).not.toBe("password");
  });

  it("shows an error for a wrong password and clears the field", async () => {
    await mount();
    await type_and_submit("wrong");

    expect(q("pdf-password-error")).not.toBeNull();
    expect((q("pdf-password-input") as HTMLInputElement).value).toBe("");
    expect(q("pdf-password-input")!.getAttribute("aria-invalid")).toBe("true");
    expect(q("pdf-pages")).toBeNull();
  });

  it("renders every page after the right password", async () => {
    await mount();
    await type_and_submit("wrong");
    await type_and_submit(state.correct);

    expect(q("pdf-password-form")).toBeNull();
    expect(q("pdf-pages")!.querySelectorAll("img").length).toBe(2);
    expect(state.attempts).toEqual([undefined, "wrong", state.correct]);
    expect(document.body.innerHTML).not.toContain(state.correct);
  });

  it("gives the engine a fresh copy of the bytes on every attempt", async () => {
    await mount();
    await type_and_submit("wrong");
    await type_and_submit(state.correct);

    expect(state.lengths).toEqual([16, 16, 16]);
  });

  it("does not submit an empty password", async () => {
    await mount();
    await act(async () => {
      (q("pdf-password-form") as HTMLFormElement).requestSubmit();
    });
    await flush();

    expect(state.attempts).toEqual([undefined]);
  });

  it("destroys the document and revokes page URLs on close", async () => {
    await mount();
    await type_and_submit(state.correct);

    act(() => {
      root?.unmount();
    });
    root = null;

    expect(state.destroyed).toBe(1);
    expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:page-1");
    expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:page-2");
  });

  it("shows the rendered pages directly when canvas reads are altered", async () => {
    state.readback_trusted = false;
    const to_blob = vi.fn();

    HTMLCanvasElement.prototype.toBlob = to_blob;

    await mount();
    await type_and_submit(state.correct);

    const pages = q("pdf-pages")!;

    expect(pages.querySelectorAll("img").length).toBe(0);
    expect(pages.querySelectorAll("canvas").length).toBe(2);
    expect(
      pages.querySelector("canvas")!.getAttribute("aria-label"),
    ).not.toBeNull();
    expect(to_blob).not.toHaveBeenCalled();
    expect(URL.createObjectURL).not.toHaveBeenCalled();
  });

  it("expands and collapses the file name", async () => {
    await mount();
    await type_and_submit(state.correct);

    const toggle = q("pdf-filename-toggle") as HTMLButtonElement;

    expect(toggle.getAttribute("title")).toBe("statement.pdf");
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(toggle.querySelector("span")!.className).toContain("truncate");

    await act(async () => {
      toggle.click();
    });

    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(toggle.querySelector("span")!.className).not.toContain("truncate");
    expect(toggle.className).toContain("break-all");

    await act(async () => {
      toggle.click();
    });

    expect(toggle.getAttribute("aria-expanded")).toBe("false");
  });

  it("builds a selectable text layer for every page", async () => {
    await mount();
    await type_and_submit(state.correct);

    const layers = q("pdf-pages")!.querySelectorAll(".pdf_text_layer");

    expect(layers.length).toBe(2);
    layers.forEach((layer) => {
      expect(layer.hasAttribute("data-selectable")).toBe(true);
      expect(layer.querySelector(".pdf_end_of_content")).not.toBeNull();
    });
  });

  it("selects the text of every page with Ctrl+A", async () => {
    await mount();
    await type_and_submit(state.correct);

    const event = new KeyboardEvent("keydown", {
      key: "a",
      ctrlKey: true,
      bubbles: true,
      cancelable: true,
    });

    await act(async () => {
      document.body.dispatchEvent(event);
    });

    const text = document.getSelection()!.toString();

    expect(event.defaultPrevented).toBe(true);
    expect(text).toContain("page 1 text");
    expect(text).toContain("page 2 text");
  });

  it("leaves Ctrl+A alone inside the password field", async () => {
    await mount();

    const input = q("pdf-password-input") as HTMLInputElement;
    const event = new KeyboardEvent("keydown", {
      key: "a",
      ctrlKey: true,
      bubbles: true,
      cancelable: true,
    });

    await act(async () => {
      input.dispatchEvent(event);
    });

    expect(event.defaultPrevented).toBe(false);
  });
});

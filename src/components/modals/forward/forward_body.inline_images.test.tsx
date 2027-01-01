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
import type { Attachment } from "@/components/compose/compose_shared";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const mocks = vi.hoisted(() => ({
  edit_quote: { current: (_html: string) => undefined as void },
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/components/compose/compose_shared", async () => {
  const list = await import("@/components/compose/compose_attachments");

  return {
    AttachmentListSimple: list.AttachmentListSimple,
    ComposeToolbar: () => null,
    ComposeFileInputSimple: () => null,
  };
});

vi.mock("@/components/compose/editable_quoted_html", () => ({
  EditableQuotedHtml: (props: { on_change: (html: string) => void }) => {
    mocks.edit_quote.current = props.on_change;

    return null;
  },
}));

vi.mock("@/hooks/use_compose_readable_color", () => ({
  use_compose_readable_color: () => undefined,
}));

vi.mock("@/hooks/use_compose_image_hydration", () => ({
  use_compose_image_hydration: () => undefined,
}));

vi.mock("@/components/compose/image_resize_overlay", () => ({
  ImageResizeOverlay: () => null,
}));

vi.mock("@/components/compose/expiration_picker", () => ({
  ExpirationPicker: () => null,
}));

vi.mock("@/components/compose/schedule_picker", () => ({
  SchedulePicker: () => null,
}));

vi.mock("@/components/compose/template_picker", () => ({
  TemplatePicker: () => null,
}));

vi.mock("@/components/compose/signature_picker", () => ({
  SignaturePicker: () => null,
}));

const { ForwardBody } = await import("./forward_body");

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const quoted_cid = "img_11111111-2222-3333-4444-555555555555@astermail.org";
const quoted_html = `<p>Hi</p><img src="cid:${quoted_cid}">`;

function file(
  name: string,
  mime_type: string,
  content_id?: string,
): Attachment {
  return {
    id: name,
    name,
    mime_type,
    content_id,
    size: "1 B",
    size_bytes: 1,
    data: new ArrayBuffer(1),
  };
}

const attachments = [
  file("shown_in_quote.png", "image/png", quoted_cid),
  file("loose_inline.png", "image/png", "img_other@astermail.org"),
  file("report.pdf", "application/pdf"),
];

let root: Root;
let container: HTMLDivElement;

async function render_body(
  is_plain_text_mode: boolean,
  extra: Record<string, unknown> = {},
) {
  const props = {
    t: (key: string, params?: Record<string, string>) =>
      params?.names ? `${key} ${params.names}` : key,
    reduce_motion: true,
    is_minimized: false,
    message_editor_ref: { current: null },
    editor: {},
    is_forward_visible: true,
    set_is_forward_visible: () => undefined,
    forward_content_ref: { current: quoted_html },
    on_forward_content_change: () => undefined,
    attachments,
    attachments_scroll_ref: { current: null },
    file_input_ref: { current: null },
    recipients_count: 0,
    active_formats: new Set<string>(),
    is_plain_text_mode,
    ...extra,
  } as unknown as Parameters<typeof ForwardBody>[0];

  await act(async () => {
    root.render(<ForwardBody {...props} />);
  });
}

function listed_names(): string[] {
  const shown = Array.from(container.querySelectorAll(".truncate")).map(
    (node) => node.textContent,
  );

  return attachments
    .map((attachment) => attachment.name)
    .filter((name) => shown.includes(name));
}

describe("forward composer attachment list", () => {
  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
  });

  it("leaves out a picture the quoted body shows", async () => {
    await render_body(false);

    expect(listed_names()).toEqual(["loose_inline.png", "report.pdf"]);
  });

  it("lists the picture again once it is removed from the quoted body", async () => {
    await render_body(false);
    await act(async () => mocks.edit_quote.current("<p>Hi</p>"));

    expect(listed_names()).toEqual([
      "shown_in_quote.png",
      "loose_inline.png",
      "report.pdf",
    ]);
  });

  it("lists every file in plain text mode", async () => {
    await render_body(true);

    expect(listed_names()).toEqual([
      "shown_in_quote.png",
      "loose_inline.png",
      "report.pdf",
    ]);
  });

  it("says that the original files are on their way", async () => {
    vi.useFakeTimers();
    try {
      await render_body(false, {
        attachments: [],
        is_loading_attachments: true,
      });
      await act(async () => {
        await vi.advanceTimersByTimeAsync(300);
      });

      expect(
        container.querySelector("[data-testid='attachments_loading']"),
      ).not.toBeNull();
      expect(container.textContent).toContain("mail.attaching_original_files");

      await render_body(false, {
        attachments: [],
        is_loading_attachments: false,
      });
      await act(async () => {
        await vi.advanceTimersByTimeAsync(500);
      });

      expect(
        container.querySelector("[data-testid='attachments_loading']"),
      ).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it("offers the text and the named files together", async () => {
    const include_quote = vi.fn();

    await render_body(false, {
      quote_withheld: true,
      withheld_attachment_names: ["report.pdf", "plan.txt"],
      include_quote,
    });

    expect(container.textContent).toContain(
      "mail.quote_withheld_with_attachments report.pdf, plan.txt",
    );
    const button = Array.from(container.querySelectorAll("button")).find(
      (node) => node.textContent === "mail.include_text_and_attachments",
    );

    await act(async () => button?.click());
    expect(include_quote).toHaveBeenCalledTimes(1);
  });

  it("says when the original could not be opened", async () => {
    await render_body(false, { quote_unavailable: true });

    expect(container.textContent).toContain("common.unable_to_decrypt");
  });
});

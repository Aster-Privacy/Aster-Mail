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
import { act, useRef } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { use_sender_signature } from "./use_sender_signature";

const signatures = vi.hoisted(() => [
  { id: "work", content: "Work sig", alias_id: "a1", address_ids: ["a1"] },
  { id: "home", content: "Home sig", alias_id: "a2", address_ids: ["a2"] },
]);

vi.mock("@/contexts/signatures_context", () => {
  const value = {
    default_signature: null,
    get_formatted_signature: (signature: { id: string; content: string }) =>
      `<div data-aster-signature="1" data-aster-signature-id="${signature.id}">${signature.content}</div>`,
    resolve_signature: (id: string | null) =>
      signatures.find((s) => s.address_ids.includes(id ?? "")) ?? null,
  };

  return { use_signatures: () => value };
});
vi.mock("@/hooks/use_sender_aliases", () => ({
  is_signature_bindable_sender_type: () => true,
}));

let root: Root;
let editor: HTMLDivElement;
let api: ReturnType<typeof use_sender_signature>;

function Probe({ sender }: { sender: string | null }) {
  const editor_ref = useRef<HTMLDivElement | null>(editor);

  api = use_sender_signature({
    editor_ref,
    selected_sender: sender ? ({ id: sender, type: "alias" } as never) : null,
    enabled: true,
    on_swapped: () => {},
  });

  return null;
}

async function send_from(sender: string | null) {
  await act(async () => root.render(<Probe sender={sender} />));
}

const applied = () =>
  editor.querySelector("[data-aster-signature-id]")?.textContent ?? null;

beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  editor = document.createElement("div");
  root = createRoot(document.createElement("div"));
});

afterEach(async () => {
  await act(async () => root.unmount());
});

const draft = (id: string, text: string) =>
  `<p>typed text</p><div data-aster-signature="1" data-aster-signature-id="${id}">${text}</div>`;

describe("changing From on a reopened draft", () => {
  it("does not touch the draft when it opens", async () => {
    editor.innerHTML = draft("work", "Work sig, edited");
    await send_from("a1");

    expect(editor.innerHTML).toBe(draft("work", "Work sig, edited"));
  });

  it("swaps the signature once From changes and keeps typed text", async () => {
    editor.innerHTML = draft("work", "Work sig");
    await send_from("a1");
    await act(async () => api.adopt_existing_signature());
    await send_from("a2");

    expect(applied()).toBe("Home sig");
    expect(editor.querySelector("p")?.textContent).toBe("typed text");
  });

  it("removes it for an address without a signature", async () => {
    editor.innerHTML = draft("work", "Work sig");
    await send_from("a1");
    await act(async () => api.adopt_existing_signature());
    await send_from("a9");

    expect(editor.innerHTML).toBe("<p>typed text</p>");
  });

  it("does not put back a signature the person deleted", async () => {
    editor.innerHTML = "<p>typed text</p>";
    await send_from("a1");
    await act(async () => api.adopt_existing_signature());
    await send_from("a9");
    await send_from("a2");

    expect(applied()).toBeNull();
  });
});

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
import type { InboxEmail } from "@/types/email";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/services/api/attachments", () => ({
  batch_attachment_meta: async (ids: string[]) => {
    state.fetches += 1;

    return {
      data: {
        items: Object.fromEntries(
          ids.map((id) => [
            id,
            [
              {
                id: `att-${id}`,
                mail_item_id: id,
                seq_num: 0,
                encrypted_meta: id,
                meta_nonce: "n",
                size_bytes: 10,
              },
            ],
          ]),
        ),
      },
    };
  },
}));

const state = vi.hoisted(() => ({ placeholder: false, fetches: 0 }));

vi.mock("@/services/crypto/attachment_crypto", () => ({
  DEFAULT_ATTACHMENT_CONTENT_TYPE: "application/octet-stream",
  resolve_attachment_meta: async ({
    encrypted_meta,
    size_bytes,
  }: {
    encrypted_meta: string;
    size_bytes: number;
  }) => ({
    filename: state.placeholder ? null : `${encrypted_meta}.pdf`,
    content_type: state.placeholder ? null : "application/pdf",
    session_key: "",
    size_bytes,
    is_placeholder: state.placeholder,
  }),
}));

const { use_attachment_previews, clear_attachment_preview_cache } =
  await import("@/hooks/use_attachment_previews");
const { clear_attachment_keys, register_envelope_attachment_keys } =
  await import("@/services/crypto/inbound_attachment_keys");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

type Previews = ReturnType<typeof use_attachment_previews>;

let previews: Previews;
let shown_names: string[] = [];

function Probe({ emails }: { emails: InboxEmail[] }) {
  previews = use_attachment_previews(emails);
  const entry = previews.get("a");

  if (entry?.state === "loaded") {
    shown_names.push(...entry.attachments.map((item) => item.filename));
  }

  return null;
}

function row(id: string, is_decrypt_pending: boolean) {
  return { id, is_decrypt_pending } as unknown as InboxEmail;
}

let root: Root | null = null;
let container: HTMLDivElement | null = null;

async function render(emails: InboxEmail[]): Promise<void> {
  await act(async () => {
    root!.render(<Probe emails={emails} />);
  });
}

beforeEach(() => {
  clear_attachment_keys();
  clear_attachment_preview_cache();
  state.placeholder = false;
  state.fetches = 0;
  shown_names = [];
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
});

function register_keys(): void {
  register_envelope_attachment_keys("a", {
    attachment_keys: [
      {
        seq: 0,
        key: btoa(String.fromCharCode(...new Uint8Array(32).fill(1))),
      },
    ],
  });
}

describe("attachments of a row that is still decrypting", () => {
  it("stay loading and then show only the real name", async () => {
    state.placeholder = true;
    await render([row("a", true)]);

    expect(previews.get("a")?.state).toBe("loading");
    expect(previews.get("a")?.attachments).toEqual([]);

    await act(async () => {
      state.placeholder = false;
      register_keys();
      root!.render(<Probe emails={[row("a", false)]} />);
    });
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 20));
    });

    expect(state.fetches).toBe(2);
    expect(previews.get("a")?.state).toBe("loaded");
    expect(new Set(shown_names)).toEqual(new Set(["a.pdf"]));
  });

  it("are listed as encrypted once the row settles without keys", async () => {
    state.placeholder = true;
    await render([row("a", true)]);
    expect(previews.get("a")?.state).toBe("loading");

    await render([row("a", false)]);

    expect(previews.get("a")?.state).toBe("loaded");
    expect(previews.get("a")?.attachments).toHaveLength(1);
  });

  it("are listed as encrypted when the keys do not open them", async () => {
    state.placeholder = true;
    register_keys();
    await render([row("a", false)]);

    expect(previews.get("a")?.state).toBe("loaded");
    expect(previews.get("a")?.attachments).toHaveLength(1);
  });
});

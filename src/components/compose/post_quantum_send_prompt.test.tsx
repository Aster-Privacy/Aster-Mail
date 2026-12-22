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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, string>) =>
      params ? `${key}[${params.recipients}]` : key,
  }),
}));

vi.mock("@/components/email/inbox/inbox_confirmation_dialog", () => ({
  ConfirmModal: ({
    description,
    show,
    title,
  }: {
    description: string;
    show: boolean;
    title: string;
  }) =>
    show ? (
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    ) : null,
}));

import { PostQuantumSendPrompt } from "./post_quantum_send_prompt";

import { request_post_quantum_send_confirmation } from "@/services/post_quantum_consent";

let container: HTMLDivElement;
let root: Root;

async function ask(recipients: string[], downgraded: string[]) {
  await act(async () => {
    void request_post_quantum_send_confirmation(recipients, downgraded);
  });
}

function text(selector: string): string | null | undefined {
  return container.querySelector(selector)?.textContent;
}

beforeEach(async () => {
  (
    globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => root.render(<PostQuantumSendPrompt />));
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("post-quantum send prompt", () => {
  it("names every recipient when only some were protected before", async () => {
    await ask(["a@astermail.org", "b@astermail.org"], ["A@astermail.org"]);

    expect(text("h2")).toBe("common.post_quantum_downgrade_title");
    expect(text("p")).toBe(
      "common.post_quantum_downgrade_message[A@astermail.org] common.post_quantum_unavailable_message[b@astermail.org]",
    );
  });

  it("shows one message when every recipient was protected before", async () => {
    await ask(["a@astermail.org"], ["a@astermail.org"]);

    expect(text("p")).toBe(
      "common.post_quantum_downgrade_message[a@astermail.org]",
    );
  });

  it("shows one message when no recipient was protected before", async () => {
    await ask(["a@astermail.org", "b@astermail.org"], []);

    expect(text("h2")).toBe("common.post_quantum_unavailable_title");
    expect(text("p")).toBe(
      "common.post_quantum_unavailable_message[a@astermail.org, b@astermail.org]",
    );
  });
});

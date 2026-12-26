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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const h = vi.hoisted(() => ({ get: vi.fn(), update: vi.fn() }));

vi.mock("@/services/api/family_org", async (load_original) => ({
  ...(await load_original<typeof import("@/services/api/family_org")>()),
  get_data_retention: h.get,
  update_data_retention: h.update,
}));

vi.mock("@/lib/i18n/context", () => {
  const t = (key: string, params?: Record<string, unknown>) =>
    params ? `${key}(${Object.values(params).join("|")})` : key;

  return { use_i18n: () => ({ t }) };
});

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

vi.mock("@/components/ui/info_popover", () => ({ InfoPopover: () => null }));

const { RetentionContent } = await import("./retention");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const ANSWERS = "settings.fam_ret_member_answers";
const policy = {
  trash_retention_days: 30,
  spam_retention_days: 7,
  sent_retention_days: null,
  all_mail_retention_days: null,
  enforce_on_members: true,
};

let root: Root;
let container: HTMLDivElement;

async function show() {
  await act(async () => {
    root.render(<RetentionContent other_member_count={2} />);
  });
}

beforeEach(() => {
  vi.clearAllMocks();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("the family deletion rule for the admin", () => {
  it("shows how members answered", async () => {
    h.get.mockResolvedValue({
      data: {
        ...policy,
        member_answers: { accepted: 1, waiting: 2, declined: 0 },
      },
    });
    await show();

    expect(container.textContent).toContain(`${ANSWERS}(1|2|0)`);
  });

  it("shows no answers when the server doesn't send them", async () => {
    h.get.mockResolvedValue({ data: policy });
    await show();

    expect(container.textContent).toContain("settings.fam_org_ret_trash");
    expect(container.textContent).not.toContain(ANSWERS);
  });

  it("saves only the policy, not the answers", async () => {
    h.get.mockResolvedValue({
      data: {
        ...policy,
        member_answers: { accepted: 1, waiting: 0, declined: 0 },
      },
    });
    h.update.mockResolvedValue({
      data: { ...policy, enforce_on_members: false },
    });
    await show();

    const toggle = container.querySelector<HTMLElement>(
      'input[type="checkbox"]',
    )!;

    await act(async () => toggle.click());

    expect(h.update).toHaveBeenCalledTimes(1);
    expect(h.update.mock.calls[0][0]).toStrictEqual({
      ...policy,
      enforce_on_members: false,
    });
    expect(container.textContent).not.toContain(ANSWERS);
  });
});

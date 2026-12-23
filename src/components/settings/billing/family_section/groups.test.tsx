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

import { GroupsContent } from "./groups";

import { show_toast } from "@/components/toast/simple_toast";

const mock = vi.hoisted(() => ({
  get: vi.fn(),
  counts: vi.fn(async (): Promise<unknown> => ({})),
  navigate: vi.fn(),
  epoch: 1,
  translate: (key: string) => key,
}));

vi.mock("react-router-dom", () => ({ useNavigate: () => mock.navigate }));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: mock.translate }),
}));
vi.mock("@/services/api/client", () => ({ api_client: { get: mock.get } }));
vi.mock("@/services/api/aliases", () => ({
  check_alias_availability: vi.fn(),
  get_alias_counts: mock.counts,
}));
vi.mock("@/services/api/domains", () => ({
  list_domains: async () => ({ data: { domains: [] } }),
}));
vi.mock("@/hooks/use_plan_limits", () => ({ get_cached_plan_code: vi.fn() }));
vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => "owner",
  get_vault_account_epoch: () => mock.epoch,
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));
vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));
vi.mock("@/components/ui/info_popover", () => ({ InfoPopover: () => null }));

const group = {
  id: "g",
  name: "Readers",
  email_local_part: "shared",
  domain_name: "example.org",
  member_count: 1,
};

function member(user_id: string, status = "active") {
  return {
    user_id,
    username: user_id,
    email_domain: "astermail.org",
    status,
    role: user_id === "owner" ? "owner" : "member",
  };
}

const family = {
  data: {
    viewer_role: "owner",
    status: "active",
    members: [
      member("owner"),
      member("first"),
      member("second"),
      member("former", "removed"),
    ],
  },
};

describe("writing to a family group", () => {
  let container: HTMLElement;
  let root: Root;
  const opened = vi.fn();

  function click(label: string) {
    const button = Array.from(
      container.querySelectorAll("button, [role=button]"),
    ).find((element) => element.textContent?.includes(label));

    expect(button).toBeDefined();
    (button as HTMLElement).click();
  }

  beforeEach(async () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    vi.clearAllMocks();
    mock.get.mockReset();
    mock.epoch = 1;
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    window.addEventListener("aster:open-compose-prefilled", opened);
    mock.get
      .mockResolvedValueOnce({ data: [group] })
      .mockResolvedValueOnce({ data: [member("old")] });
    await act(async () => root.render(<GroupsContent members={[]} />));
    await act(async () => click("Readers"));
  });

  afterEach(() => {
    window.removeEventListener("aster:open-compose-prefilled", opened);
    act(() => root.unmount());
    container.remove();
    vi.unstubAllGlobals();
  });

  it("opens a draft addressed only to current group members in Bcc", async () => {
    const previous = window.location.href;

    window.history.replaceState({}, "", "/settings/billing");
    mock.get.mockImplementation(async (url: string) =>
      url.endsWith("/members")
        ? {
            data: [
              member("first"),
              member("former"),
              member("first"),
              member("second"),
            ],
          }
        : family,
    );
    expect(opened).not.toHaveBeenCalled();
    try {
      await act(async () => click("common.email_group"));
    } finally {
      window.history.replaceState({}, "", previous);
    }

    expect(mock.navigate).toHaveBeenCalledWith("/");
    expect(mock.get).toHaveBeenCalledTimes(4);
    for (const [, config] of mock.get.mock.calls.slice(2)) {
      expect(config).toMatchObject({ skip_cache: true, skip_dedup: true });
    }
    expect(opened).toHaveBeenCalledTimes(1);
    expect(opened.mock.calls[0][0].detail).toEqual({
      to: [],
      bcc: ["first@astermail.org", "second@astermail.org"],
      subject: "",
      body: "",
    });
  });

  it("keeps the draft closed when the profile reopens during refresh", async () => {
    mock.get.mockImplementation(async (url: string) => {
      mock.epoch += 2;

      return url.endsWith("/members") ? { data: [member("first")] } : family;
    });
    await act(async () => click("common.email_group"));
    expect(opened).not.toHaveBeenCalled();
    expect(mock.navigate).not.toHaveBeenCalled();
    expect(show_toast).not.toHaveBeenCalled();
  });

  it("cancels a pending draft when the owner closes the group", async () => {
    let finish!: () => void;
    const ready = new Promise<void>((resolve) => {
      finish = resolve;
    });

    mock.get.mockImplementation(async (url: string) => {
      await ready;

      return url.endsWith("/members") ? { data: [member("first")] } : family;
    });
    await act(async () => click("common.email_group"));
    await act(async () => click("Readers"));
    await act(async () => finish());
    expect(opened).not.toHaveBeenCalled();
    expect(mock.navigate).not.toHaveBeenCalled();
  });

  it("checks the owner again before opening a group draft", async () => {
    mock.get.mockImplementation(async (url: string) =>
      url.endsWith("/members")
        ? { data: [member("first")] }
        : { data: { ...family.data, viewer_role: "member" } },
    );
    await act(async () => click("common.email_group"));
    expect(opened).not.toHaveBeenCalled();
    expect(show_toast).toHaveBeenCalledTimes(1);
  });

  it.each([
    { data: [] },
    { data: [member("former")] },
    { error: "unavailable" },
  ])("leaves the draft closed without a current list (%j)", async (roster) => {
    mock.get.mockImplementation(async (url: string) =>
      url.endsWith("/members") ? roster : family,
    );
    await act(async () => click("common.email_group"));
    expect(opened).not.toHaveBeenCalled();
    expect(show_toast).toHaveBeenCalledTimes(1);
  });
});

describe("choosing the address for a new family group", () => {
  let container: HTMLElement;
  let root: Root;

  async function open_groups(offered_domains: string[]) {
    mock.get.mockReset().mockResolvedValue({ data: [] });
    mock.counts.mockResolvedValueOnce({ data: { offered_domains } });
    await act(async () => root.render(<GroupsContent members={[]} />));
    await vi.waitFor(() => expect(mock.counts).toHaveBeenCalled());
    await act(async () => {
      await Promise.resolve();
    });
  }

  beforeEach(() => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "true");
    vi.clearAllMocks();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("starts on aster.me when the server offers it", async () => {
    await open_groups(["aster.me", "astermail.org"]);

    expect(container.querySelector("[role=combobox]")?.textContent).toContain(
      "aster.me",
    );
  });

  it("starts on astermail.org when the server does not offer aster.me", async () => {
    await open_groups(["astermail.org", "aster.cx"]);

    expect(container.querySelector("[role=combobox]")?.textContent).toContain(
      "astermail.org",
    );
  });
});

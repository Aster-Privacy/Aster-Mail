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
import { act, useState } from "react";
import { createRoot, type Root } from "react-dom/client";

import { RecipientField } from "@/components/compose/compose_recipients";
import type { RecipientFieldName } from "@/components/compose/recipient_chip_actions";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
  use_translation: () => ({ t: (key: string) => key }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: { show_encryption_indicators: false },
  }),
}));

vi.mock("@/services/api/keys", () => ({
  is_internal_email: () => false,
  discover_external_keys_batch: vi.fn(async () => ({ data: [] })),
}));

vi.mock("@/services/recipient_existence", () => ({
  is_unregistered_aster_address: vi.fn(async () => false),
}));

vi.mock("@/hooks/use_peer_profile", () => ({
  use_peer_profile: () => null,
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => <span />,
}));

vi.mock("@/components/common/email_autocomplete", () => ({
  EmailAutocomplete: ({ tab_stop }: { tab_stop?: string }) => (
    <input data-compose-tab={tab_stop} />
  ),
}));

class StubResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

let container: HTMLDivElement;
let root: Root;

function row(
  field: RecipientFieldName,
  extra: Partial<Parameters<typeof RecipientField>[0]> = {},
) {
  return (
    <RecipientField
      field={field}
      input_value=""
      label={field}
      on_add_recipient={() => {}}
      on_input_change={() => {}}
      on_remove_last={() => {}}
      on_remove_recipient={() => {}}
      recipients={[]}
      {...extra}
    />
  );
}

function ComposeHarness() {
  const [show_cc, set_show_cc] = useState(false);
  const [show_bcc, set_show_bcc] = useState(false);

  return (
    <div data-compose-root>
      {row("to", {
        on_show_bcc: () => set_show_bcc(true),
        on_show_cc: () => set_show_cc(true),
        show_bcc,
        show_cc,
        show_cc_bcc_buttons: true,
      })}
      {show_cc && row("cc")}
      {show_bcc && row("bcc")}
    </div>
  );
}

beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    globalThis.ResizeObserver ?? StubResizeObserver,
  );
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

describe("Cc and Bcc buttons", () => {
  it.each(["cc", "bcc"])("move the cursor into the %s row", async (name) => {
    await act(async () => {
      root.render(<ComposeHarness />);
    });
    await act(async () => {
      container
        .querySelector<HTMLButtonElement>(
          `[data-compose-action="show_${name}"]`,
        )!
        .click();
    });
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 20));
    });

    const input = container.querySelector(`[data-compose-tab="${name}"]`);

    expect(input).not.toBeNull();
    expect(document.activeElement).toBe(input);
  });
});

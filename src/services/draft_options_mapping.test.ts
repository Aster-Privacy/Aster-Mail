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
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

function handler_source(file: string, name: string): string {
  const source = readFileSync(resolve(__dirname, "..", file), "utf-8");
  const start = source.indexOf(`const ${name} = useCallback(`);

  if (start < 0) throw new Error(`${name} not found in ${file}`);

  return source.slice(start, source.indexOf("\n  );", start));
}

describe("opening a draft passes its expiry and password to compose", () => {
  it.each([
    [
      "components/email/hooks/use_email_detail.ts",
      "handle_edit_thread_draft",
      "draft.content",
    ],
    [
      "components/email/use_inbox_view_state.ts",
      "handle_edit_thread_draft",
      "draft.content",
    ],
    ["mobile_app.tsx", "handle_draft_click", "draft"],
  ])("%s", (file, name, source) => {
    expect(handler_source(file, name)).toContain(
      `...compose_options_from_draft(${source})`,
    );
  });
});

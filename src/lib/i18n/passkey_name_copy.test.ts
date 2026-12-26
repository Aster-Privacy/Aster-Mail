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
import { describe, expect, it } from "vitest";

const modules = import.meta.glob<Record<string, unknown>>(
  "./translations/*.ts",
  { eager: true },
);

function passkey_strings() {
  return Object.entries(modules).flatMap(([path, module]) =>
    Object.values(module).flatMap((value) => {
      const passkeys = (value as { passkeys?: Record<string, string> } | null)
        ?.passkeys;

      return passkeys ? [{ path, passkeys }] : [];
    }),
  );
}

describe("passkey name copy", () => {
  it("tells people in every language that a name was not saved", () => {
    const found = passkey_strings();
    const values = found.map(({ passkeys }) => passkeys.name_not_saved);

    expect(new Set(found.map(({ path }) => path)).size).toBe(17);
    expect(values.every((value) => !!value)).toBe(true);
    expect(new Set(values).size).toBe(17);
    expect(
      values.filter((value) => /[!\u2014\u00a1\uff01]/.test(value)),
    ).toEqual([]);
  });

  it("addresses people formally in German", () => {
    const german = passkey_strings().find(({ path }) =>
      path.endsWith("/de.ts"),
    )!.passkeys;

    expect(german.rename_unavailable).toContain(
      "Versuchen Sie es später erneut.",
    );
    expect(german.name_not_saved).toContain("Sie können");
    expect(
      Object.values(german).filter((value) =>
        /\b(du|dein\w*|dir|dich|versuche)\b/i.test(value),
      ),
    ).toEqual([]);
  });
});

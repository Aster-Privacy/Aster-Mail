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

import {
  invitation_consequences,
  invitation_obstacle,
  invitation_storage,
  invite_error_message,
  retention_rule_lines,
} from "./invitation_text";

import { make_invitation } from "@/tests/family_invitation_fixture";

const t = (key: string) => key;

describe("invitation text", () => {
  it("lists every effect of joining", () => {
    expect(
      invitation_consequences(
        t,
        make_invitation({
          replaces_plan: { name: "Star", billing: "google_play" },
          shares_main_address: true,
          open_link: true,
          require_two_factor: true,
        }),
      ),
    ).toEqual([
      "settings.family_invitation_ends_google_play",
      "settings.family_invitation_shares_address",
      "settings.family_invitation_open_link",
      "settings.family_invitation_two_factor",
    ]);
    expect(invitation_consequences(t, make_invitation())).toEqual([]);
  });

  it("warns that an app store subscription continues", () => {
    expect(
      invitation_consequences(
        t,
        make_invitation({
          replaces_plan: { name: "Star", billing: "app_store" },
        }),
      ),
    ).toEqual(["settings.family_invitation_ends_app_store"]);
  });

  it("has no obstacle when the invitation is ready", () => {
    expect(invitation_obstacle(t, make_invitation())).toBeNull();
  });

  it("describes own, shared, and unknown storage", () => {
    expect(invitation_storage(t, 1024)).toBe(
      "settings.family_invitation_storage",
    );
    expect(invitation_storage(t, 0)).toBe(
      "settings.family_invitation_storage_shared",
    );
    expect(invitation_storage(t, null)).toBeNull();
  });

  it("explains why an owner cannot invite an address", () => {
    expect(invite_error_message(t, { server_code: "FAMILY_INVITE_SELF" })).toBe(
      "settings.family_invite_self",
    );
    expect(
      invite_error_message(t, { server_code: "FAMILY_INVITE_MEMBER" }),
    ).toBe("settings.family_invite_member_exists");
    expect(invite_error_message(t, { error: "A pending invite exists" })).toBe(
      "settings.fam_org_invite_exists",
    );
    expect(invite_error_message(t, {})).toBe("settings.fam_org_action_failed");
  });
});

describe("the family deletion rule in the invitation text", () => {
  const translate = (key: string, params?: Record<string, unknown>) =>
    params ? `${key}(${Object.values(params).join("|")})` : key;

  it("adds nothing when the server sends no rule", () => {
    expect(invitation_consequences(translate, make_invitation())).toEqual([]);
    expect(
      invitation_consequences(
        translate,
        make_invitation({ retention_rule: null }),
      ),
    ).toEqual([]);
  });

  it("states both limits before joining", () => {
    expect(
      invitation_consequences(
        translate,
        make_invitation({
          retention_rule: { version: 4, trash_days: 30, spam_days: 7 },
        }),
      ),
    ).toEqual([
      "settings.family_rule_join",
      "settings.family_rule_line(settings.fam_org_ret_trash|settings.days(30))",
      "settings.family_rule_line(settings.fam_org_ret_spam|settings.days(7))",
    ]);
  });

  it("tells a missing limit from a limit that never deletes", () => {
    expect(
      retention_rule_lines(translate, {
        version: 4,
        trash_days: null,
        spam_days: 0,
      }),
    ).toEqual([
      "settings.family_rule_line(settings.fam_org_ret_trash|settings.family_rule_not_set)",
      "settings.family_rule_line(settings.fam_org_ret_spam|settings.retention_never)",
    ]);
  });
});

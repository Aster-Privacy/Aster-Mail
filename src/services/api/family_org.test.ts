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
import { beforeEach, describe, expect, it, vi } from "vitest";

import { api_client } from "./client";
import { accept_family_invitation, join_family } from "./family";
import {
  answer_member_retention_rule,
  list_member_consent_requests,
  respond_consent_request,
} from "./family_org";

vi.mock("./client", () => ({
  api_client: { get: vi.fn(), post: vi.fn(), get_expected_user_id: () => "a" },
}));

vi.mock("@/hooks/use_plan_limits", () => ({ get_cached_plan_code: vi.fn() }));

const get = vi.mocked(api_client.get);
const post = vi.mocked(api_client.post);
const REQUESTS = "/payments/v1/family/member/consent-requests";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("answers to the family's requested changes", () => {
  it("sends the version of the rule with the answer", () => {
    void answer_member_retention_rule(4, false);

    expect(post).toHaveBeenCalledWith(
      "/payments/v1/family/member/retention-policy/answer",
      { version: 4, accepted: false },
    );
  });

  it("sends the hash of the change only when there is one", () => {
    void respond_consent_request("request-1", true, "hash-1");
    void respond_consent_request("request-1", true);

    expect(post).toHaveBeenNthCalledWith(1, `${REQUESTS}/request-1/respond`, {
      accepted: true,
      payload_hash: "hash-1",
    });
    expect(post).toHaveBeenNthCalledWith(2, `${REQUESTS}/request-1/respond`, {
      accepted: true,
    });
  });

  it("asks for withdrawn requests too, and never from the cache", () => {
    void list_member_consent_requests();

    expect(get).toHaveBeenCalledWith(`${REQUESTS}?include_cancelled=true`, {
      skip_cache: true,
    });
  });
});

describe("the accepted rule when joining", () => {
  it("is sent with the token and with an invitation", () => {
    void join_family("token-1", true, false, 4);
    void accept_family_invitation("invitation-1", true, 4);

    expect(post.mock.calls[0][1]).toEqual({
      token: "token-1",
      confirmed: true,
      accepted_rule_version: 4,
    });
    expect(post.mock.calls[1][1]).toEqual({
      confirmed: true,
      accepted_rule_version: 4,
    });
  });

  it("is left out when the family has no rule", () => {
    void join_family("token-1", false);
    void accept_family_invitation("invitation-1", false);

    expect(post.mock.calls[0][1]).toStrictEqual({
      token: "token-1",
      confirmed: false,
    });
    expect(post.mock.calls[1][1]).toStrictEqual({ confirmed: false });
  });

  it("sends the ending plans key exactly as given", () => {
    void join_family("token-1", true, false, 4, "key 1/+=");
    void accept_family_invitation("invitation-1", true, undefined, "key 1/+=");

    expect(post.mock.calls[0][1]).toStrictEqual({
      token: "token-1",
      confirmed: true,
      accepted_rule_version: 4,
      ending_plans_key: "key 1/+=",
    });
    expect(post.mock.calls[1][1]).toStrictEqual({
      confirmed: true,
      ending_plans_key: "key 1/+=",
    });
  });

  it("sends no confirmation when the page confirmed no ending plan", () => {
    void join_family("token-1", undefined);
    void join_family("token-1", undefined, false, 4);

    expect(post.mock.calls[0][1]).toStrictEqual({ token: "token-1" });
    expect(post.mock.calls[1][1]).toStrictEqual({
      token: "token-1",
      accepted_rule_version: 4,
    });
  });
});

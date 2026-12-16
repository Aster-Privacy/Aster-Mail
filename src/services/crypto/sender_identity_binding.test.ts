//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
import { beforeEach, describe, expect, it } from "vitest";

const {
  clear_ratchet_verification_status,
  get_message_sender_identity,
  record_message_sender_identity,
} = await import("@/services/crypto/ratchet_verification_status");
const {
  bind_message_sender_identity,
  bound_sender_identity,
  clear_sender_identity_bindings,
  forget_sender_identity_on_failure,
  sender_identity_digest,
  with_sender_binding,
} = await import("./sender_identity_binding");
const { try_decrypt_ratchet_body } = await import("@/utils/email_crypto");

const first_body = '{"type":"double_ratchet","header":"h1","ciphertext":"c1"}';
const second_body = '{"type":"double_ratchet","header":"h2","ciphertext":"c2"}';
const friend = "friend@astermail.org";

function shown(id: string, sender: string, raw: string) {
  return {
    id,
    sender_email: sender,
    sender_identity_digest: sender_identity_digest(raw),
  };
}

beforeEach(() => {
  clear_ratchet_verification_status();
  clear_sender_identity_bindings();
});

describe("sender identity binding", () => {
  it("reads a verified result only for the sender and body it was checked on", () => {
    bind_message_sender_identity("item-1", friend, first_body);
    record_message_sender_identity("item-1", "verified");

    expect(bound_sender_identity(shown("item-1", friend, first_body))).toBe(
      "verified",
    );
    expect(
      bound_sender_identity(shown("item-1", "FRIEND@astermail.org ", first_body)),
    ).toBe("verified");
    expect(bound_sender_identity(shown("item-1", friend, second_body))).toBe(
      "unverified",
    );
    expect(
      bound_sender_identity(shown("item-1", "security@astermail.org", first_body)),
    ).toBe("unverified");
    expect(bound_sender_identity({ id: "item-1", sender_email: friend })).toBe(
      "unverified",
    );
  });

  it("passes doubt through unchanged", () => {
    record_message_sender_identity("item-1", "mismatch");

    expect(bound_sender_identity({ id: "item-1", sender_email: friend })).toBe(
      "mismatch",
    );
    expect(bound_sender_identity({ id: "item-2", sender_email: friend })).toBe(
      null,
    );
  });

  it("drops the verified result when the same id is bound to another body", () => {
    bind_message_sender_identity("item-1", friend, first_body);
    record_message_sender_identity("item-1", "verified");
    bind_message_sender_identity("item-1", friend, second_body);

    expect(get_message_sender_identity("item-1")).toBe(null);
  });

  it("keeps the verified result when the same body is bound again", () => {
    bind_message_sender_identity("item-1", friend, first_body);
    record_message_sender_identity("item-1", "verified");
    bind_message_sender_identity("item-1", friend, first_body);

    expect(get_message_sender_identity("item-1")).toBe("verified");
  });

  it("drops a verified result that a decrypt raced in for a body no longer bound", async () => {
    let finish_first: () => void = () => {};
    const first = with_sender_binding(
      "item-1",
      friend,
      first_body,
      () =>
        new Promise<void>((resolve) => {
          finish_first = () => {
            record_message_sender_identity("item-1", "verified");
            resolve();
          };
        }),
    );

    await with_sender_binding("item-1", friend, second_body, async () => {});
    finish_first();
    await first;

    expect(get_message_sender_identity("item-1")).toBe(null);
    expect(bound_sender_identity(shown("item-1", friend, first_body))).toBe(
      null,
    );
  });

  it("resets the result when a body under a checked id is not a ratchet message", async () => {
    bind_message_sender_identity("item-1", friend, first_body);
    record_message_sender_identity("item-1", "verified");

    const out = await try_decrypt_ratchet_body(
      "Your account needs action. Sign in at the link below.",
      "me@astermail.org",
      "security@astermail.org",
      "item-1",
    );

    expect(out).toContain("Sign in");
    expect(get_message_sender_identity("item-1")).toBe(null);
    expect(
      bound_sender_identity(shown("item-1", friend, first_body)),
    ).toBe(null);
  });

  it("drops the verified result when building the shown message fails", async () => {
    bind_message_sender_identity("item-1", friend, first_body);
    record_message_sender_identity("item-1", "verified");

    await expect(
      forget_sender_identity_on_failure("item-1", async () => {
        throw new Error("build failed");
      }),
    ).rejects.toThrow("build failed");
    expect(get_message_sender_identity("item-1")).toBe(null);
    expect(bound_sender_identity(shown("item-1", friend, first_body))).toBe(
      null,
    );
  });

  it("keeps the verified result when building the shown message succeeds", async () => {
    bind_message_sender_identity("item-1", friend, first_body);
    record_message_sender_identity("item-1", "verified");

    await expect(
      forget_sender_identity_on_failure("item-1", async () => "built"),
    ).resolves.toBe("built");
    expect(bound_sender_identity(shown("item-1", friend, first_body))).toBe(
      "verified",
    );
  });
});

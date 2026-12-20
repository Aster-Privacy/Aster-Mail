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
import type { ContactFormData } from "@/types/contacts";

import { describe, it, expect, vi, beforeEach } from "vitest";

const api = vi.hoisted(() => ({
  post: vi.fn(),
  put: vi.fn(),
  delete: vi.fn(),
  get: vi.fn(),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_derived_encryption_key: () => new Uint8Array(32).fill(9),
  get_vault_from_memory: () => ({
    data_kek: btoa(String.fromCharCode(...new Uint8Array(32).fill(9))),
  }),
  get_or_create_derived_encryption_crypto_key: () =>
    crypto.subtle.importKey(
      "raw",
      new Uint8Array(32).fill(9),
      "AES-GCM",
      false,
      ["encrypt", "decrypt"],
    ),
  on_vault_cleared: () => () => undefined,
  on_vault_stored: () => () => undefined,
  get_vault_owner_id: () => "contact-owner",
  get_vault_account_epoch: () => 0,
}));

vi.mock("./client", () => ({ api_client: api }));

import { update_contact_encrypted } from "./contacts";

const PHOTO = "data:image/jpeg;base64,AAAA";

function form(avatar_url?: string): ContactFormData {
  return {
    first_name: "Photo",
    last_name: "Probe",
    emails: ["photo.probe@example.com"],
    avatar_url,
  } as ContactFormData;
}

describe("removing a contact photo", () => {
  beforeEach(() => {
    api.put.mockReset();
    api.delete.mockReset();
    api.put.mockResolvedValue({ data: { success: true } });
    api.delete.mockResolvedValue({ data: { success: true } });
  });

  it("also deletes the stored copy", async () => {
    await update_contact_encrypted("c1", form(""), { avatar_url: PHOTO });

    expect(api.delete).toHaveBeenCalledWith("/contacts/v1/c1/photo");
  });

  it("keeps the stored copy when the photo stays", async () => {
    await update_contact_encrypted("c1", form(PHOTO), { avatar_url: PHOTO });

    expect(api.delete).not.toHaveBeenCalled();
  });

  it("keeps a stored copy that the editor never showed", async () => {
    await update_contact_encrypted("c1", form(), {});

    expect(api.delete).not.toHaveBeenCalled();
  });

  it("keeps the stored copy when the save fails", async () => {
    api.put.mockResolvedValue({ error: "offline" });

    await update_contact_encrypted("c1", form(), { avatar_url: PHOTO });

    expect(api.delete).not.toHaveBeenCalled();
  });
});

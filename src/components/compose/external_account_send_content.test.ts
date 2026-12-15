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

import { prepare_external_account_send } from "./external_account_send_content";

const pasted = '<p>Hi</p><img src="data:image/png;base64,AQID">';

describe("prepare_external_account_send", () => {
  it("replaces a pasted image with a content id reference", () => {
    const result = prepare_external_account_send(pasted);

    expect(result.body).not.toContain("data:image");
    expect(result.attachments).toHaveLength(1);
    const [image] = result.attachments!;

    expect(image.is_inline).toBe(true);
    expect(image.content_type).toBe("image/png");
    expect(image.size_bytes).toBe(3);
    expect(image.data).toBe("AQID");
    expect(result.body).toContain(`cid:${image.content_id}`);
  });

  it("keeps regular attachments ahead of inline images", () => {
    const result = prepare_external_account_send(pasted, [
      {
        id: "file_1",
        name: "notes.txt",
        size: "2 B",
        size_bytes: 2,
        mime_type: "text/plain",
        data: new Uint8Array([104, 105]).buffer,
      },
    ]);

    expect(result.attachments?.map((a) => a.filename)).toEqual([
      "notes.txt",
      "inline_1.png",
    ]);
    expect(result.attachments?.[0].is_inline).toBeFalsy();
  });

  it("returns the body untouched when it has no pasted images", () => {
    const body = "<p>Only words</p>";

    expect(prepare_external_account_send(body)).toEqual({
      body,
      attachments: undefined,
    });
  });

  it("leaves a plain text body alone", () => {
    expect(prepare_external_account_send(pasted, [], true)).toEqual({
      body: pasted,
      attachments: undefined,
    });
  });
});

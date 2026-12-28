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

import { afterEach, describe, expect, it, vi } from "vitest";

import {
  detect_browser_language,
  get_display_name,
  get_language_info,
  get_native_label,
  get_supported_languages,
  is_valid_language_code,
} from "./languages";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("Indonesian language", () => {
  it("is registered with its native name and text direction", () => {
    const language = {
      code: "id",
      name: "Indonesian",
      native_name: "Bahasa Indonesia",
      direction: "ltr",
    };

    expect(get_language_info("id")).toEqual(language);
    expect(get_supported_languages()).toContainEqual(language);
    expect(get_display_name("id")).toBe("Bahasa Indonesia");
    expect(get_native_label("id")).toBe("Bahasa Indonesia");
    expect(is_valid_language_code("id")).toBe(true);
  });

  it.each(["id", "id-ID"])("detects browser locale %s", (browser_language) => {
    vi.stubGlobal("navigator", { language: browser_language });

    expect(detect_browser_language()).toBe("id");
  });
});

describe("Traditional Chinese language", () => {
  it("is registered with its native name and region", () => {
    const language = {
      code: "zh-TW",
      name: "Chinese",
      native_name: "繁體中文",
      direction: "ltr",
      region: "Traditional",
      native_region: "台灣",
    };

    expect(get_language_info("zh-TW")).toEqual(language);
    expect(get_supported_languages()).toContainEqual(language);
    expect(get_display_name("zh-TW")).toBe("繁體中文 (Traditional)");
    expect(get_native_label("zh-TW")).toBe("繁體中文 (台灣)");
    expect(is_valid_language_code("zh-TW")).toBe(true);
  });

  it.each(["zh-TW", "zh-Hant", "zh-Hant-TW", "zh-HK", "zh-MO"])(
    "detects Traditional Chinese browser locale %s",
    (browser_language) => {
      vi.stubGlobal("navigator", { language: browser_language });

      expect(detect_browser_language()).toBe("zh-TW");
    },
  );

  it.each(["zh-CN", "zh-Hans", "zh-SG", "zh"])(
    "keeps Simplified Chinese browser locale %s on zh-CN",
    (browser_language) => {
      vi.stubGlobal("navigator", { language: browser_language });

      expect(detect_browser_language()).toBe("zh-CN");
    },
  );
});

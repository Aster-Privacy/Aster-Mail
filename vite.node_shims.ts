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
import path from "path";

const shim_path = (name: string): string =>
  path.resolve(__dirname, "src/services/import/runtime", name);

export const node_shim_aliases = [
  {
    find: /^buffer$/,
    replacement: path.resolve(__dirname, "node_modules/buffer/index.js"),
  },
  { find: /^zlib$/, replacement: shim_path("zlib_shim.ts") },
  {
    find: /^string_decoder$/,
    replacement: shim_path("string_decoder_shim.ts"),
  },
];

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

import { has_tauri_runtime } from "@/lib/tauri_runtime";
import { sanitize_download_filename } from "@/lib/attachment_utils";
import { detect_platform } from "@/lib/utils";

export interface DownloadFolderStatus {
  supported: boolean;
  custom_path: string | null;
  default_path: string | null;
  custom_available: boolean;
}

export type ChooseDownloadFolderResult =
  | { kind: "chosen"; status: DownloadFolderStatus }
  | { kind: "canceled" }
  | { kind: "unwritable" }
  | { kind: "failed" };

const UNSUPPORTED: DownloadFolderStatus = {
  supported: false,
  custom_path: null,
  default_path: null,
  custom_available: false,
};

function optional_path(value: unknown): string | null | undefined {
  if (value === null || value === undefined) return null;
  if (typeof value !== "string") return undefined;

  return value.length > 0 ? value : null;
}

export function normalize_download_folder_status(
  value: unknown,
): DownloadFolderStatus | null {
  if (typeof value !== "object" || value === null) return null;

  const record = value as Record<string, unknown>;
  const custom_path = optional_path(record["custom_path"]);
  const default_path = optional_path(record["default_path"]);

  if (
    custom_path === undefined ||
    default_path === undefined ||
    typeof record["custom_available"] !== "boolean"
  ) {
    return null;
  }

  return {
    supported: true,
    custom_path,
    default_path,
    custom_available: custom_path !== null && record["custom_available"],
  };
}

export async function save_mac_attachment(
  bytes: ArrayBuffer,
  filename: string,
): Promise<boolean> {
  if (!has_tauri_runtime() || detect_platform() !== "mac") return false;
  if (!(await get_download_folder_status()).custom_available) return false;
  const name = sanitize_download_filename(filename)
    .replace(/^\.+/, "_")
    .replace(/:/g, "_");
  const encoded = new TextEncoder().encode(name);
  const { invoke } = await import("@tauri-apps/api/core");
  return invoke<boolean>("save_mac_attachment", bytes, {
    headers: { "x-aster-filename": btoa(String.fromCharCode(...encoded)) },
  });
}

export async function get_download_folder_status(): Promise<DownloadFolderStatus> {
  if (!has_tauri_runtime()) return UNSUPPORTED;

  try {
    const { invoke } = await import("@tauri-apps/api/core");

    return (
      normalize_download_folder_status(await invoke("download_folder_status")) ??
      UNSUPPORTED
    );
  } catch {
    return UNSUPPORTED;
  }
}

export async function choose_download_folder(): Promise<ChooseDownloadFolderResult> {
  if (!has_tauri_runtime()) return { kind: "failed" };

  try {
    const { invoke } = await import("@tauri-apps/api/core");
    const result = await invoke("choose_download_folder");

    if (result === null || result === undefined) return { kind: "canceled" };

    const status = normalize_download_folder_status(result);

    return status ? { kind: "chosen", status } : { kind: "failed" };
  } catch (error) {
    return error === "unwritable" ? { kind: "unwritable" } : { kind: "failed" };
  }
}

export async function reset_download_folder(): Promise<DownloadFolderStatus | null> {
  if (!has_tauri_runtime()) return null;

  try {
    const { invoke } = await import("@tauri-apps/api/core");

    return normalize_download_folder_status(await invoke("reset_download_folder"));
  } catch {
    return null;
  }
}

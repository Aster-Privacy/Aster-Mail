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
export interface ViewerErrorCodeInput {
  error: string | null;
  decrypt_failed: boolean;
  payload_unavailable: boolean;
  locked_folder_message: string;
  unavailable_message: string;
  missing_data_message: string;
}

export function viewer_error_code({
  error,
  decrypt_failed,
  payload_unavailable,
  locked_folder_message,
  unavailable_message,
  missing_data_message,
}: ViewerErrorCodeInput): string {
  if (payload_unavailable || error === unavailable_message) return "E103";
  if (decrypt_failed) return "E102";
  if (error === locked_folder_message) return "E104";
  if (error === missing_data_message) return "E105";

  return "E101";
}

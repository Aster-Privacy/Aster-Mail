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
import type { ApiResponse } from "./client";

import { get_active_translations } from "@/lib/i18n/translations";
import { SEND_VERIFICATION_REQUIRED_CODE } from "@/services/send_refusal";
import {
  block_if_sending_limited,
  sending_limited_response,
} from "@/services/sending_state";

export { SEND_VERIFICATION_REQUIRED_CODE };

export async function with_send_verification<T>(
  post: (captcha_token?: string) => Promise<ApiResponse<T>>,
): Promise<ApiResponse<T>> {
  if (block_if_sending_limited()) return sending_limited_response();

  const response = await post();

  if (response.server_code !== SEND_VERIFICATION_REQUIRED_CODE) {
    return response;
  }

  const { request_creation_token } =
    await import("@/components/auth/turnstile_widget");
  const captcha_token = await request_creation_token();

  if (!captcha_token) {
    return {
      ...response,
      error: get_active_translations().errors.send_verification_required,
    };
  }

  return post(captcha_token);
}

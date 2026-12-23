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
import type { MatchMode } from "./mail_rules";

import { api_client, type ApiResponse } from "./client";

import { user_facing_error } from "@/utils/user_facing_error";
import { get_active_translations } from "@/lib/i18n/translations";

export type ForwardingField = "from" | "to" | "subject" | "all";
export type ForwardingOperator =
  "contains" | "equals" | "starts_with" | "ends_with" | "matches_regex";

export interface ForwardingCondition {
  field: ForwardingField;
  operator: ForwardingOperator;
  value: string;
}

export interface ForwardingFilterPayload {
  match_mode: MatchMode;
  conditions: unknown[];
}

export type ForwardingScopePayload =
  { forward_all: true } | { filter: ForwardingFilterPayload };

export interface CreateForwardingRuleInput {
  name: string;
  forward_to: string[];
  scope: ForwardingScopePayload;
  keep_copy: boolean;
}

export interface UpdateForwardingRuleInput {
  name?: string;
  forward_to?: string[];
  scope?: ForwardingScopePayload;
  keep_copy?: boolean;
  removed_destinations?: string[];
}

export interface ForwardingDestinationStatus {
  address: string;
  is_internal: boolean;
  confirmed: boolean;
  confirmation_sent_at: string | null;
  send_error?: string | null;
  send_failed_at?: string | null;
}

export interface ForwardingRuleResponse {
  id: string;
  name: string;
  is_enabled: boolean;
  priority: number;
  forward_to: string[];
  keep_copy: boolean;
  conditions: ForwardingCondition[];
  conditions_readable?: boolean;
  filter?: ForwardingFilterPayload | null;
  forward_all?: boolean;
  forwarded_count: number;
  last_forwarded_at: string | null;
  created_at: string;
  updated_at: string;
  destinations?: ForwardingDestinationStatus[];
  pending_confirmation?: boolean;
  last_error_code?: string | null;
  last_error?: string | null;
  last_error_address?: string | null;
  last_failed_at?: string | null;
  failed_count?: number;
}

export interface ForwardingRulesListResponse {
  rules: ForwardingRuleResponse[];
  total: number;
}

export async function list_forwarding_rules(
  options: { skip_cache?: boolean } = {},
): Promise<ApiResponse<ForwardingRuleResponse[]>> {
  try {
    const response = await api_client.get<ForwardingRulesListResponse>(
      "/mail/v1/auto_forward",
      { skip_cache: options.skip_cache },
    );

    if (response.error) {
      return { error: response.error };
    }

    return { data: response.data?.rules ?? [] };
  } catch (err) {
    return {
      error: user_facing_error(
        err,
        get_active_translations().errors.load_failed,
      ),
    };
  }
}

function normalize_addresses(addresses: string[]): string[] {
  return addresses.map((address) => address.toLowerCase().trim());
}

export async function create_forwarding_rule(
  input: CreateForwardingRuleInput,
): Promise<ApiResponse<ForwardingRuleResponse>> {
  try {
    const response = await api_client.post<ForwardingRuleResponse>(
      "/mail/v1/auto_forward",
      {
        name: input.name,
        forward_to: normalize_addresses(input.forward_to),
        keep_copy: input.keep_copy,
        priority: 0,
        ...input.scope,
      },
    );

    return response;
  } catch (err) {
    return {
      error: user_facing_error(
        err,
        get_active_translations().common.save_failed,
      ),
    };
  }
}

export async function update_forwarding_rule(
  id: string,
  input: UpdateForwardingRuleInput,
): Promise<ApiResponse<ForwardingRuleResponse>> {
  try {
    const body: Record<string, unknown> = { id };

    if (input.name !== undefined) body.name = input.name;
    if (input.forward_to !== undefined)
      body.forward_to = normalize_addresses(input.forward_to);
    if (input.keep_copy !== undefined) body.keep_copy = input.keep_copy;
    if (input.removed_destinations !== undefined)
      body.removed_destinations = input.removed_destinations;
    if (input.scope !== undefined) Object.assign(body, input.scope);

    const response = await api_client.put<ForwardingRuleResponse>(
      "/mail/v1/auto_forward/update",
      body,
    );

    return response;
  } catch (err) {
    return {
      error: user_facing_error(
        err,
        get_active_translations().common.save_failed,
      ),
    };
  }
}

export async function toggle_forwarding_rule(
  id: string,
  is_enabled: boolean,
): Promise<ApiResponse<ForwardingRuleResponse>> {
  try {
    const response = await api_client.patch<ForwardingRuleResponse>(
      "/mail/v1/auto_forward/toggle",
      { id, is_enabled },
    );

    return response;
  } catch (err) {
    return {
      error: user_facing_error(
        err,
        get_active_translations().common.save_failed,
      ),
    };
  }
}

export async function delete_forwarding_rule(
  id: string,
): Promise<ApiResponse<{ success: boolean }>> {
  try {
    const response = await api_client.delete<{ success: boolean }>(
      `/mail/v1/auto_forward?id=${encodeURIComponent(id)}`,
    );

    return response;
  } catch (err) {
    return {
      error: user_facing_error(err, get_active_translations().errors.generic),
    };
  }
}

export async function resend_forwarding_confirmation(
  id: string,
  address: string,
): Promise<ApiResponse<{ success: boolean; address: string }>> {
  try {
    const response = await api_client.post<{
      success: boolean;
      address: string;
    }>("/mail/v1/auto_forward/resend_confirmation", { id, address });

    return response;
  } catch (err) {
    return {
      error: user_facing_error(err, get_active_translations().errors.generic),
    };
  }
}

export async function confirm_forwarding_code(
  id: string,
  address: string,
  code: string,
): Promise<ApiResponse<{ confirmed: boolean; address: string }>> {
  try {
    const response = await api_client.post<{
      confirmed: boolean;
      address: string;
    }>("/mail/v1/auto_forward/confirm_code", { id, address, code });

    return response;
  } catch (err) {
    return {
      error: user_facing_error(err, get_active_translations().errors.generic),
    };
  }
}

export async function bulk_delete_forwarding_rules(
  ids: string[],
): Promise<ApiResponse<{ success: boolean; deleted_count: number }>> {
  try {
    const response = await api_client.delete<{
      success: boolean;
      deleted_count: number;
    }>("/mail/v1/auto_forward/bulk", {
      body: JSON.stringify({ ids }),
    });

    return response;
  } catch (err) {
    return {
      error: user_facing_error(err, get_active_translations().errors.generic),
    };
  }
}

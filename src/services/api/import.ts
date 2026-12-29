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
import { api_client, type ApiResponse } from "./client";

export type ImportJobState =
  | "queued"
  | "running"
  | "paused_quota"
  | "needs_reauth"
  | "done"
  | "failed"
  | "cancelled";

export type ImportJobKind = "external_sync" | "mbox" | "eml" | "oauth_initial";

export interface ImportJobStats {
  fetched?: number;
  landed?: number;
  dedup?: number;
  failed?: number;
  quota?: number;
}

export interface ImportJobSummary {
  id: string;
  kind: ImportJobKind;
  state: ImportJobState;
  account_id: string | null;
  stats: ImportJobStats;
  last_error: string | null;
  trigger_source: string;
  created_at: string;
  updated_at: string;
  finished_at: string | null;
}

export interface ImportTaskCounts {
  pending: number;
  claimed: number;
  done: number;
  failed: number;
  dead_letter: number;
}

export interface ImportFailureBucket {
  reason_code: string;
  count: number;
}

export interface ImportFailureDetail {
  id: string;
  external_uid: number | null;
  message_id: string | null;
  folder: string | null;
  reason_code: string;
  reason_detail: string | null;
  retryable: boolean;
  created_at: string;
}

export interface ImportJobDetails {
  job: ImportJobSummary;
  task_counts: ImportTaskCounts;
  failures_by_reason: ImportFailureBucket[];
  recent_failures: ImportFailureDetail[];
}

export interface CreateJobRequest {
  kind: ImportJobKind;
  account_id?: string;
  upload_token?: string;
  folder_label_map?: Record<string, string>;
}

export interface DiscoveredFolder {
  name: string;
  delimiter: string;
  flags: string[];
  canonical: "inbox" | "sent" | "drafts" | "trash" | "spam" | "archive" | null;
}

export interface DiscoverFoldersResponse {
  folders: DiscoveredFolder[];
}

export function discover_account_folders(
  account_id: string,
): Promise<ApiResponse<DiscoverFoldersResponse>> {
  return api_client.get(`/mail/v1/external_accounts/${account_id}/folders`);
}

export interface CreateJobResponse {
  job_id: string;
}

const BASE = "/mail/v1/import";

export function create_import_job(
  req: CreateJobRequest,
): Promise<ApiResponse<CreateJobResponse>> {
  return api_client.post(`${BASE}/jobs`, req);
}

export function list_import_jobs_v2(): Promise<
  ApiResponse<ImportJobSummary[]>
> {
  return api_client.get(`${BASE}/jobs`);
}

export function get_import_job(
  job_id: string,
): Promise<ApiResponse<ImportJobDetails>> {
  return api_client.get(`${BASE}/jobs/${job_id}`);
}

export function pause_import_job(
  job_id: string,
): Promise<ApiResponse<{ ok: boolean }>> {
  return api_client.post(`${BASE}/jobs/${job_id}/pause`, {});
}

export function retry_failed_import(
  job_id: string,
): Promise<ApiResponse<{ ok: boolean }>> {
  return api_client.post(`${BASE}/jobs/${job_id}/retry-failed`, {});
}

export function trigger_account_import(
  account_id: string,
): Promise<ApiResponse<CreateJobResponse>> {
  return api_client.post(`${BASE}/accounts/${account_id}/sync`, {});
}

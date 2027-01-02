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
import type { ReauthProof, StepUpCredentials } from "@/services/api/step_up";

import { is_reauth_required, to_reauth_proof } from "@/services/api/step_up";
import { ignore_error } from "@/lib/ignore_error";

export type KeyPublishPurpose =
  | "identity_renewal"
  | "external_publish"
  | "identity_repair"
  | "protection_change";

export type KeyPublishSubmit = (
  credentials: StepUpCredentials,
) => Promise<boolean>;

export type KeyPublishPrompt = (
  purpose: KeyPublishPurpose,
  submit: KeyPublishSubmit,
) => Promise<void | "replaced">;

export type KeyPublishAttempt<T> =
  { status: "finished"; value: T } | { status: "step_up_refused" };

export type KeyPublishOutcome<T> =
  | { status: "finished"; value: T }
  | { status: "declined" }
  | { status: "no_prompt" }
  | { status: "replaced" };

export const KEY_PUBLISH_DECLINED = "KEY_PUBLISH_DECLINED";
export const KEY_PUBLISH_NO_PROMPT = "KEY_PUBLISH_NO_PROMPT";

const REJECTED_PROOF_CODES = new Set([
  "INVALID_CREDENTIALS",
  "INVALID_TWO_FACTOR_CODE",
  "TOTP_CODE_REPLAYED",
]);

let prompt_handler: KeyPublishPrompt | null = null;
const deferred_jobs = new Map<string, () => Promise<unknown>>();

function run_deferred_jobs(): void {
  const jobs = [...deferred_jobs.values()];

  deferred_jobs.clear();
  for (const job of jobs) {
    void job().catch((caught) =>
      ignore_error("services/crypto/key_publish_step_up:deferred", caught),
    );
  }
}

export function register_key_publish_prompt(
  handler: KeyPublishPrompt,
): () => void {
  prompt_handler = handler;
  if (deferred_jobs.size > 0) queueMicrotask(run_deferred_jobs);

  return () => {
    if (prompt_handler === handler) prompt_handler = null;
  };
}

export function pending_key_publish_jobs(): string[] {
  return [...deferred_jobs.keys()];
}

export function is_step_up_refusal(response: {
  code?: string;
  server_code?: string;
}): boolean {
  return [response.server_code, response.code].some(
    (code) =>
      is_reauth_required(code) || (!!code && REJECTED_PROOF_CODES.has(code)),
  );
}

function is_finished<T>(outcome: KeyPublishOutcome<T>): boolean {
  return outcome.status === "finished";
}

export async function with_key_publish_proof<T>(
  purpose: KeyPublishPurpose,
  attempt: (proof?: ReauthProof) => Promise<KeyPublishAttempt<T>>,
  defer?: { key: string; job: () => Promise<unknown> },
): Promise<KeyPublishOutcome<T>> {
  const first = await attempt();

  if (first.status === "finished") return first;

  const handler = prompt_handler;

  if (!handler) {
    if (defer) deferred_jobs.set(defer.key, defer.job);

    return { status: "no_prompt" };
  }

  let outcome: KeyPublishOutcome<T> = { status: "declined" };

  const closed = await handler(purpose, async (credentials) => {
    if (outcome.status === "finished") return true;

    const result = await attempt(to_reauth_proof(credentials));

    if (result.status === "step_up_refused") return false;
    outcome = { status: "finished", value: result.value };

    return true;
  });

  if (closed === "replaced" && !is_finished(outcome)) {
    return { status: "replaced" };
  }

  return outcome;
}

export async function send_with_protection_proof<
  R extends object,
>(send: (proof?: ReauthProof) => Promise<R>): Promise<R> {
  let refusal: R | undefined;
  const outcome = await with_key_publish_proof<R>(
    "protection_change",
    async (proof) => {
      const response = await send(proof);

      if (!is_step_up_refusal(response as { code?: string })) {
        return { status: "finished", value: response };
      }
      refusal = response;

      return { status: "step_up_refused" };
    },
  );

  return outcome.status === "finished" ? outcome.value : (refusal as R);
}

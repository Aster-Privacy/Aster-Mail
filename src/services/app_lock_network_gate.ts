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
const ALLOWED_WHILE_LOCKED = [
  "/core/v1/auth/refresh",
  "/core/v1/auth/logout",
  "/core/v1/auth/logout-all",
  "/core/v1/auth/clear-session",
  "/core/v1/auth/app-lock/",
];

const DEVICE_REMOVAL_PATTERN = /^\/core\/v1\/devices\/[A-Za-z0-9_-]{1,64}$/;
const PUSH_REMOVAL_ENDPOINT = "/sync/v1/web-push/subscribe";

let locked = false;
let lock_count = 0;
let queue_holds = 0;
let device_removals = 0;

export function set_app_network_locked(value: boolean): void {
  if (value && !locked) lock_count += 1;
  locked = value;
}

export function is_app_network_locked(): boolean {
  return locked;
}

export function hold_offline_queue(): () => void {
  let released = false;

  queue_holds += 1;
  lock_count += 1;

  return () => {
    if (released) return;
    released = true;
    queue_holds -= 1;
  };
}

export function is_offline_queue_held(): boolean {
  return locked || queue_holds > 0;
}

export function app_lock_watch(): () => boolean {
  const started_held = is_offline_queue_held();
  const started_at = lock_count;

  return () =>
    started_held || is_offline_queue_held() || lock_count !== started_at;
}

export function allow_device_removal_while_locked(): () => void {
  let released = false;

  device_removals += 1;

  return () => {
    if (released) return;
    released = true;
    device_removals -= 1;
  };
}

function is_device_removal(endpoint: string, method: string): boolean {
  if (method.toUpperCase() !== "DELETE") return false;

  return (
    endpoint === PUSH_REMOVAL_ENDPOINT || DEVICE_REMOVAL_PATTERN.test(endpoint)
  );
}

export function is_endpoint_allowed_while_locked(
  endpoint: string,
  method: string = "GET",
): boolean {
  if (device_removals > 0 && is_device_removal(endpoint, method)) return true;

  return ALLOWED_WHILE_LOCKED.some((allowed) => endpoint.startsWith(allowed));
}

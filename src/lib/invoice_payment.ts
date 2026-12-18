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
import { notify_billing_updated } from "@/lib/payment_action";
import { request_cache } from "@/services/api/request_cache";
import { open_external } from "@/utils/open_link";

const RETURN_WINDOW_MS = 30 * 60 * 1000;
const RETURN_DEBOUNCE_MS = 2000;

let pay_started_at = 0;
let last_refresh_at = 0;
let listening = false;

export function refresh_after_invoice_payment(
  now: number = Date.now(),
): boolean {
  if (pay_started_at === 0 || now - pay_started_at > RETURN_WINDOW_MS) {
    pay_started_at = 0;

    return false;
  }

  if (now - last_refresh_at < RETURN_DEBOUNCE_MS) return false;
  last_refresh_at = now;
  request_cache.invalidate("/payments/v1");
  notify_billing_updated();

  return true;
}

function handle_return(): void {
  if (document.visibilityState !== "visible") return;
  refresh_after_invoice_payment();
}

export function open_invoice_payment(url: string): void {
  pay_started_at = Date.now();
  last_refresh_at = pay_started_at;

  if (!listening && typeof window !== "undefined") {
    listening = true;
    window.addEventListener("focus", handle_return);
    document.addEventListener("visibilitychange", handle_return);
  }

  open_external(url);
}

export function reset_invoice_payment_state(): void {
  pay_started_at = 0;
  last_refresh_at = 0;
}

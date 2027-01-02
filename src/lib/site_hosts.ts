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
import {
  CALENDAR_WEB_ORIGIN,
  MAIL_WEB_ORIGIN,
  NEW_CALENDAR_WEB_ORIGIN,
  NEW_MAIL_WEB_ORIGIN,
} from "@/lib/session_handoff/session_handoff_protocol";
import { is_new_domain_live } from "@/lib/mail_domains";

const CURRENT_SITE = "astermail.org";
const NEW_SITE = "aster.me";

function page_hostname(): string {
  return typeof window === "undefined" ? "" : window.location.hostname;
}

export function is_new_site(hostname: string = page_hostname()): boolean {
  const host = hostname.toLowerCase();

  return host === NEW_SITE || host.endsWith(`.${NEW_SITE}`);
}

export function mail_web_origin(hostname: string = page_hostname()): string {
  return is_new_site(hostname) ? NEW_MAIL_WEB_ORIGIN : MAIL_WEB_ORIGIN;
}

export function calendar_web_origin(
  hostname: string = page_hostname(),
): string {
  return is_new_site(hostname) ? NEW_CALENDAR_WEB_ORIGIN : CALENDAR_WEB_ORIGIN;
}

export function marketing_url(
  path: string,
  hostname: string = page_hostname(),
): string {
  return `https://${is_new_site(hostname) ? NEW_SITE : CURRENT_SITE}${path}`;
}

export function sign_up_page_url(path: string): string {
  return is_new_domain_live()
    ? marketing_url(path, NEW_SITE)
    : marketing_url(path);
}

export function status_page_url(hostname: string = page_hostname()): string {
  return `https://status.${is_new_site(hostname) ? NEW_SITE : CURRENT_SITE}`;
}

export function help_center_url(hostname: string = page_hostname()): string {
  return is_new_site(hostname)
    ? `https://help.${NEW_SITE}`
    : `https://${CURRENT_SITE}/help`;
}

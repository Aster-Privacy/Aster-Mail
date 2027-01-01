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
import type {} from "@/lib/i18n/types";

import { LinkIcon } from "@heroicons/react/24/solid";

export function get_provider_icon(
  protocol: string,
  email: string,
  oauth_provider?: string | null,
) {
  if (protocol === "oauth_imap") {
    const p = oauth_provider ?? "";

    if (p === "google") {
      return (
        <img
          draggable={false}
          alt=""
          aria-hidden="true"
          className="w-6 h-6 object-contain"
          src="/providers/gmail_logo.svg"
        />
      );
    }
    if (p === "microsoft") {
      return (
        <img
          draggable={false}
          alt=""
          aria-hidden="true"
          className="w-6 h-6 object-contain"
          src="/providers/outlook_logo.svg"
        />
      );
    }
    if (p === "yahoo") {
      return (
        <img
          draggable={false}
          alt=""
          aria-hidden="true"
          className="w-6 h-6 object-contain"
          src="/providers/yahoo_mail_logo.svg"
        />
      );
    }
    // Fallback: infer from email domain for legacy rows
    const lower = email.toLowerCase();

    if (lower.includes("gmail") || lower.includes("google")) {
      return (
        <img
          draggable={false}
          alt=""
          aria-hidden="true"
          className="w-6 h-6 object-contain"
          src="/providers/gmail_logo.svg"
        />
      );
    }
    if (
      lower.includes("outlook") ||
      lower.includes("hotmail") ||
      lower.includes("live")
    ) {
      return (
        <img
          draggable={false}
          alt=""
          aria-hidden="true"
          className="w-6 h-6 object-contain"
          src="/providers/outlook_logo.svg"
        />
      );
    }
    if (lower.includes("yahoo")) {
      return (
        <img
          draggable={false}
          alt=""
          aria-hidden="true"
          className="w-6 h-6 object-contain"
          src="/providers/yahoo_mail_logo.svg"
        />
      );
    }
  }

  return <LinkIcon className="w-6 h-6 text-txt-muted" />;
}

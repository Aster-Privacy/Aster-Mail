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
import type {
  ImportGuidePage,
  ImportGuideText,
} from "@/components/register/import_guide";
import type { MailProvider } from "@/lib/onboarding/provider_recognition";

import {
  ArrowUpCircleIcon,
  CheckCircleIcon,
  ClipboardDocumentIcon,
  Cog6ToothIcon,
  CommandLineIcon,
  DocumentTextIcon,
  FolderOpenIcon,
  KeyIcon,
  PencilSquareIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/solid";

export const MAIL_GUIDE_TEXT: ImportGuideText = {
  step: "auth.setup_guide_step",
  next: "auth.setup_guide_next",
  known: "auth.setup_guide_skip",
  example: "auth.setup_guide_example",
};

export const MAIL_GUIDE_BRANDS: Partial<Record<MailProvider, string>> = {
  gmail: "Google",
  yahoo: "Yahoo",
  icloud: "Apple",
  proton: "Proton",
};

export const MAIL_GUIDES: Record<MailProvider, ImportGuidePage[]> = {
  gmail: [
    {
      title: "auth.setup_guide_two_title",
      body: "auth.setup_guide_two_body",
      rows: [
        { text: "auth.setup_guide_sign_in" },
        { text: "auth.setup_guide_two_select", icon: ShieldCheckIcon },
        { text: "auth.setup_guide_two_return", icon: CheckCircleIcon },
      ],
      action: {
        label: "auth.setup_guide_open",
        href: "https://myaccount.google.com/signinoptions/two-step-verification",
      },
    },
    {
      title: "auth.setup_guide_code_title",
      body: "auth.setup_guide_code_body",
      rows: [
        { text: "auth.setup_guide_sign_in" },
        { text: "auth.setup_guide_gmail_create", icon: KeyIcon },
        {
          text: "auth.setup_guide_copy",
          icon: ClipboardDocumentIcon,
          example: "abcd efgh ijkl mnop",
        },
      ],
      note: "auth.setup_guide_missing",
      action: {
        label: "auth.setup_guide_open",
        href: "https://myaccount.google.com/apppasswords",
      },
    },
  ],
  yahoo: [
    {
      title: "auth.setup_guide_code_title",
      body: "auth.setup_guide_code_body",
      rows: [
        { text: "auth.setup_guide_sign_in" },
        { text: "auth.setup_guide_yahoo_create", icon: KeyIcon },
        { text: "auth.setup_guide_yahoo_generate", icon: PencilSquareIcon },
        { text: "auth.setup_guide_copy", icon: ClipboardDocumentIcon },
      ],
      note: "auth.setup_guide_missing",
      action: {
        label: "auth.setup_guide_open",
        href: "https://login.yahoo.com/account/security",
      },
    },
  ],
  icloud: [
    {
      title: "auth.setup_guide_code_title",
      body: "auth.setup_guide_code_body",
      rows: [
        { text: "auth.setup_guide_sign_in" },
        { text: "auth.setup_guide_icloud_open", icon: KeyIcon },
        { text: "auth.setup_guide_icloud_generate", icon: PencilSquareIcon },
        {
          text: "auth.setup_guide_copy",
          icon: ClipboardDocumentIcon,
          example: "abcd-efgh-ijkl-mnop",
        },
      ],
      note: "auth.setup_guide_missing",
      action: {
        label: "auth.setup_guide_open",
        href: "https://account.apple.com",
      },
    },
  ],
  outlook: [],
  proton: [
    {
      title: "auth.setup_guide_export_title",
      body: "auth.setup_guide_export_body",
      rows: [
        { text: "auth.setup_guide_proton_get" },
        { text: "auth.setup_guide_proton_run", icon: CommandLineIcon },
        { text: "auth.setup_guide_proton_files", icon: FolderOpenIcon },
      ],
      action: {
        label: "auth.setup_guide_proton_button",
        href: "https://proton.me/support/proton-mail-export-tool",
      },
    },
  ],
  other: [
    {
      title: "auth.setup_guide_export_title",
      body: "auth.setup_guide_export_body",
      rows: [
        { text: "auth.setup_guide_other_find", icon: Cog6ToothIcon },
        { text: "auth.setup_guide_other_format", icon: DocumentTextIcon },
        { text: "auth.setup_guide_other_choose", icon: ArrowUpCircleIcon },
      ],
    },
  ],
};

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
import { useNavigate } from "react-router-dom";
import { Button } from "@aster/ui";

import { ScrollablePage } from "@/components/common/scrollable_page";
import mail_icon from "@/assets/app_icons/mail.png?inline";
import { use_i18n } from "@/lib/i18n/context";

export default function NotFoundPage() {
  const navigate = useNavigate();
  const { t } = use_i18n();

  return (
    <ScrollablePage
      as="main"
      class_name="bg-surf-secondary"
      inner_class_name="flex-col px-6 py-6 text-center"
    >
      <img
        alt={t("common.app_name")}
        className="mb-5 h-14 w-14"
        draggable={false}
        src={mail_icon}
      />
      <h1 className="text-xl font-semibold text-txt-primary">404</h1>
      <p className="mb-6 mt-2 max-w-xs text-sm text-txt-secondary">
        {t("errors.not_found")}
      </p>
      <Button
        size="md"
        variant="depth"
        onClick={() => navigate("/", { replace: true })}
      >
        {t("common.go_to_inbox")}
      </Button>
    </ScrollablePage>
  );
}

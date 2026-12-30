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
import type { ComposeToolbarState } from "@/components/compose/compose_shared";

import { KeyIcon } from "@heroicons/react/20/solid";

import { ToolbarButton } from "./shared";

import { use_i18n } from "@/lib/i18n/context";

export function PublicKeyButton({ compose }: { compose: ComposeToolbarState }) {
  const { t } = use_i18n();

  if (!compose.toggle_attach_public_key) return null;

  const is_unavailable = !compose.public_key_available;

  return (
    <ToolbarButton
      active={compose.attach_public_key}
      disabled={is_unavailable}
      pressed={!!compose.attach_public_key}
      title={
        is_unavailable
          ? t("common.no_public_key_for_address")
          : t("common.attach_public_key")
      }
      onClick={compose.toggle_attach_public_key}
    >
      <KeyIcon className="w-5 h-5" />
    </ToolbarButton>
  );
}

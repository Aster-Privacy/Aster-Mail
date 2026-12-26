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
import { useEffect, useRef, useState } from "react";

import { use_i18n } from "@/lib/i18n/context";
import {
  end_image_drag,
  inline_image_file,
  use_image_drag,
} from "@/lib/compose_image_drag";

export function InlineImageDropZone({
  add_files,
}: {
  add_files: (files: File[]) => Promise<number>;
}) {
  const { t } = use_i18n();
  const drag = use_image_drag();
  const ref = useRef<HTMLDivElement>(null);
  const [is_over, set_is_over] = useState(false);
  const visible =
    drag?.kind === "inline" && !!ref.current && drag.root.contains(ref.current);

  useEffect(() => {
    if (!drag) set_is_over(false);
  }, [drag]);

  const attach = async (event: React.DragEvent) => {
    event.preventDefault();
    event.stopPropagation();

    if (drag?.kind !== "inline") return;

    const { image, done } = drag;
    const file = inline_image_file(image);

    end_image_drag();

    if (!file || !image.isConnected) return;
    if ((await add_files([file])) === 0 || !image.isConnected) return;

    image.remove();
    done();
  };

  return (
    <div
      ref={ref}
      className={`mx-2 my-1.5 flex-shrink-0 rounded-[var(--aster-radius-item)] border border-dashed px-3 py-3 text-center text-xs ${
        is_over
          ? "border-[var(--accent-color,#3b82f6)] bg-[var(--aster-hover)] text-txt-primary"
          : "border-[var(--aster-floating-divider)] text-txt-tertiary"
      }`}
      data-testid="inline_image_drop_zone"
      hidden={!visible}
      onDragLeave={() => set_is_over(false)}
      onDragOver={(event) => {
        event.preventDefault();
        event.stopPropagation();
        set_is_over(true);
      }}
      onDrop={(event) => void attach(event)}
    >
      {t("mail.drop_to_attach")}
    </div>
  );
}

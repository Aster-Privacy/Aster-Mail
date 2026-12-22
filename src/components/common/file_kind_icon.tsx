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
import type { ComponentType, SVGProps } from "react";

import {
  CodeBracketIcon,
  FilmIcon,
  MusicalNoteIcon,
  PaperClipIcon,
  PhotoIcon,
} from "@heroicons/react/16/solid";

import {
  CHIP_KIND_COLORS,
  get_chip_kind,
  type AttachmentChipKind,
} from "@/lib/attachment_utils";

type KindIcon = ComponentType<SVGProps<SVGSVGElement>>;

type BadgeKind = "pdf" | "document" | "sheet" | "presentation" | "archive";

const KIND_ICONS: Record<Exclude<AttachmentChipKind, BadgeKind>, KindIcon> = {
  image: PhotoIcon,
  audio: MusicalNoteIcon,
  video: FilmIcon,
  code: CodeBracketIcon,
  file: PaperClipIcon,
};

const BADGES: Record<
  BadgeKind,
  { fill: string; label: string; extensions: Record<string, string> }
> = {
  pdf: { fill: "#dc3b34", label: "PDF", extensions: {} },
  document: {
    fill: "#2f6fe0",
    label: "DOC",
    extensions: { txt: "TXT", md: "MD", rtf: "RTF", odt: "ODT" },
  },
  sheet: {
    fill: "#0b8043",
    label: "XLS",
    extensions: { csv: "CSV", tsv: "TSV", ods: "ODS" },
  },
  presentation: {
    fill: "#c2590a",
    label: "PPT",
    extensions: { odp: "ODP", key: "KEY" },
  },
  archive: {
    fill: "#7d4fd6",
    label: "ZIP",
    extensions: { rar: "RAR", "7z": "7Z", gz: "GZ", tgz: "TGZ", tar: "TAR" },
  },
};

function is_badge_kind(kind: AttachmentChipKind): kind is BadgeKind {
  return kind in BADGES;
}

interface FileKindIconProps {
  content_type: string;
  filename: string;
  className?: string;
  "data-testid"?: string;
}

export function FileKindIcon({
  content_type,
  filename,
  className = "h-5 w-5",
  "data-testid": test_id,
}: FileKindIconProps): React.ReactElement {
  const kind = get_chip_kind(content_type, filename);

  if (is_badge_kind(kind)) {
    const badge = BADGES[kind];
    const extension = filename.split(".").pop()?.toLowerCase() ?? "";
    const label = badge.extensions[extension] ?? badge.label;

    return (
      <svg
        aria-hidden="true"
        className={`flex-shrink-0 ${className}`}
        data-kind={kind}
        data-testid={test_id}
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect fill={badge.fill} height="24" rx="5" width="24" />
        <text
          fill="#ffffff"
          fontFamily="inherit"
          fontSize="9.6"
          fontWeight="800"
          lengthAdjust="spacingAndGlyphs"
          textAnchor="middle"
          textLength={label.length === 2 ? 12 : 18}
          x="12"
          y="15.5"
        >
          {label}
        </text>
      </svg>
    );
  }

  const Icon = KIND_ICONS[kind];

  return (
    <Icon
      aria-hidden="true"
      className={`flex-shrink-0 ${className}`}
      data-kind={kind}
      data-testid={test_id}
      style={{ color: CHIP_KIND_COLORS[kind] }}
    />
  );
}

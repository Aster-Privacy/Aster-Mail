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
import { ProfilePictureDialogView } from "@/components/profile/profile_picture_dialog";
import { get_avatar_color } from "@/lib/avatar_color";

interface AliasPictureDialogProps {
  address: string;
  is_open: boolean;
  picture: string | null | undefined;
  has_saved_picture: boolean;
  uploading: boolean;
  on_close: () => void;
  on_upload: () => void;
  on_remove: () => void;
  on_choose_file: (file: File) => Promise<void>;
}

export function AliasPictureDialog({
  address,
  picture,
  ...props
}: AliasPictureDialogProps) {
  return (
    <ProfilePictureDialogView
      {...props}
      color={get_avatar_color(address)}
      email={address}
      error={null}
      name=""
      picture={picture ?? null}
      removing={false}
    />
  );
}

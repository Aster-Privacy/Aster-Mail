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
import { useEffect } from "react";

import { use_auth } from "@/contexts/auth/use_auth_hook";
import { resume_sent_copy_uploads } from "@/services/sent_copy_uploads";

export function SentCopyUploadHost() {
  const { user } = use_auth();
  const user_id = user?.id ?? null;

  useEffect(() => {
    if (!user_id) return;

    const resume = () => void resume_sent_copy_uploads();

    resume();
    window.addEventListener("online", resume);

    return () => window.removeEventListener("online", resume);
  }, [user_id]);

  return null;
}

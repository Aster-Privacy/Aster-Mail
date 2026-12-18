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

import { NewSendersContent } from "@/components/screener/new_senders_content";

export default function MobileNewSendersPage() {
  const navigate = useNavigate();

  return (
    <div className="flex h-full flex-col bg-[var(--bg-primary)]">
      <NewSendersContent
        compact
        on_navigate={(path) => navigate(path)}
        settings_path="/settings/screener"
      />
    </div>
  );
}

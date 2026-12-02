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
import { useCallback, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

type SearchParamsUpdate =
  | URLSearchParams
  | ((previous: URLSearchParams) => URLSearchParams);

export function use_hash_preserving_search_params(): [
  URLSearchParams,
  (update: SearchParamsUpdate, options?: { replace?: boolean }) => void,
] {
  const location = useLocation();
  const navigate = useNavigate();
  const location_ref = useRef(location);

  location_ref.current = location;

  const set_search_params = useCallback(
    (update: SearchParamsUpdate, options?: { replace?: boolean }) => {
      const current = location_ref.current;
      const previous = new URLSearchParams(current.search);
      const next = typeof update === "function" ? update(previous) : update;
      const next_search = next.toString();
      const current_search = previous.toString();

      if (next_search === current_search) return;

      navigate(
        {
          pathname: current.pathname,
          search: next_search ? `?${next_search}` : "",
          hash: current.hash,
        },
        { replace: options?.replace ?? false },
      );
    },
    [navigate],
  );

  return [new URLSearchParams(location.search), set_search_params];
}

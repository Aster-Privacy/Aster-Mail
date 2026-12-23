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
interface OwnedRow {
  mail_item_id: string;
}

const is_row_of_message = (row: OwnedRow, mail_item_id: string) =>
  typeof row?.mail_item_id === "string" &&
  row.mail_item_id.toLowerCase() === mail_item_id.toLowerCase();

export const attachment_row_key = (row: {
  id: string;
  seq_num: number;
}): string => `${row.seq_num}:${row.id}`;

export const rows_of_message = <Row extends OwnedRow>(
  rows: Row[],
  mail_item_id: string,
): Row[] =>
  Array.isArray(rows)
    ? rows
        .filter((row) => is_row_of_message(row, mail_item_id))
        .map((row) =>
          row.mail_item_id === mail_item_id ? row : { ...row, mail_item_id },
        )
    : [];

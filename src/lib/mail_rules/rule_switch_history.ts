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
interface SavedSwitch {
  enabled: boolean;
  saved_at: number;
}

export class RuleSwitchHistory {
  private saved_switches = new Map<string, SavedSwitch>();
  private clock = 0;
  private newest_list = 0;

  request_started(): number {
    this.clock += 1;

    return this.clock;
  }

  switch_saved(rule_id: string, enabled: boolean): void {
    this.clock += 1;
    this.saved_switches.set(rule_id, { enabled, saved_at: this.clock });
  }

  accept_list(started: number): boolean {
    if (started < this.newest_list) return false;
    this.newest_list = started;

    return true;
  }

  position(rule_id: string, reply: boolean, started: number): boolean {
    const saved = this.saved_switches.get(rule_id);

    return saved && saved.saved_at > started ? saved.enabled : reply;
  }
}

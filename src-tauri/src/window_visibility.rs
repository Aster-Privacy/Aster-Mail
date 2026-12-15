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

pub const WINDOW_POS_CHANGED_MESSAGE: u32 = 0x0047;
pub const WINDOW_POS_SHOW_FLAG: u32 = 0x0040;

#[derive(Debug, PartialEq, Eq)]
pub enum ShownAction {
    HideAgain,
    Refresh,
}

pub fn shown_action(unrequested_during_hidden_start: bool) -> ShownAction {
    if unrequested_during_hidden_start {
        ShownAction::HideAgain
    } else {
        ShownAction::Refresh
    }
}

pub fn became_visible(message: u32, position_flags: u32) -> bool {
    message == WINDOW_POS_CHANGED_MESSAGE && position_flags & WINDOW_POS_SHOW_FLAG != 0
}

pub fn action_for_message(
    message: u32,
    position_flags: u32,
    unrequested_during_hidden_start: bool,
) -> Option<ShownAction> {
    became_visible(message, position_flags)
        .then(|| shown_action(unrequested_during_hidden_start))
}

#[cfg(test)]
mod tests {
    use super::*;

    const WINDOW_SHOW_MESSAGE: u32 = 0x0018;
    const SW_SHOWNORMAL_POSITION_FLAGS: u32 = 0x0040 | 0x0001 | 0x0002;

    #[test]
    fn hides_a_window_shown_without_a_show_message_during_a_hidden_start() {
        assert_eq!(
            action_for_message(WINDOW_POS_CHANGED_MESSAGE, SW_SHOWNORMAL_POSITION_FLAGS, true),
            Some(ShownAction::HideAgain)
        );
    }

    #[test]
    fn refreshes_a_window_shown_on_purpose() {
        assert_eq!(
            action_for_message(WINDOW_POS_CHANGED_MESSAGE, SW_SHOWNORMAL_POSITION_FLAGS, false),
            Some(ShownAction::Refresh)
        );
    }

    #[test]
    fn ignores_moves_and_resizes_that_keep_the_window_hidden() {
        assert_eq!(action_for_message(WINDOW_POS_CHANGED_MESSAGE, 0x0001 | 0x0004, true), None);
        assert_eq!(action_for_message(WINDOW_POS_CHANGED_MESSAGE, 0x0080, true), None);
    }

    #[test]
    fn handles_each_show_once() {
        assert_eq!(action_for_message(WINDOW_SHOW_MESSAGE, 0, true), None);
        assert_eq!(action_for_message(0x0002, WINDOW_POS_SHOW_FLAG, true), None);
    }
}

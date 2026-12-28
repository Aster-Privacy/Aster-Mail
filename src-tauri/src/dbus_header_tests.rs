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
use zbus::message::{Flags, Message};
use zbus::zvariant::serialized::{Context, Data};
use zbus::zvariant::LE;

fn method_call(flags: u8, extra_code: u8, extra_type: u8) -> zbus::Result<Message> {
    let mut bytes = vec![b'l', 1, flags, 1, 0, 0, 0, 0, 1, 0, 0, 0, 40, 0, 0, 0];
    bytes.extend_from_slice(&[1, 1, b'o', 0, 2, 0, 0, 0, b'/', b'a', 0, 0, 0, 0, 0, 0]);
    bytes.extend_from_slice(&[3, 1, b's', 0, 1, 0, 0, 0, b'b', 0, 0, 0, 0, 0, 0, 0]);
    bytes.extend_from_slice(&[extra_code, 1, extra_type, 0, 7, 0, 0, 0]);
    let data = Data::new(bytes, Context::new_dbus(LE, 0));
    unsafe { Message::from_bytes(data) }
}

#[test]
fn ignores_header_fields_it_does_not_know() {
    let message = method_call(0, 200, b'u').expect("unknown field");

    assert_eq!(message.header().member().map(|m| m.as_str()), Some("b"));
}

#[test]
fn ignores_header_flags_it_does_not_know() {
    let message = method_call(0x81, 200, b'u').expect("unknown flag");

    assert_eq!(message.primary_header().flags(), Flags::NoReplyExpected);
}

#[test]
fn rejects_header_field_code_zero() {
    assert!(method_call(0, 0, b'u').is_err());
}

#[test]
fn ignores_unknown_fields_it_cannot_decode() {
    let message = method_call(0, 200, b'h').expect("unknown handle field");

    assert_eq!(message.header().member().map(|m| m.as_str()), Some("b"));
}

#[test]
fn every_locked_bus_library_version_has_the_header_fix() {
    let lock = include_str!("../Cargo.lock").replace("\r\n", "\n");
    let versions: Vec<Vec<u32>> = lock
        .split("[[package]]")
        .filter(|package| package.contains("\nname = \"zbus\"\n"))
        .filter_map(|package| package.split("version = \"").nth(1))
        .filter_map(|rest| rest.split('"').next())
        .map(|version| {
            version
                .split('.')
                .filter_map(|part| part.parse().ok())
                .collect()
        })
        .collect();

    assert!(!versions.is_empty());
    for version in versions {
        let fixed_five = version[0] == 5 && version >= vec![5, 19, 1];

        assert!(fixed_five || version >= vec![6, 9, 0], "{version:?}");
    }
}

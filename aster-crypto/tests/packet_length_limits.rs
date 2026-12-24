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

use std::alloc::{GlobalAlloc, Layout, System};
use std::sync::atomic::{AtomicUsize, Ordering};

use pgp::composed::{Deserializable, SignedPublicKey};
use pgp::packet::{Packet, PacketParser};

struct TrackingAllocator;

static CURRENT: AtomicUsize = AtomicUsize::new(0);
static PEAK: AtomicUsize = AtomicUsize::new(0);

fn grown(size: usize) {
    let now = CURRENT.fetch_add(size, Ordering::SeqCst) + size;
    PEAK.fetch_max(now, Ordering::SeqCst);
}

unsafe impl GlobalAlloc for TrackingAllocator {
    unsafe fn alloc(&self, layout: Layout) -> *mut u8 {
        grown(layout.size());
        unsafe { System.alloc(layout) }
    }

    unsafe fn alloc_zeroed(&self, layout: Layout) -> *mut u8 {
        grown(layout.size());
        unsafe { System.alloc_zeroed(layout) }
    }

    unsafe fn dealloc(&self, ptr: *mut u8, layout: Layout) {
        CURRENT.fetch_sub(layout.size(), Ordering::SeqCst);
        unsafe { System.dealloc(ptr, layout) }
    }
}

#[global_allocator]
static ALLOCATOR: TrackingAllocator = TrackingAllocator;

const HALF_GIB_PARTIAL: u8 = 0xFD;
const PEAK_LIMIT: usize = 1024 * 1024;

fn peak_during(work: impl FnOnce()) -> usize {
    let before = CURRENT.load(Ordering::SeqCst);
    PEAK.store(before, Ordering::SeqCst);
    work();
    PEAK.load(Ordering::SeqCst) - before
}

fn literal_body(data_len: usize) -> Vec<u8> {
    let mut body = vec![b'b', 0, 0, 0, 0, 0];
    body.resize(6 + data_len, 0x41);
    body
}

fn literal_len(bytes: &[u8]) -> usize {
    let packets: Vec<_> = PacketParser::new(bytes).collect();
    assert_eq!(packets.len(), 1);
    match packets.into_iter().next() {
        Some(Ok(Packet::LiteralData(data))) => data.data().len(),
        other => panic!("expected literal data, found {other:?}"),
    }
}

#[test]
fn a_declared_length_never_reserves_more_than_the_input_holds() {
    let mut first_partial = vec![0xCB, HALF_GIB_PARTIAL];
    first_partial.resize(520, 0x41);

    let mut fixed = vec![0xCB, 0xFF, 0x20, 0, 0, 0];
    fixed.resize(520, 0x41);

    let mut later_partial = vec![0xCB, 0xE9];
    later_partial.extend(literal_body(506));
    later_partial.push(HALF_GIB_PARTIAL);
    later_partial.push(0x41);

    let mut later_fixed = vec![0xCB, 0xE9];
    later_fixed.extend(literal_body(506));
    later_fixed.extend([0xFF, 0x20, 0, 0, 0, 0x41]);

    for (name, bytes) in [
        ("first partial", &first_partial),
        ("fixed", &fixed),
        ("later partial", &later_partial),
        ("later fixed", &later_fixed),
    ] {
        let peak = peak_during(|| {
            assert!(PacketParser::new(&bytes[..]).all(|packet| packet.is_err()));
        });
        assert!(peak < PEAK_LIMIT, "{name} packets reserved {peak} bytes");

        let peak = peak_during(|| {
            let keys = SignedPublicKey::from_bytes_many(std::io::Cursor::new(bytes));
            assert_eq!(keys.flatten().count(), 0);
        });
        assert!(peak < PEAK_LIMIT, "{name} keys reserved {peak} bytes");
    }

    let large = 3 * 1024 * 1024;
    let body = literal_body(large);
    let mut whole = vec![0xCB, 0xFF];
    whole.extend((body.len() as u32).to_be_bytes());
    whole.extend(&body);
    assert_eq!(literal_len(&whole), large);

    let mut chunked = vec![0xCB, 0xF4];
    chunked.extend(&body[..1 << 20]);
    chunked.push(0xF4);
    chunked.extend(&body[1 << 20..2 << 20]);
    chunked.push(0xFF);
    chunked.extend(((body.len() - (2 << 20)) as u32).to_be_bytes());
    chunked.extend(&body[2 << 20..]);
    assert_eq!(literal_len(&chunked), large);

    whole.pop();
    assert!(PacketParser::new(&whole[..]).all(|packet| packet.is_err()));
}

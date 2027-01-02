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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

import {
  SecureBuffer,
  zero_uint8_array,
  constant_time_compare,
  DEFAULT_AUTO_ZERO_TIMEOUT_MS,
} from "./secure_memory";

describe("SecureBuffer", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("creation and initialization", () => {
    it("should create buffer from Uint8Array", () => {
      const data = new Uint8Array([1, 2, 3, 4, 5]);
      const buffer = SecureBuffer.from_uint8_array(data);

      expect(buffer.get_length()).toBe(5);
      expect(buffer.is_cleared()).toBe(false);
    });

    it("should create buffer from string", () => {
      const buffer = SecureBuffer.from_string("test password");

      expect(buffer.get_length()).toBe(13);
      expect(buffer.to_string()).toBe("test password");
      expect(buffer.is_cleared()).toBe(false);
    });

    it("should create empty buffer", () => {
      const buffer = SecureBuffer.empty();

      expect(buffer.get_length()).toBe(0);
      expect(buffer.is_cleared()).toBe(false);
    });

    it("should zero source array after creating from Uint8Array", () => {
      const data = new Uint8Array([1, 2, 3, 4, 5]);

      SecureBuffer.from_uint8_array(data);

      expect(data.every((b) => b === 0)).toBe(true);
    });
  });

  describe("data access", () => {
    it("should return copy of bytes via get_bytes", () => {
      const original = new Uint8Array([10, 20, 30, 40, 50]);
      const buffer = SecureBuffer.from_uint8_array(original.slice());

      const bytes = buffer.get_bytes();

      expect(bytes).not.toBeNull();
      expect(bytes).toEqual(new Uint8Array([10, 20, 30, 40, 50]));
    });

    it("should return null from get_bytes after zeroing", () => {
      const buffer = SecureBuffer.from_string("secret");

      buffer.zero();

      expect(buffer.get_bytes()).toBeNull();
    });

    it("should return view of bytes via get_bytes_view", () => {
      const buffer = SecureBuffer.from_string("test");
      const view = buffer.get_bytes_view();

      expect(view).not.toBeNull();
      expect(view!.length).toBe(4);
    });

    it("should return null from get_bytes_view after zeroing", () => {
      const buffer = SecureBuffer.from_string("secret");

      buffer.zero();

      expect(buffer.get_bytes_view()).toBeNull();
    });

    it("should return string via to_string", () => {
      const buffer = SecureBuffer.from_string("hello world");

      expect(buffer.to_string()).toBe("hello world");
    });

    it("should return null from to_string after zeroing", () => {
      const buffer = SecureBuffer.from_string("secret");

      buffer.zero();

      expect(buffer.to_string()).toBeNull();
    });
  });

  describe("buffers above the random fill limit", () => {
    it("should wrap a large array and wipe the source", () => {
      const data = new Uint8Array(200_000).fill(0xab);
      const buffer = SecureBuffer.from_uint8_array(data);

      expect(buffer.get_length()).toBe(200_000);
      expect(data.every((b) => b === 0)).toBe(true);
    });

    it("should wrap a large string", () => {
      const buffer = SecureBuffer.from_string("a".repeat(200_000));

      expect(buffer.get_length()).toBe(200_000);
    });

    it("should wipe a large buffer on zero", () => {
      const buffer = SecureBuffer.from_uint8_array(
        new Uint8Array(200_000).fill(0xab),
      );
      const view = buffer.get_bytes_view();

      buffer.zero();

      expect(buffer.is_cleared()).toBe(true);
      expect(view?.every((b) => b === 0)).toBe(true);
    });
  });

  describe("zeroing behavior", () => {
    it("should zero buffer contents", () => {
      const data = new Uint8Array([1, 2, 3, 4, 5]);
      const buffer = SecureBuffer.from_uint8_array(data.slice());

      buffer.zero();

      expect(buffer.is_cleared()).toBe(true);
      expect(buffer.get_length()).toBe(0);
    });

    it("should call on_zero callback when zeroed", () => {
      const buffer = SecureBuffer.from_string("secret");
      const callback = vi.fn();

      buffer.on_zero(callback);
      buffer.zero();

      expect(callback).toHaveBeenCalledTimes(1);
    });

    it("should not call callback twice on double zero", () => {
      const buffer = SecureBuffer.from_string("secret");
      const callback = vi.fn();

      buffer.on_zero(callback);
      buffer.zero();
      buffer.zero();

      expect(callback).toHaveBeenCalledTimes(1);
    });

    it("should auto-zero after timeout", () => {
      const buffer = SecureBuffer.from_string("secret", 1000);

      expect(buffer.is_cleared()).toBe(false);

      vi.advanceTimersByTime(1001);

      expect(buffer.is_cleared()).toBe(true);
    });

    it("should not auto-zero if timeout is 0", () => {
      const buffer = SecureBuffer.from_string("secret", 0);

      vi.advanceTimersByTime(DEFAULT_AUTO_ZERO_TIMEOUT_MS + 1000);

      expect(buffer.is_cleared()).toBe(false);
    });
  });

  describe("timeout management", () => {
    it("should extend timeout on access", () => {
      const buffer = SecureBuffer.from_string("secret", 1000);

      vi.advanceTimersByTime(500);
      buffer.get_bytes();
      vi.advanceTimersByTime(500);

      expect(buffer.is_cleared()).toBe(false);
    });

    it("should allow manual timeout extension", () => {
      const buffer = SecureBuffer.from_string("secret", 1000);

      vi.advanceTimersByTime(900);
      buffer.extend_timeout();
      vi.advanceTimersByTime(900);

      expect(buffer.is_cleared()).toBe(false);
    });

    it("should update last access time on get_bytes", () => {
      const buffer = SecureBuffer.from_string("secret");
      const initial_access = buffer.get_last_access();

      vi.advanceTimersByTime(100);
      buffer.get_bytes();

      expect(buffer.get_last_access()).toBeGreaterThan(initial_access);
    });

    it("should allow changing auto-zero timeout", () => {
      const buffer = SecureBuffer.from_string("secret", 10000);

      buffer.set_auto_zero_timeout(100);
      vi.advanceTimersByTime(101);

      expect(buffer.is_cleared()).toBe(true);
    });
  });

  describe("cloning", () => {
    it("should create independent clone", () => {
      const buffer = SecureBuffer.from_string("secret");
      const clone = buffer.clone();

      expect(clone).not.toBeNull();
      expect(clone!.to_string()).toBe("secret");

      buffer.zero();

      expect(buffer.is_cleared()).toBe(true);
      expect(clone!.is_cleared()).toBe(false);
    });

    it("should return null when cloning zeroed buffer", () => {
      const buffer = SecureBuffer.from_string("secret");

      buffer.zero();

      expect(buffer.clone()).toBeNull();
    });

    it("should allow different timeout for clone", () => {
      const buffer = SecureBuffer.from_string("secret", 10000);
      const clone = buffer.clone(100);

      vi.advanceTimersByTime(101);

      expect(clone!.is_cleared()).toBe(true);
      expect(buffer.is_cleared()).toBe(false);
    });
  });
});

describe("zero_uint8_array", () => {
  it("should zero all bytes in array", () => {
    const array = new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8]);

    zero_uint8_array(array);

    expect(array.every((b) => b === 0)).toBe(true);
  });

  it("should handle empty array", () => {
    const array = new Uint8Array(0);

    expect(() => zero_uint8_array(array)).not.toThrow();
  });

  it("should handle large arrays", () => {
    const array = new Uint8Array(10000);

    for (let i = 0; i < array.length; i++) {
      array[i] = i % 256;
    }

    zero_uint8_array(array);

    expect(array.every((b) => b === 0)).toBe(true);
  });

  it("should wipe with a single pass and no random bytes", () => {
    const array = new Uint8Array(200_000).fill(0xab);
    const random = vi.spyOn(crypto, "getRandomValues");
    const fill = vi.spyOn(array, "fill");

    zero_uint8_array(array);

    expect(random).not.toHaveBeenCalled();
    expect(fill).toHaveBeenCalledTimes(1);
    expect(array.every((b) => b === 0)).toBe(true);
  });
});

describe("constant_time_compare", () => {
  it("should return true for identical arrays", () => {
    const a = new Uint8Array([1, 2, 3, 4, 5]);
    const b = new Uint8Array([1, 2, 3, 4, 5]);

    expect(constant_time_compare(a, b)).toBe(true);
  });

  it("should return false for different arrays", () => {
    const a = new Uint8Array([1, 2, 3, 4, 5]);
    const b = new Uint8Array([1, 2, 3, 4, 6]);

    expect(constant_time_compare(a, b)).toBe(false);
  });

  it("should return false for arrays with different lengths", () => {
    const a = new Uint8Array([1, 2, 3, 4, 5]);
    const b = new Uint8Array([1, 2, 3, 4]);

    expect(constant_time_compare(a, b)).toBe(false);
  });

  it("should return true for empty arrays", () => {
    const a = new Uint8Array(0);
    const b = new Uint8Array(0);

    expect(constant_time_compare(a, b)).toBe(true);
  });

  it("should read every byte wherever the first difference is", () => {
    const base = new Uint8Array([1, 2, 3, 4, 5]);
    const differs_first = new Uint8Array([0, 2, 3, 4, 5]);
    const differs_last = new Uint8Array([1, 2, 3, 4, 0]);
    const same = new Uint8Array(base);
    const real_uint8_array = Uint8Array;
    let reads = 0;

    const count_reads = (other: Uint8Array): number => {
      reads = 0;
      constant_time_compare(base, other);

      return reads;
    };

    vi.stubGlobal("Uint8Array", function counting_uint8_array(length: number) {
      return new Proxy(new real_uint8_array(length), {
        get(target, property) {
          if (typeof property === "string" && /^\d+$/.test(property)) {
            reads += 1;
          }

          const value = Reflect.get(target, property, target);

          return typeof value === "function" ? value.bind(target) : value;
        },
      });
    });

    try {
      expect(count_reads(differs_first)).toBe(base.length * 2);
      expect(count_reads(differs_last)).toBe(base.length * 2);
      expect(count_reads(same)).toBe(base.length * 2);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("should handle single byte arrays", () => {
    expect(
      constant_time_compare(new Uint8Array([0]), new Uint8Array([0])),
    ).toBe(true);
    expect(
      constant_time_compare(new Uint8Array([0]), new Uint8Array([1])),
    ).toBe(false);
  });

  it("should handle all zeros", () => {
    const a = new Uint8Array(100).fill(0);
    const b = new Uint8Array(100).fill(0);

    expect(constant_time_compare(a, b)).toBe(true);
  });

  it("should handle all 255s", () => {
    const a = new Uint8Array(100).fill(255);
    const b = new Uint8Array(100).fill(255);

    expect(constant_time_compare(a, b)).toBe(true);
  });
});

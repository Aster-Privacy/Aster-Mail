# Patched crates

Each folder here is an unmodified crates.io release with one targeted fix, wired in through `[patch.crates-io]` in `Cargo.toml`.

## glib-0.18.5

`VariantStrIter` passes its output pointer to `g_variant_get_child` as `&mut p` instead of `&p`, matching the fix that upstream released in glib 0.20. Tauri depends on gtk 0.18, which requires glib 0.18, so the fix is carried here. Because `cargo audit` matches advisories by crate name and version, `.cargo/audit.toml` ignores RUSTSEC-2024-0429. Remove the patch and the ignore when Tauri moves to glib 0.20 or later.

## zbus-5.19.0

Message parsing ignores header fields and header flags that it does not know, as the D-Bus specification requires, matching upstream zbus 6.9.0. Field code 0 is still an error. The Tauri plugins require zbus 5, so the change is carried here. Only `src`, `Cargo.toml`, and `LICENSE` are kept from the release. `dbus_header_tests` covers the behavior. Because `cargo audit` matches advisories by crate name and version, `.cargo/audit.toml` ignores RUSTSEC-2026-0724. Remove the ignore together with the patch. Remove the patch when those plugins move to zbus 6.9 or later.

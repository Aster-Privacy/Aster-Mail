# Patches

This directory holds the changes that `patch-package` applies to dependencies after `npm install`. Each patch is listed here with what it changes and why, so that you can review it without reading minified code.

## `openpgp+6.3.3.patch`

OpenPGP.js publishes its browser build as one minified line, so the patch file replaces that whole line and looks much larger than it is. The patch changes one function, `isSupported`, in the class that wraps the native AES-CBC implementation. Nothing else in the library differs from the published `openpgp@6.3.3` package.

### What it changes

Before the patch, OpenPGP.js decides whether to use the browser's native AES-CBC by importing a key:

```js
static isSupported(algo) {
  const { keySize } = getCipherParams(algo);
  return webCrypto
    .importKey("raw", new Uint8Array(keySize), "aes-cbc", false, ["encrypt"])
    .then(() => true, () => false);
}
```

After the patch, it imports the key and also encrypts one block with it:

```js
static isSupported(algo) {
  const { keySize } = getCipherParams(algo);
  return webCrypto
    .importKey("raw", new Uint8Array(keySize), { name: "AES-CBC" }, false, ["encrypt"])
    .then(
      (key) =>
        webCrypto
          .encrypt({ name: "AES-CBC", iv: new Uint8Array(16) }, key, new Uint8Array(16))
          .then(() => true, () => false),
      () => false,
    );
}
```

The names above are the readable ones from the OpenPGP.js source. The minified build uses short names for the same code.

### Why it exists

On some WebKit builds, which the desktop app uses on macOS and Linux, `importKey` succeeds for AES-CBC but `encrypt` then fails. OpenPGP.js treats the successful import as proof that native AES-CBC works, so key generation stops with an error when it protects a new private key. With the patch, the check runs a real encryption first. When that fails, OpenPGP.js uses its own JavaScript AES implementation, which is the fallback it already ships. Browsers where native AES-CBC works take the same path as before.

The patch doesn't change any key, cipher, mode, or message format. It changes only which of the two existing AES implementations OpenPGP.js selects.

### Verify it yourself

To confirm that the patch contains this change and nothing else, compare the two lines of the patch file. This script prints the part of each line that differs:

```sh
node -e '
const lines = require("fs").readFileSync("patches/openpgp+6.3.3.patch", "utf8").split("\n");
const before = lines.find((line) => line.startsWith("-") && !line.startsWith("---")).slice(1);
const after = lines.find((line) => line.startsWith("+") && !line.startsWith("+++")).slice(1);
let start = 0;
while (before[start] === after[start]) start += 1;
let end = 0;
while (before[before.length - 1 - end] === after[after.length - 1 - end]) end += 1;
console.log("before:", before.slice(start, before.length - end));
console.log("after: ", after.slice(start, after.length - end));
'
```

To check the starting point as well, download `openpgp@6.3.3` from the npm registry and confirm that `dist/openpgp.min.mjs` matches the line that the patch removes.

### Updating OpenPGP.js

When you bump the `openpgp` version, apply the same change to the new `dist/openpgp.min.mjs`, run `npx patch-package openpgp`, delete the old patch file, and update the file name in this document.

## `@aster+ui+0.2.2.patch`

The patch adds optional props to four views in `@aster/ui`: `show_cipher` on `EncryptionInfoDropdownView`, `address_row` on `SenderProfileCardView`, `sign_in_text`, `on_copy_sign_in`, and `copy_label` on `WorkspaceSwitcherView`, and `sign_in_text`, `on_copy_email`, `on_copy_sign_in`, and `copy_label` on `AccountMenuSheetView`. It changes `dist/index.js`, `dist/index.cjs`, and the two type declaration files. Nothing else in the package differs from the published `@aster-privacy/ui@0.2.2`.

### What it changes

The dropdown always printed the cipher line (`AES-256-GCM` with `KEM-768` or `ML-KEM-768`) under its description. With the patch, the line renders only when `show_cipher` is `true`, which stays the default, and it carries `data-testid="encryption_cipher_line"`. The app passes `show_cipher` as `true` only for content that is end-to-end encrypted, so the dropdown for files that are not in the encrypted message no longer names those ciphers.

The sender card always drew its own button for copying an outside sender's address. With the patch, when `address_row` is set, the card renders that node in the button's place, and without it the card keeps the original button. The app passes `SenderAddressCopyRow` from `src/components/profile/sender_address_copy_row.tsx`, a menu row that uses the same radius, hover color, and icon size as the other items in the card.

The account menu and the mobile account sheet showed one address. With the patch, when `sign_in_text` is set, each view shows it as a second, smaller line under the address, which the app uses for the Aster address when a Display address is set. When `on_copy_sign_in` is set, that line is a button that copies the Aster address, and without it the line is plain text. On the mobile account sheet, `on_copy_email` turns the address line into a button that copies it, as the account menu already does. `copy_label` gives each address button an accessible name that reads the address followed by the label, and each address shows in full as a tooltip.

### Updating `@aster/ui`

When a published `@aster/ui` release includes the `show_cipher`, `address_row`, `sign_in_text`, `on_copy_sign_in`, `on_copy_email`, and `copy_label` props, delete this patch file and this section. Until then, apply the same change to the new `dist` files, run `npx patch-package @aster/ui`, delete the old patch file, and update the file name in this document.

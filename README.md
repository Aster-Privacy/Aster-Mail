<p align="left">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Aster-Privacy/Aster-Mail/01a79449e4706b43cd790419736ed24bfbea95c0/public/aster_mail_logo_dark.png">
    <img alt="Aster Mail" src="https://raw.githubusercontent.com/Aster-Privacy/Aster-Mail/01a79449e4706b43cd790419736ed24bfbea95c0/public/aster_mail_logo_light.png" width="320">
  </picture>
</p>

Aster Mail is a free email service with open-source apps. You can send end-to-end encrypted email between Aster accounts without setting up your own keys.

You can sign up at [astermail.org](https://astermail.org). A phone number and recovery email are not required.

## How it works

**Between Aster accounts.** When your app uses the Double Ratchet, it encrypts the subject, message body, and attachments on your device. With compatible apps and keys, the X3DH handshake combines ML-KEM-768 with P-256 ECDH for post-quantum key exchange. Older sessions and OpenPGP delivery can use classical encryption. Signatures use classical algorithms such as Ed25519 and P-256 ECDSA.

**Outside Aster.** Your app can encrypt outgoing mail with OpenPGP when it has a usable public key for the recipient. You can export your OpenPGP keys for use with GPG or another compatible client. To let others find your public key, turn on WKD or keyserver publishing in **Settings** > **Encryption**. Both are off by default.

**What the servers can see.** Aster's servers in Germany can see sender and recipient addresses, timestamps, message sizes, and attachment sizes. They can also read incoming mail sent without end-to-end encryption. After spam filtering, Aster encrypts that mail for storage if your account has a usable public key. Otherwise, the mail can remain unencrypted. Scheduled mail to outside recipients can be readable by the server until delivery.

**Recovering older mail.** Aster keeps encrypted copies of messages and keys so you can restore mail and read it on another device. Forward secrecy for a ratchet session does not extend to copies you can still open with your recovery keys. Keep your account recovery codes private. A valid code can restore access to your encrypted mail.

## Getting started

Go to [astermail.org](https://astermail.org) to create a free account. If you would like to contribute code to Aster, see [CONTRIBUTING.md](https://github.com/Aster-Privacy/.github/blob/main/CONTRIBUTING.md) for instructions.

## Building from source

You can build Aster Mail yourself from this repository. It builds into a web bundle and a desktop app for Windows, macOS, and Linux. There is no account or API key involved, and you do not need to write a `.env` file. These are the same steps our release workflow runs.

You will need [Node.js](https://nodejs.org) 20 or later and a stable [Rust](https://rustup.rs) toolchain. On Debian or Ubuntu, the desktop build also needs a few system libraries:

```bash
sudo apt-get install libwebkit2gtk-4.1-dev libayatana-appindicator3-dev librsvg2-dev libxdo-dev libssl-dev build-essential file
```

Aster Mail shares its interface components with our other apps through [aster-ui](https://github.com/Aster-Privacy/aster-ui), so you will need to clone it next to Aster Mail and build it first. Installing will fail if it is not there:

```bash
git clone https://github.com/Aster-Privacy/aster-ui.git
git clone https://github.com/Aster-Privacy/Aster-Mail.git
cd aster-ui && npm install && npm run build
cd ../Aster-Mail && npm install --force
```

To build the web app:

```bash
npm run build
```

The build is written to `dist/`. You can serve it with any static web server.

The desktop app updates itself through GitHub Releases, so Tauri asks for a signing key even on a local build. Generate one once. It will only ever sign your own builds, and you can leave the password empty:

```bash
npm run tauri signer generate -- -w ~/.aster_updater.key
export TAURI_SIGNING_PRIVATE_KEY=$(cat ~/.aster_updater.key)
export TAURI_SIGNING_PRIVATE_KEY_PASSWORD=""
npm run tauri:build
```

Installers and binaries are written to `src-tauri/target/release/bundle/`.

The Android project in this repository is a development wrapper. The app we publish to Google Play is built from [Aster-Android](https://github.com/Aster-Privacy/Aster-Android).

## Code signing policy

Free code signing provided by [SignPath.io](https://about.signpath.io), certificate by [SignPath Foundation](https://signpath.org).

The Windows app and installers on the [Releases](https://github.com/Aster-Privacy/Aster-Mail/releases) page are built by GitHub Actions from the source code in this repository. Windows code signing is not active yet, so releases up to 1.5.10 have no Windows signature. When signing is active, files are signed as part of that build, and files built anywhere else are never signed. Updates are checked against a separate signature.

- Committers and reviewers: members of the [Aster Privacy mail team](https://github.com/orgs/Aster-Privacy/teams/mail). Every pull request from someone outside the team is reviewed by a team member before it merges.
- Approvers: the [owners of the Aster Privacy organization](https://github.com/orgs/Aster-Privacy/people?query=role%3Aowner). An approver reviews and approves each signing request.

Aster Mail connects to Aster servers to send and receive your mail. To learn what data Aster processes and how it is protected, read the [Aster privacy policy](https://astermail.org/privacy).

## Community

Join our [Discord](https://discord.gg/R4XqRUfgWZ) to share feedback, ask questions, and contribute to the privacy community. You can also find us on [X](https://x.com/AsterPrivacy) and [Reddit](https://www.reddit.com/r/AsterPrivacy).

If you have any questions or security disclosures, email us at [hello@astermail.org](mailto:hello@astermail.org) or [security@astermail.org](mailto:security@astermail.org). **Do not open a public issue for security vulnerabilities.** Read [SECURITY.md](SECURITY.md) for the full security vulnerability disclosure process.

## Contributing

We welcome contributions of all kinds. Read [CONTRIBUTING.md](https://github.com/Aster-Privacy/.github/blob/main/CONTRIBUTING.md) before opening a pull request.

By contributing to any Aster repository, you agree that your contributions will be licensed under [AGPL v3](https://www.gnu.org/licenses/agpl-3.0.en.html).

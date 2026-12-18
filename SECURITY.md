# Security Policy

## Supported versions

Security fixes are published for the **latest release** on npm (`@vorlaxen-labs/huk-js`) and the `main` branch of this repository.

| Version | Supported |
| ------- | --------- |
| Latest npm release | Yes |
| Older releases | No |

## Reporting a vulnerability

**Do not open a public GitHub issue, pull request, or discussion for a security problem.** Do not include exploit details, tokens, or stored secrets in a public place.

Report privately:

1. [GitHub private vulnerability reporting](https://github.com/vorlaxen-labs/huk-js/security/advisories/new) for this repository, or
2. Email [hello@vorlaxen.com](mailto:hello@vorlaxen.com) with the subject `huk-js security` if that form is unavailable.

Include:

- What is affected and what an attacker can do
- Steps to reproduce, with a minimal script when possible
- The package version (`npm ls @vorlaxen-labs/huk-js`) or git revision
- A suggested fix, if you have one

We aim to acknowledge reports within **5 business days** and will coordinate disclosure after a fix is available. Reporters who want credit can say so in the report. Credit is given in the GitHub Security Advisory unless you ask to stay anonymous.

## Scope

This policy covers the published package `@vorlaxen-labs/huk-js` and this repository:

- String masking, HTML escaping, and `secureRandom`
- SHA-256 hashing, UUID generation, and base64 helpers
- SSR-safe storage reads and writes
- Input checks that an application may treat as a security decision (`isEmail`, `isStrongPassword`, and the `is` module)

Out of scope:

- Authentication, authorization, and session design in an application that uses HuK.
- Treating `mask` or `escapeHtml` as a complete defense. See [Security behavior](#security-behavior).
- Defects in the host runtime (`localStorage`, Web Crypto, Node `crypto`). Report those upstream.

Normal bugs that are not security issues belong in [GitHub issues](https://github.com/vorlaxen-labs/huk-js/issues/new/choose).

## Security behavior

HuK is a utility library. The application decides what data it passes in and what it trusts on the way out.

- `escapeHtml` replaces `&`, `<`, `>`, `"`, and `'`. It is not an HTML sanitizer and does not make a string safe to place in every HTML context.
- `mask` hides characters for display. It does not encrypt, hash, or delete the original value.
- `hash` is SHA-256 of the string `data + salt`. It is not a password hashing function. Do not use it to store passwords.
- `secureRandom` uses Node `crypto.randomBytes`. Do not use `Math.random` as a substitute for it.
- `storage` talks to `localStorage` only in a browser. On the server, writes are no-ops and reads return the default you pass. Do not put secrets, tokens, or session identifiers in storage.
- `isStrongPassword` checks a character pattern. It does not rate passwords or replace a password policy in the application.

Releases are published to the npm registry over HTTPS from GitHub Actions on `main`. The git tag and GitHub Release notes are the record of what shipped.

Distribution channels for this project are HTTPS only: this GitHub repository and [npm `@vorlaxen-labs/huk-js`](https://www.npmjs.com/package/@vorlaxen-labs/huk-js).

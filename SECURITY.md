# Security Policy

## Reporting a vulnerability

**Do not open a public issue for security problems.**

Report vulnerabilities privately through GitHub:
**Security → Advisories → Report a vulnerability** on this repository
(https://github.com/riskman-consulting/irm-website/security/advisories/new).

Please include:

- a description of the issue and its impact
- steps to reproduce, or a proof of concept
- affected URL(s), page(s) or file(s)

We aim to acknowledge reports within **3 business days** and to share a remediation plan within **10 business days**.

## If a secret is committed by mistake

1. **Rotate or revoke the secret immediately.** Removing it from git is not enough; assume it is compromised.
2. Tell a repository maintainer.
3. Remove it from the code and, where needed, from git history, with a maintainer's help.

## Supported versions

Only the version currently deployed from `main` is supported.

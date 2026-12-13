# Security policy

## Report a problem

Do not open a public issue. [Report it privately](https://github.com/edgonzalezg/talo/security/advisories/new) and include:

- What an attacker could do.
- The steps to reproduce it.
- The commit or address where you saw it.

## Scope

Only the latest version of `main` receives fixes.

Talo is an interface with sample data and no backend. Its sign-in screens do not authenticate anyone, and its roles only change what the interface shows. Those are not vulnerabilities. If you build a product on Talo, enforce authentication and permissions in your own API.

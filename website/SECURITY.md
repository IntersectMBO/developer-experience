# Security verification

How to confirm that dependency security issues are addressed.

## 1. Run audits locally

CI installs the website with npm (`npm ci` against `website/package-lock.json`). `overrides` in `package.json` are what that install applies, and they are the only place the pins live now that `resolutions` is gone.

From `website/`:

```bash
cd website
npm ci
npm audit
npm run audit:ci
```

`audit:ci` exits with code 1 when high or critical findings remain.

## 2. Check GitHub Dependabot

1. Open the repo on GitHub, then Security, then Dependabot alerts.
2. Alerts fixed by the lockfile and overrides show as resolved after this branch is merged and Dependabot re-scans `main`.
3. Do not use `npm audit fix --force`. It suggests downgrading Docusaurus, which is a breaking change.

## 3. Overrides in package.json

An override stays only while an advisory needs it, and it is a range, not an exact version. An exact version stops npm from taking the next patch, so the audit fails again as soon as an advisory lands on it.

| Package | Override | Why npm cannot get there alone |
| --- | --- | --- |
| css-what | `^8.1.0` | css-select, cheerio-select and svgo ask for 6.x |
| qs | `^6.16.1` | express asks for `~6.15.1` |
| serialize-javascript | `^7.1.4` | copy-webpack-plugin and css-minimizer-webpack-plugin ask for 6.x |
| tinypool | `^2.2.0` | @docusaurus/core asks for 1.x |
| uuid | `^11.1.1` | sockjs asks for 8.x |
| websocket-driver | `^0.8.3` | sockjs asks for 0.7.x |
| image-size | `file:vendor/image-size` | Vendored 2.0.3 because npm 2.0.2 and below stay in the advisory range |

When a new advisory appears:

1. Run `npm audit fix`, without `--force`. It is enough whenever the parent range accepts the patched release.
2. If it is not enough, add a caret override and a row in this table.
3. Remove an override as soon as `npm audit` stays clean without it.

## 4. Residual finding

None. `npm audit` reports 0 vulnerabilities after the December 2026 pass. The `deepmerge` advisory listed here before (`GHSA-gcqx-w48m-w2h4`) was withdrawn on 16 November 2026.

## 5. After you change an override

```bash
cd website
npm install
npm run build
```

Commit `package.json` and `package-lock.json` together. `website/package-lock.json` is the only tracked lockfile, so the two cannot drift apart.

## 6. Node.js runtime

GitHub Actions and `.nvmrc` pin Node.js 22.23.4. That release is the floor for the HTTP/2 fixes on the 22 line (`CVE-2026-56846`, `CVE-2026-56848`, first shipped in 22.23.2) and for the 21 October 2026 security release. A bare `22` is not enough: `actions/setup-node` can still install an older 22.x.

`engines.node` is `>=22.23.4`. That floor applies to local installs. The workflow `node-version` and `.nvmrc` choose the binary CI and `nvm use` actually run.

These scan rows stay informational. They do not select the runtime:

- `website/package-lock.json` stays lockfileVersion 3.
- `website/package.json` declares no `packageManager`. CI installs with npm from `website/package-lock.json`.
- `website/vendor/image-size` keeps `engines.node` of `>=16.x`. That range belongs to the vendored package.

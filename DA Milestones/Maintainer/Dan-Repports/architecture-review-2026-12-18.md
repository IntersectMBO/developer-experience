# Architecture Review: Known Pain Points, 18 December 2026

**Repo:** [IntersectMBO/developer-experience](https://github.com/IntersectMBO/developer-experience)  
**Reviewer:** Dan Baruka  
**Date:** 2026-12-18  
**Branch under test:** `main` at `23cf802`  
**Scope:** how the site is built, how the session archive is organised, how dependencies are managed, how CI is wired, and how pull requests move through review  
**Previous reviews:** [repo-health-review-2026-08-05.md](./repo-health-review-2026-08-05.md), [repo-health-review-2026-10-13.md](./repo-health-review-2026-10-13.md)

---

## Summary

The repository is a single Docusaurus 3.10.2 site in `website/`, built with npm and deployed to GitHub Pages. The site itself is healthy: it deploys again since 11 December, and Dependabot has 0 open alerts. The problems that keep coming back are not in the pages. They come from five places where the build depends on more than the source tree.

| Pain point | Effect | Status |
| --- | --- | --- |
| 1. The build fetches data and rewrites tracked files | Dirty tree after every local build, conflicts between unrelated PRs | Fix in review ([#434](https://github.com/IntersectMBO/developer-experience/pull/434)) |
| 2. Session identity comes from folder names | Duplicate session numbers, hand-written redirects, a build that fails on macOS | Partly fixed in review ([#417](https://github.com/IntersectMBO/developer-experience/pull/417)), one new defect found |
| 3. Dependency pins that need monthly attention | The audit gate failed on `main` and stopped deploys for 9 days | Fixed ([#431](https://github.com/IntersectMBO/developer-experience/pull/431)), follow-ups in review |
| 4. CI workflows that disagree with each other | Changes that merge without a build, PRs that never get checks | Fixes in review ([#435](https://github.com/IntersectMBO/developer-experience/pull/435), [#436](https://github.com/IntersectMBO/developer-experience/pull/436)) |
| 5. Review throughput and the stale job | Contributor PRs waiting for review get marked stale | Open, needs a maintainer decision |

---

## 1. The build fetches data and rewrites tracked files

`npm run build` runs a `prebuild` step:

```
node ../scripts/fetch-github-data.js && node ../scripts/generate-sessions.js
```

The first script calls the GitHub API, without a token unless `GITHUB_TOKEN` is set, and falls back to stored values when the call fails. The second walks `website/docs/working-group/sessions/` and writes `sessions.json`. Both outputs are tracked in git: `website/src/data/githubData.json` and `website/src/data/sessions.json`.

**Effects**

- Every local build leaves modified files behind, so contributors either commit noise or learn to discard it.
- Two PRs that touch different sessions both carry a regenerated `sessions.json`, so they conflict with each other. This is what happens today between [#417](https://github.com/IntersectMBO/developer-experience/pull/417) and [#434](https://github.com/IntersectMBO/developer-experience/pull/434).
- The build output depends on the network and on API rate limits, not only on the commit.

**In review:** [#434](https://github.com/IntersectMBO/developer-experience/pull/434) stops the local build from modifying tracked files.

**Recommendation:** treat both files as build output. Generate them into an ignored path at build time, and keep a checked-in fallback only for the GitHub data, so an offline build still works.

## 2. Session identity comes from folder names

A session's number, URL and sidebar position all come from its folder name (`q2-2026/18-cardano-ai-dev-workflow`). Renaming a folder changes the public URL, so every rename needs a redirect, and those redirects are written by hand in `website/docusaurus.config.ts` (8 static entries plus a `createRedirects` map).

**Effects seen this quarter**

- Session 14 was used twice, once in q1-2026 and once in q2-2026 ([#416](https://github.com/IntersectMBO/developer-experience/issues/416)). Fixing it means renaming nine folders and 27 pages ([#417](https://github.com/IntersectMBO/developer-experience/pull/417)).
- The sessions index page `/docs/working-group/sessions/` returns 404 on the live site today. [#443](https://github.com/IntersectMBO/developer-experience/pull/443) adds it.
- **New, found while testing #417 on 18 December:** lowercasing the folder `Session-2` adds a redirect that differs from its target only by letter case. On a case-insensitive disk (default on macOS and Windows) the redirect file is the page itself, and `npm run build` fails. Linux CI does not see it. Reported on [#417](https://github.com/IntersectMBO/developer-experience/pull/417#issuecomment-7843958627).

**Recommendation:** store the session number and the permanent slug in front matter, so a folder can move without changing the URL. Add a small CI check that fails when two sessions share a number, or when two paths differ only by case.

## 3. Dependency pins that need monthly attention

Until 11 December, `website/package.json` carried 33 `overrides` pinned to exact versions. Exact pins stop npm from taking patched releases, so each new advisory needed a manual edit. When `npm run audit:ci` was added as a gate, it failed on `main`. The deploy workflow stopped between 2 and 11 December, and every PR touching `website/` went red.

**Fixed:** [#431](https://github.com/IntersectMBO/developer-experience/pull/431) cut the block to 7 ranged entries and wrote the rule in `website/SECURITY.md`. The deploy has passed since then, and Dependabot shows 0 open alerts.

**Still in review**

- [#432](https://github.com/IntersectMBO/developer-experience/pull/432) deletes the vendored `image-size` copy, 117 files, now that npm has the fixed release.
- [#433](https://github.com/IntersectMBO/developer-experience/pull/433) removes three unused packages, including the `postinstall: patch-package` hook, which has no patches to apply.
- [#438](https://github.com/IntersectMBO/developer-experience/pull/438) groups Dependabot updates. Grouping matters for majors like React 19, which Dependabot split into two PRs that could not pass alone ([#404](https://github.com/IntersectMBO/developer-experience/pull/404) supersedes them).

**Watch:** `npm audit` reports 1 moderate advisory (`semver`) on `main` today. The gate only fails on high, so nothing is blocked.

## 4. CI workflows that disagree with each other

| Workflow | Runs on | Watches |
| --- | --- | --- |
| `pr-build-website.yml` | PRs into `main` | `website/**`, lockfiles, itself |
| `deploy.yml` | pushes to `main` | `website/**`, `scripts/fetch-github-data.js`, itself |
| `codeql.yml` | PRs into `main`, pushes, weekly | everything |
| `stale.yml` | daily | issues and PRs |

**Effects**

- The PR build does not watch `scripts/`, but the build runs two of those scripts. [#440](https://github.com/IntersectMBO/developer-experience/pull/440) changes `scripts/fetch-github-data.js` and got no build. Fix in review: [#436](https://github.com/IntersectMBO/developer-experience/pull/436).
- The Node.js version was written in several places. Fix in review: [#435](https://github.com/IntersectMBO/developer-experience/pull/435) keeps it in `.nvmrc` only.
- Stacked PRs whose base is another feature branch get no checks at all, because every workflow filters on `main`. [#417](https://github.com/IntersectMBO/developer-experience/pull/417) and [#420](https://github.com/IntersectMBO/developer-experience/pull/420) have no CI result today.
- CodeQL on a PR reports only alerts in changed lines. A PR that removes an alert cannot show it as fixed; the alert closes after the next scan of `main`.

**Recommendation:** after #435 and #436, run the website build on PRs whose base is any branch, not only `main`, so stacked work is checked before it reaches `main`.

## 5. Review throughput and the stale job

20 PRs are open. One has merged since 2 December. Every PR now needs an approving review, and the stale job marks a PR after 21 days without activity, then closes it 7 days later. It does not check whether the PR is waiting on its author or on a reviewer.

**Effect:** on 13 December the stale job marked four contributor PRs that were waiting on review: [#404](https://github.com/IntersectMBO/developer-experience/pull/404), [#410](https://github.com/IntersectMBO/developer-experience/pull/410), [#417](https://github.com/IntersectMBO/developer-experience/pull/417), [#420](https://github.com/IntersectMBO/developer-experience/pull/420). Without a comment they would have closed on 20 December.

**In review:** [#437](https://github.com/IntersectMBO/developer-experience/pull/437) lets the stale job clear its state and exempts the `dependencies` label.

**Needs a maintainer decision:** either exempt PRs that have a pending review request, or agree on a review window (for example, a first review within 7 days) that keeps the stale job from deciding for us.

---

## What to do next, in order

1. Merge the CI fixes ([#435](https://github.com/IntersectMBO/developer-experience/pull/435), [#436](https://github.com/IntersectMBO/developer-experience/pull/436), [#437](https://github.com/IntersectMBO/developer-experience/pull/437)), so later PRs are checked the same way locally and in CI.
2. Merge [#434](https://github.com/IntersectMBO/developer-experience/pull/434), then regenerate `sessions.json` on [#417](https://github.com/IntersectMBO/developer-experience/pull/417).
3. Decide the stale rule for PRs waiting on review.
4. Move session numbers into front matter and add the uniqueness and case check.

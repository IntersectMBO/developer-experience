# Midpoint Status Update, 18 December 2026

**Programme:** Intersect Maintainer Retainer Program, Developer Experience  
**Author:** Dan Baruka ([@danbaruka](https://github.com/danbaruka))  
**Date:** 18 December 2026  
**Repository:** [IntersectMBO/developer-experience](https://github.com/IntersectMBO/developer-experience), `main` at `23cf802`  
**Companion document:** [architecture-review-2026-12-18.md](./architecture-review-2026-12-18.md)

---

## Where things stand

| Commitment | Status | Evidence |
| --- | --- | --- |
| Apply dependency and security updates | Done, follow-ups in review | [#431](https://github.com/IntersectMBO/developer-experience/pull/431) merged on 11 December: `overrides` 33 → 7, `npm audit` 46 → 0 findings. The Pages deploy works again after 9 days of failures. Dependabot: 0 open alerts. |
| Fix recurring issues at root cause | In review | [#437](https://github.com/IntersectMBO/developer-experience/pull/437) (stale job), [#438](https://github.com/IntersectMBO/developer-experience/pull/438) (Dependabot groups), [#439](https://github.com/IntersectMBO/developer-experience/pull/439) (action majors), [#436](https://github.com/IntersectMBO/developer-experience/pull/436) (build on script changes), [#440](https://github.com/IntersectMBO/developer-experience/pull/440) (CodeQL alerts 1 and 2) |
| Verify reproducible local-dev setup | In review | [#433](https://github.com/IntersectMBO/developer-experience/pull/433), [#434](https://github.com/IntersectMBO/developer-experience/pull/434), [#435](https://github.com/IntersectMBO/developer-experience/pull/435). Checked with Node.js 22.23.4 and npm 10.9.9, the CI versions. |
| Maintain documentation accuracy | In review | [#441](https://github.com/IntersectMBO/developer-experience/pull/441) to [#445](https://github.com/IntersectMBO/developer-experience/pull/445): contributor docs, Q1 2026 wording, 42 dead links, Yaci DevKit install |
| Support complex contributor PRs | Done this week | [#404](https://github.com/IntersectMBO/developer-experience/pull/404) and [#417](https://github.com/IntersectMBO/developer-experience/pull/417), see below |
| Review architecture for known pain points | Done | [architecture-review-2026-12-18.md](./architecture-review-2026-12-18.md) |

---

## 1. Since 11 December

- [#431](https://github.com/IntersectMBO/developer-experience/pull/431) merged. The deploy from that merge passed, and the CIP-30 wallet tutorial from [#418](https://github.com/IntersectMBO/developer-experience/pull/418) is live.
- [#432](https://github.com/IntersectMBO/developer-experience/pull/432) and [#433](https://github.com/IntersectMBO/developer-experience/pull/433) were stacked on #431 and conflicted after it merged. Both are rebased onto `main` and mergeable again. Lockfile in sync, `audit:ci`, typecheck and build pass on each.
- The first CI run on the other PRs went as expected: the eight that touch `website/` failed only at the audit step, which `main` failed at the time. They need "Update branch" to pick up #431.

## 2. Support for complex contributor PRs

Both PRs are from Ian Njuguna, were waiting on review, and had been marked stale on 13 December. The support comments below also reset the stale timer.

**[#404](https://github.com/IntersectMBO/developer-experience/pull/404), React and React DOM 19 in one change.** After #431 rewrote the lockfile, this PR no longer merged. I rebuilt it on `main` with npm 10.9.9 and published the result as `danbaruka:support/react-19`, so the author can fast-forward to it. Its diff against `main` is still only the three version ranges. Checked: no peer errors, `audit:ci` pass, typecheck pass, `npm ci` and build pass. [Comment](https://github.com/IntersectMBO/developer-experience/pull/404#issuecomment-7843957882).

**[#417](https://github.com/IntersectMBO/developer-experience/pull/417), session renumbering (54 files).** I merged the whole stack onto `main` and tested it. It merges cleanly, and session numbers are unique (1 to 23, no 5). Three findings were reported on the PR:

1. One redirect differs from its target only by letter case, so the build fails on macOS and Windows disks. With that entry removed, the build passes.
2. The PR's base is a feature branch, so no CI has run on it. The next step is to merge [#410](https://github.com/IntersectMBO/developer-experience/pull/410), then retarget #417 to `main`.
3. Expected conflict with #434 on `sessions.json`, which is a generated file.

[Comment](https://github.com/IntersectMBO/developer-experience/pull/417#issuecomment-7843958627).

## 3. Architecture review, in short

The full review is in [architecture-review-2026-12-18.md](./architecture-review-2026-12-18.md). It lists five places where the build depends on more than the source tree:

1. The build fetches data and rewrites tracked files.
2. A session's number and URL come from its folder name.
3. Dependency pins needed monthly attention (fixed by #431).
4. The CI workflows disagree on what triggers a build, and stacked PRs get no checks.
5. The stale job closes PRs that are waiting on a reviewer.

## 4. Second half

1. Get the CI and local-dev PRs reviewed and merged first: [#435](https://github.com/IntersectMBO/developer-experience/pull/435), [#436](https://github.com/IntersectMBO/developer-experience/pull/436), [#437](https://github.com/IntersectMBO/developer-experience/pull/437), [#434](https://github.com/IntersectMBO/developer-experience/pull/434).
2. Agree the merge order with Ian: #404 and #432/#433 touch the same lockfile, and #417 and #434 touch `sessions.json`.
3. Bring a proposal for the stale rule on PRs waiting for review.
4. Start on session numbers in front matter, with a CI check for duplicate numbers and case-only path collisions.
5. Confirm CodeQL alerts 1 and 2 close after #440 merges, and decide alert 3.

## Risks

- **Review capacity.** 20 PRs are open, and one has merged since 2 December. Most of the work above is done but not merged.
- **Order-dependent conflicts.** Lockfile and `sessions.json` conflicts are cheap to fix but need agreed ordering.

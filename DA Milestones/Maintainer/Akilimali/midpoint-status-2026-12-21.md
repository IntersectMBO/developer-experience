# Midpoint Status Update, 21 December 2026

**Programme:** Intersect Maintainer Retainer Program, Developer Experience  
**Author:** Akilimali Cizungu ([@Gentil-cizungu](https://github.com/Gentil-cizungu))  
**Date:** 21 December 2026  
**Repository:** [IntersectMBO/developer-experience](https://github.com/IntersectMBO/developer-experience), `main` at `89ce73d` (the reviews below were run against `23cf802`)

---

## Where things stand

| Commitment | Status | Evidence |
| --- | --- | --- |
| Maintain triage cadence and repo activity | On track | 19 first reviews on 21 December: every open PR from other contributors that was waiting for one. Each review is based on a local test. 10 of them, [#432](https://github.com/IntersectMBO/developer-experience/pull/432) to [#441](https://github.com/IntersectMBO/developer-experience/pull/441), were merged the same afternoon. See section 1. |
| Address accumulated technical debt (as needed) | In progress | The nine debt PRs [#432](https://github.com/IntersectMBO/developer-experience/pull/432) to [#440](https://github.com/IntersectMBO/developer-experience/pull/440) tested one by one and together, and all merged on 21 December. Two new findings: CI does not run the typecheck ([#449](https://github.com/IntersectMBO/developer-experience/pull/449)), and [#420](https://github.com/IntersectMBO/developer-experience/pull/420) needs a rebase. See section 2. |
| Provide midpoint status/report update | Done | This document |
| Contribution: runnable examples in the beginner guides | In review | Issue [#447](https://github.com/IntersectMBO/developer-experience/issues/447), PR [#451](https://github.com/IntersectMBO/developer-experience/pull/451). See section 3. |

---

## 1. Triage and reviews

[TRIAGE.md](../../../TRIAGE.md) asks for a first PR review within 48 hours. On 21 December most open PRs were past that target, so I reviewed the whole queue in one pass. Each PR was merged into a worktree on current `main` and checked with `npm ci`, `npm run typecheck`, `npm run audit:ci` and `npm run build` (Node.js 22.23.4, the CI version). Workflow changes were also checked with `actionlint`.

| PR | What I checked | Result | Comment |
| --- | --- | --- | --- |
| [#410](https://github.com/IntersectMBO/developer-experience/pull/410) | Folder rename, redirects | Merges cleanly, build passes, `/sesion-notes/` redirects to `/session-notes/` | [link](https://github.com/IntersectMBO/developer-experience/pull/410#issuecomment-7908737969) |
| [#420](https://github.com/IntersectMBO/developer-experience/pull/420) | Merge with `main` | Conflicts, see section 2 | [link](https://github.com/IntersectMBO/developer-experience/pull/420#issuecomment-7908747534) |
| [#441](https://github.com/IntersectMBO/developer-experience/pull/441) to [#445](https://github.com/IntersectMBO/developer-experience/pull/445) | Each PR alone, then all five with #410 | Each merges cleanly, the combined build passes. Replacement links checked by hand, the Yaci DevKit v0.12.0 archive and the MeshJS example file exist. #441 merged on 21 December. | [#441](https://github.com/IntersectMBO/developer-experience/pull/441#issuecomment-7908881413), [#442](https://github.com/IntersectMBO/developer-experience/pull/442#issuecomment-7908887694), [#443](https://github.com/IntersectMBO/developer-experience/pull/443#issuecomment-7908893592), [#444](https://github.com/IntersectMBO/developer-experience/pull/444#issuecomment-7908899610), [#445](https://github.com/IntersectMBO/developer-experience/pull/445#issuecomment-7908905153) |
| [#446](https://github.com/IntersectMBO/developer-experience/pull/446) | `@types/node` patch | All checks pass | [link](https://github.com/IntersectMBO/developer-experience/pull/446#issuecomment-7909142694) |
| [#449](https://github.com/IntersectMBO/developer-experience/pull/449) | TypeScript 7 | Build passes, typecheck fails, see section 2 | [link](https://github.com/IntersectMBO/developer-experience/pull/449#issuecomment-7909148851) |
| [#450](https://github.com/IntersectMBO/developer-experience/pull/450) | Mermaid 13 | All checks pass. The learning pathway diagram renders the same 61 nodes as on `main`, with no errors. | [link](https://github.com/IntersectMBO/developer-experience/pull/450#issuecomment-7909155013) |
| [#432](https://github.com/IntersectMBO/developer-experience/pull/432) to [#440](https://github.com/IntersectMBO/developer-experience/pull/440) | Each PR alone, then all nine together | All nine merge together. `npm ci`, typecheck, `audit:ci` and the full build (with `prebuild`) pass, and the working tree stays clean. `actionlint` passes on every workflow, and the four new action tags exist. All nine merged on 21 December. | [#432](https://github.com/IntersectMBO/developer-experience/pull/432#issuecomment-7909620582), [#433](https://github.com/IntersectMBO/developer-experience/pull/433#issuecomment-7909625942), [#434](https://github.com/IntersectMBO/developer-experience/pull/434#issuecomment-7909631974), [#435](https://github.com/IntersectMBO/developer-experience/pull/435#issuecomment-7909637835), [#436](https://github.com/IntersectMBO/developer-experience/pull/436#issuecomment-7909643483), [#437](https://github.com/IntersectMBO/developer-experience/pull/437#issuecomment-7909649267), [#438](https://github.com/IntersectMBO/developer-experience/pull/438#issuecomment-7909654558), [#439](https://github.com/IntersectMBO/developer-experience/pull/439#issuecomment-7909660390), [#440](https://github.com/IntersectMBO/developer-experience/pull/440#issuecomment-7909665889) |

Not reviewed: [#404](https://github.com/IntersectMBO/developer-experience/pull/404) and [#417](https://github.com/IntersectMBO/developer-experience/pull/417), which Dan supported on 18 December; [#448](https://github.com/IntersectMBO/developer-experience/pull/448), Dan's own reports; and [#451](https://github.com/IntersectMBO/developer-experience/pull/451), my own PR.

#410 and #420 carried the `stale` label. The review comments count as activity, so they should not be closed at the next stale run. I will check that the label is removed.

## 2. Technical debt

**CI does not run the typecheck.** Both `pr-build-website.yml` and `deploy.yml` run `npm ci`, `npm run audit:ci` and `npm run build`, but not `npm run typecheck`. Dependabot's [#449](https://github.com/IntersectMBO/developer-experience/pull/449) (TypeScript 6 → 7) shows the gap: its build passes, but `tsc` fails with `TS5102` because `baseUrl` was removed in TypeScript 7. The setting comes from `@docusaurus/tsconfig`. [#404](https://github.com/IntersectMBO/developer-experience/pull/404) fixes it by inlining those compiler options without `baseUrl`, and folds #449, #453 and #454 into one lockfile change; all three are now closed.

**[#420](https://github.com/IntersectMBO/developer-experience/pull/420) needs a rebase.** Its base, `fix/tutorial-code-samples`, is out of date since [#418](https://github.com/IntersectMBO/developer-experience/pull/418) merged. It conflicts with `main` in `cip-30-wallet-connect-mesh.md` and `website/package-lock.json`.

**TRIAGE.md still says "weekly".** [#443](https://github.com/IntersectMBO/developer-experience/pull/443) stops announcing weekly sessions, but TRIAGE.md still ties triage to weekly sessions (lines 9, 13, 60 and 94). The follow-up is open as [#456](https://github.com/IntersectMBO/developer-experience/pull/456).

**Debt PRs merged.** The nine PRs #432 to #440 each had an independent test and were known to merge together. All nine were merged on 21 December, a few hours after the reviews.

**Not started yet:** [#348](https://github.com/IntersectMBO/developer-experience/issues/348) (verify the Addresses how-to) and [#349](https://github.com/IntersectMBO/developer-experience/issues/349) (verify the Inputs and Outputs how-to). These are the pages that #451 extends, so I will take them together.

## 3. Contribution: runnable examples in the beginner guides

[#447](https://github.com/IntersectMBO/developer-experience/issues/447), opened on 18 December, proposes a "Try It in Your Browser" section in three guides. Each section embeds [GCScript Studio](https://github.com/GameChangerFinance/gcscript-studio) with a short example that runs on preprod, so a reader can try the concept without installing anything.

[#451](https://github.com/IntersectMBO/developer-experience/pull/451), opened on 21 December, implements it in six commits:

- A `GCScriptStudio` component. It builds the Studio link from the example's source in the browser, so no encoded link is copied by hand.
- Three examples: addresses, inputs and outputs, and a first payment.
- One section each in the Addresses and Inputs and Outputs how-tos and in the CIP-30 wallet tutorial.
- A fix found by reading the Studio source: the iframe now allows dialogs (`allow-modals`) and the clipboard (`clipboard-write`). Without them, Studio's confirmation dialogs were blocked, which silently refused some edits, and **Copy output** failed.

Checks: `npm ci`, typecheck and build pass, and all three examples pass validation in GCScript Studio.

Disclosure: I contribute to GameChanger Finance.

## 4. Second half

1. Keep the first review on each new PR within 48 hours, and run a weekly pass over issues and PRs.
2. Follow up on the #420 rebase with its author.
3. Open an issue for a `typecheck` step in both build workflows, then a PR once a Developer Advocate agrees.
4. Verify the Addresses and Inputs and Outputs how-tos ([#348](https://github.com/IntersectMBO/developer-experience/issues/348), [#349](https://github.com/IntersectMBO/developer-experience/issues/349)).
5. Get #451 reviewed and apply the feedback.

## Risks

- **Review capacity.** 14 PRs are open, down from 23 in the morning. Most of them have a tested review, but merging depends on maintainer time.
- **Order-dependent conflicts.** Several PRs touch the same lockfile or `sessions.json`, as noted in Dan's [midpoint update](https://github.com/IntersectMBO/developer-experience/pull/448). They need an agreed merge order.
- **Wallet testing for #451.** The two transaction examples failed in my own wallet with a missing-signature error. GameChanger confirmed that they work in their own tests. A retest with a fresh preprod wallet is pending.

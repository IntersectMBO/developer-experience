# Issue & PR Triage Cadence

This document defines how issues and pull requests in this repository are triaged, how often, and by whom. It exists so contributors know what to expect and maintainers share one consistent process.

## Cadence

| Activity | Frequency | When |
| --- | --- | --- |
| Triage new issues and PRs | Weekly | Ahead of each Developer Experience Working Group session |
| Review open PRs | Within 48 hours of submission | Rolling |
| Revisit stale items | Monthly | First week of each month |

Triage happens alongside the weekly working group sessions, so newly raised items are discussed while the group is already together.

## Triage checklist

For every new issue or PR, the triaging maintainer:

1. **Acknowledge** — leave a short comment thanking the contributor and setting expectations.
2. **Label** — apply at least one type label (`documentation`, `enhancement`, `bug`) and, where useful, a status label (`triage`, `needs-info`, `good first issue`, `help wanted`).
3. **Assess scope** — small, well-defined items can be approved on the spot; larger proposals are routed to a Developer Advocate for discussion, per the [submission process](CONTRIBUTING.md#submission-process).
4. **Assign or park** — assign an owner, or mark `help wanted` / `good first issue` for community pickup.
5. **Link work** — ensure every PR is linked back to its issue.

## Labels

| Label | Meaning |
| --- | --- |
| `triage` | New item not yet reviewed by a maintainer |
| `needs-info` | Waiting on the reporter for details; may go stale if unanswered |
| `good first issue` | Suitable for newcomers |
| `help wanted` | Maintainers would like community help here |
| `stale` | Applied automatically after prolonged inactivity (see automation below) |
| `pinned` | Exempt from stale automation |
| `dependencies` | Dependency update pull requests. Dependabot applies this. |
| `ci` | GitHub Actions updates. Dependabot applies this together with `dependencies`. |

`dependencies` and `ci` are created by [`.github/workflows/ensure-labels.yml`](.github/workflows/ensure-labels.yml) when they are missing. Dependabot cannot apply a label that does not exist.

## Response-time expectations (SLAs)

- **New issues**: first maintainer response within **1 week**.
- **New PRs**: first review within **48 hours**, as stated in `CONTRIBUTING.md`.
- **Agreed work**: PR submitted within **1 week** of scope agreement, per `CONTRIBUTING.md`.

## Stale automation

The [`stale.yml`](.github/workflows/stale.yml) workflow enforces the inactivity part of this cadence:

- **Issues** are marked `stale` after **30 days** without activity and closed **14 days** later if still inactive.
- **PRs** are marked `stale` after **21 days** without activity and closed **7 days** later if still inactive.
- Items labelled `pinned` or `Security` are never marked stale. Neither are pull requests labelled `dependencies`: Dependabot stops proposing a release once its pull request is closed.
- Any comment or update resets the clock, and the next run removes the `stale` label. `remove-stale-when-updated` is set in the workflow so that behaviour is explicit.
- One run makes up to **100** GitHub API calls. A run that reaches the limit saves its position, and the next run resumes from there. The job needs `actions: write` to clear that position afterwards. If the log says `Error delete _state`, the permission is missing and the same items are skipped every day.

#301 and #343 through #364 are the open verification set. Each one names a different page, and each one says it is part of #301. They are not duplicates. They stay labelled `pinned` until a maintainer finishes that audit. `pinned` is already exempt from this job.

#265 is still a good first issue, and it is the only open issue that already carries `stale`. A maintainer decides whether that tutorial stays open before the closer runs. The label is not that decision.

## Security scanning

Two automated scanners run on this repository, and their findings are triaged in the same weekly session as issues and PRs:

- **Dependabot** (`.github/dependabot.yml`) — checks npm dependencies in `website/` and the GitHub Actions used by the workflows, weekly on Mondays. Alerts and update PRs appear under **Security → Dependabot** and as `dependencies`-labelled PRs.
- **CodeQL** (`.github/workflows/codeql.yml`) — static analysis (SAST) of the JavaScript/TypeScript sources and, via the `actions` language, of the workflow files under `.github/workflows/`, on every push and pull request to `main`, plus a weekly scheduled run on Mondays. Results appear under **Security → Code scanning**.

Items labelled `Security` are never marked stale (see automation above), so a scanning alert stays visible until a maintainer closes it as fixed or dismissed with a reason.

### Dependency advisory gate

`pr-build-website.yml` and `deploy.yml` both run `npm run audit:ci` (`npm audit --omit=dev --audit-level=high`) after installing dependencies:

- **High and critical** advisories fail the PR build and block the deploy.
- **Moderate and low** findings are reported but do not gate, because a gate that reddens on findings nobody can fix gets bypassed.
- `--omit=dev` keeps advisories that only affect build-time tooling out of the release gate. `npm run audit` still reports the full tree locally.

### Dismissing a scanning alert

Only a maintainer (a triager listed under [Roles](#roles) with write access) may dismiss an alert, whether it comes from CodeQL or from Dependabot. Contributors can propose a dismissal in a comment, but the dismissal itself is a maintainer action.

A dependency advisory dismissal has one extra requirement: the comment names the condition that reopens it, which is a patched release or a new call path into the vulnerable code. An advisory with no patched release is dismissed as `won't fix` only when the vulnerable path is not reachable from contributor or visitor input; if something in the repo feeds untrusted input into it, the alert stays open and the fix is real work.

Acceptable dismissal reasons — use the matching GitHub reason code:

| Reason code | When it applies |
| --- | --- |
| `false positive` | The flagged pattern cannot occur as written — e.g. the value CodeQL tracks is a constant, or the sink is unreachable in this code. The dismissal comment must say why. |
| `won't fix` | The finding is real but the risk is accepted — e.g. a low-severity pattern in a build script that never handles untrusted input. The comment must record the reasoning and who accepted the risk. |
| `used in tests` | The flagged code exists only in test fixtures or test helpers and never ships or runs against real input. |

Not acceptable: dismissing an alert because fixing it is inconvenient, because the deadline is close, or without a comment explaining the case. If none of the three reason codes honestly fits, the alert stays open and gets fixed. Dismissals are revisited in the monthly stale-item review; a dismissal whose reasoning no longer holds is reopened.

## Roles

- **Triagers**: Developer Advocates and the repository maintainers listed in [CODEOWNERS](CODEOWNERS).
- **Escalation**: Scope or priority disagreements are resolved in the weekly working-group session.

---

Thank you for helping make Cardano more accessible to developers worldwide! 🚀

*For questions about contributing, first become a member at [Intersect](https://www.intersectmbo.org/) and register at [members.intersectmbo.org](https://members.intersectmbo.org/registration) to get voting rights and access to our Discord community's #developer-experience channel. See our [Intersect Membership Guide](website/docs/intersect-membership-guide.md) for all membership benefits.*

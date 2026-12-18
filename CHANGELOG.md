# Developer Experience Working Group Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

October 28 to December 18, 2026. Merged on `main` only; work still in review is listed in the maintainer reports.

### Added

* Builder-first landing page, with a new top bar, phone menu, footer and sessions section ([7b7a741](https://github.com/IntersectMBO/developer-experience/commit/7b7a741), [f6bf40e](https://github.com/IntersectMBO/developer-experience/commit/f6bf40e), [76fd691](https://github.com/IntersectMBO/developer-experience/commit/76fd691), [e94a32c](https://github.com/IntersectMBO/developer-experience/commit/e94a32c))
* Session index generated from the session folders ([1f85764](https://github.com/IntersectMBO/developer-experience/commit/1f85764))
* Tutorial: connect a CIP-30 wallet and send a first payment on preview ([997325a](https://github.com/IntersectMBO/developer-experience/commit/997325a), [73e5378](https://github.com/IntersectMBO/developer-experience/commit/73e5378))
* Notable contributors page ([0b4a4ba](https://github.com/IntersectMBO/developer-experience/commit/0b4a4ba))
* Flat sidebar rows that mark the open page ([02f1c0a](https://github.com/IntersectMBO/developer-experience/commit/02f1c0a))
* Build fails on high-severity dependency advisories ([5a45aa5](https://github.com/IntersectMBO/developer-experience/commit/5a45aa5))
* Architecture review and midpoint status update, December 2026 ([#448](https://github.com/IntersectMBO/developer-experience/pull/448))

### Changed

* Contributors and CI pinned to Node.js 22.23.4 ([4d00538](https://github.com/IntersectMBO/developer-experience/commit/4d00538), [973e54e](https://github.com/IntersectMBO/developer-experience/commit/973e54e), [b543bdc](https://github.com/IntersectMBO/developer-experience/commit/b543bdc), [1040484](https://github.com/IntersectMBO/developer-experience/commit/1040484))
* `website/` uses npm only; the duplicate lockfiles are gone ([65a3cdf](https://github.com/IntersectMBO/developer-experience/commit/65a3cdf))
* CodeQL also scans the GitHub Actions workflows, with the security-extended suite ([9d4f1eb](https://github.com/IntersectMBO/developer-experience/commit/9d4f1eb), [1113aea](https://github.com/IntersectMBO/developer-experience/commit/1113aea))
* Stale job sees the whole open backlog ([973801b](https://github.com/IntersectMBO/developer-experience/commit/973801b))
* Dependency overrides cut from 33 exact pins to 7 ranges, so patched releases install on their own ([#431](https://github.com/IntersectMBO/developer-experience/pull/431))

### Fixed

* All open npm audit findings and Dependabot alerts cleared; the Pages deploy works again after failing from 2 to 11 December ([#431](https://github.com/IntersectMBO/developer-experience/pull/431))
* November dependency advisories ([3fbbd47](https://github.com/IntersectMBO/developer-experience/commit/3fbbd47), [707e701](https://github.com/IntersectMBO/developer-experience/commit/707e701), [c49b965](https://github.com/IntersectMBO/developer-experience/commit/c49b965), [bce53c1](https://github.com/IntersectMBO/developer-experience/commit/bce53c1), [5e7d6d5](https://github.com/IntersectMBO/developer-experience/commit/5e7d6d5), [8e3e24c](https://github.com/IntersectMBO/developer-experience/commit/8e3e24c))
* Footer logo and social card URLs ([cd91949](https://github.com/IntersectMBO/developer-experience/commit/cd91949), [028400a](https://github.com/IntersectMBO/developer-experience/commit/028400a))
* Discord server invites removed, third-party Discord links fixed ([5d5b829](https://github.com/IntersectMBO/developer-experience/commit/5d5b829), [0dd3138](https://github.com/IntersectMBO/developer-experience/commit/0dd3138))
* Homepage keeps a card in section 04 when the series is paused ([a8ee56b](https://github.com/IntersectMBO/developer-experience/commit/a8ee56b))
* Changelog script calls git without a shell, closing CodeQL alert 4 ([b827e60](https://github.com/IntersectMBO/developer-experience/commit/b827e60))

### Documentation

* Brand colour roles and design baseline corrected ([e48c8b7](https://github.com/IntersectMBO/developer-experience/commit/e48c8b7), [116dba5](https://github.com/IntersectMBO/developer-experience/commit/116dba5), [7e810b5](https://github.com/IntersectMBO/developer-experience/commit/7e810b5))
* Triage guide describes the advisory gate ([ea2035e](https://github.com/IntersectMBO/developer-experience/commit/ea2035e))
* Override rule and the December pass recorded in `website/SECURITY.md` ([23cf802](https://github.com/IntersectMBO/developer-experience/commit/23cf802))
* Local devnet guide linked from Getting Started ([4ff15d1](https://github.com/IntersectMBO/developer-experience/commit/4ff15d1))
* Maintainer progress reports for November ([0a19246](https://github.com/IntersectMBO/developer-experience/commit/0a19246), [5062272](https://github.com/IntersectMBO/developer-experience/commit/5062272))

### Chore

* Dependabot labels recreated when missing ([41082eb](https://github.com/IntersectMBO/developer-experience/commit/41082eb))

## [2.4.0] - 2026-10-28

July-October 2026.

### Added

* Session 22: AI-ready Cardano repositories (notes, resources, recordings stub) ([5a9076e](https://github.com/IntersectMBO/developer-experience/commit/5a9076e), [6d81078](https://github.com/IntersectMBO/developer-experience/commit/6d81078))
* Brand kit page and footer link ([6afd3c3](https://github.com/IntersectMBO/developer-experience/commit/6afd3c3))
* Design-token baseline in the site CSS ([c5cc6a3](https://github.com/IntersectMBO/developer-experience/commit/c5cc6a3))
* CodeQL workflow for the website sources ([811083f](https://github.com/IntersectMBO/developer-experience/commit/811083f))
* Pull-request build gate for website changes ([d170bac](https://github.com/IntersectMBO/developer-experience/commit/d170bac))
* October 2026 repository health snapshot ([7eaf6ab](https://github.com/IntersectMBO/developer-experience/commit/7eaf6ab))

### Changed

* DevEx Sessions button restored for the biweekly Thursday call ([d71295e](https://github.com/IntersectMBO/developer-experience/commit/d71295e))
* Website builds and the contributor pin use Node.js 22 ([cc59562](https://github.com/IntersectMBO/developer-experience/commit/cc59562), [82fedb7](https://github.com/IntersectMBO/developer-experience/commit/82fedb7))
* Poppins loaded from our own origin ([6e6598c](https://github.com/IntersectMBO/developer-experience/commit/6e6598c))
* Homepage canonical URL, community metrics freshness, card hover, and sidebar category click target ([55bcd5b](https://github.com/IntersectMBO/developer-experience/commit/55bcd5b), [e246d73](https://github.com/IntersectMBO/developer-experience/commit/e246d73), [7569402](https://github.com/IntersectMBO/developer-experience/commit/7569402), [9b049fb](https://github.com/IntersectMBO/developer-experience/commit/9b049fb))
* Pages deploy is one workflow, with path filters and a timeout ([c77c83d](https://github.com/IntersectMBO/developer-experience/commit/c77c83d), [8064e94](https://github.com/IntersectMBO/developer-experience/commit/8064e94))

### Fixed

* Dependabot and npm audit pins, including the vendored image-size patch ([94a61f1](https://github.com/IntersectMBO/developer-experience/commit/94a61f1), [97e084e](https://github.com/IntersectMBO/developer-experience/commit/97e084e), [f449259](https://github.com/IntersectMBO/developer-experience/commit/f449259))
* Docs feedback widget and Google Apps Script channel removed ([2d47f3a](https://github.com/IntersectMBO/developer-experience/commit/2d47f3a), [1050df3](https://github.com/IntersectMBO/developer-experience/commit/1050df3))
* Broken session and docs links, including the Session 15 file URL ([6894f13](https://github.com/IntersectMBO/developer-experience/commit/6894f13), [0591dd0](https://github.com/IntersectMBO/developer-experience/commit/0591dd0))
* Contributor counts skip bots and AI agents ([18547e9](https://github.com/IntersectMBO/developer-experience/commit/18547e9))

### Documentation

* Q4 2026 maintainer progress report ([c09b39c](https://github.com/IntersectMBO/developer-experience/commit/c09b39c))

### Chore

* Changelog tag check no longer installs dependencies at the repo root ([830711a](https://github.com/IntersectMBO/developer-experience/commit/830711a))

## [2.3.0] - 2026-06-04

Q2 2026 (Apr–Jun): application development focus — SDK/off-chain architecture, dApp design, wallet integration, default dev environment, and Cardano MCP server.

### Added

* Initial Q2 2026 Working Group session plan and index (Sessions 14–18) ([8c88b3d](https://github.com/IntersectMBO/developer-experience/commit/8c88b3d))
* Session 14: Offchain and SDK repository walkthrough (notes, recording, resources) ([fe1d93c](https://github.com/IntersectMBO/developer-experience/commit/fe1d93c))
* Session 15: dApp Architecture from Wallet to Backend (notes, recording, resources, YouTube embed) ([a7f061d](https://github.com/IntersectMBO/developer-experience/commit/a7f061d), [4cbda6c](https://github.com/IntersectMBO/developer-experience/commit/4cbda6c))
* Session 16: UI ↔ Smart Contracts — wallets, tx building, and submission (notes, recording, resources) ([bd7b0dd](https://github.com/IntersectMBO/developer-experience/commit/bd7b0dd), [c5d9fd6](https://github.com/IntersectMBO/developer-experience/commit/c5d9fd6))
* Session 17: Default Developer Environment for Cardano (notes, recording, resources) ([7c2bf13](https://github.com/IntersectMBO/developer-experience/commit/7c2bf13))
* Session 18: Using AI in Your Cardano Dev Workflow (notes, recording, resources) ([5e462af](https://github.com/IntersectMBO/developer-experience/commit/5e462af))
* Session 19: Building a Production-Grade MCP Server for Cardano (notes, recording, resources, blog post) ([bceaaa0](https://github.com/IntersectMBO/developer-experience/commit/bceaaa0), [5708829](https://github.com/IntersectMBO/developer-experience/commit/5708829))
* Session 20: One API Call to Understand Cardano (notes, recording page, resources) ([309d192](https://github.com/IntersectMBO/developer-experience/commit/309d192))
* Session 21: Building a Production Cardano SDK from Validators to dApp (notes, recording, resources) ([97ac0b6](https://github.com/IntersectMBO/developer-experience/commit/97ac0b6))
* Advanced guide: Setup a Local Cardano Devnet with Yaci DevKit ([9c269d6](https://github.com/IntersectMBO/developer-experience/commit/9c269d6))
* Guide: Blaze SDK + Yaci Store integration ([e1db998](https://github.com/IntersectMBO/developer-experience/commit/e1db998))
* Tutorial: Cardano node emulator ([3b85b2d](https://github.com/IntersectMBO/developer-experience/commit/3b85b2d))
* Q2 2026 milestone docs: developer experience pain points and solutions; language-inclusive onboarding guide

### Changed

* Update Q2 2026 evening DevEx session time and meet link ([cfbc989](https://github.com/IntersectMBO/developer-experience/commit/cfbc989))
* Enhance advanced README with Yaci DevKit and default developer environment session links ([5cd2f2d](https://github.com/IntersectMBO/developer-experience/commit/5cd2f2d), [7c2bf13](https://github.com/IntersectMBO/developer-experience/commit/7c2bf13))
* Add Yaci Store to indexing solutions in dApp architecture session notes ([2f0d79f](https://github.com/IntersectMBO/developer-experience/commit/2f0d79f))

### Fixed

* Resolve Dependabot security alerts (serialize-javascript, undici, svgo, minimatch, dompurify) ([8cf8312](https://github.com/IntersectMBO/developer-experience/commit/8cf8312))
* Move DevEx Sessions floating button further left on desktop to avoid jump-to-top overlap ([9ed58c1](https://github.com/IntersectMBO/developer-experience/commit/9ed58c1))

### Documentation

* Session 12 Cardano Developer Pathway: interactive Mermaid diagram with fullscreen and zoom controls ([5e9414c](https://github.com/IntersectMBO/developer-experience/commit/5e9414c), [b6bac04](https://github.com/IntersectMBO/developer-experience/commit/b6bac04))
* Open Clinic #2 session materials ([01e8270](https://github.com/IntersectMBO/developer-experience/commit/01e8270))
* Session 7 Contributing to Intersect recording and content updates ([59214e8](https://github.com/IntersectMBO/developer-experience/commit/59214e8), [36edb4a](https://github.com/IntersectMBO/developer-experience/commit/36edb4a))

### Chore

* Upgrade Docusaurus packages to 3.10.0 ([8c88b3d](https://github.com/IntersectMBO/developer-experience/commit/8c88b3d))
* Bump GitHub Actions: configure-pages 6, deploy-pages 5 ([452f577](https://github.com/IntersectMBO/developer-experience/commit/452f577), [b2f0b6e](https://github.com/IntersectMBO/developer-experience/commit/b2f0b6e))
* Update website dependencies (TypeScript 6, mermaid 11.14, @types/node, dotenv) ([c74587e](https://github.com/IntersectMBO/developer-experience/commit/c74587e))

## [2.2.2] - 2026-03-05

### Added

* Add Q1 2026 Working Group Session 13 documentation for Smart Contracts & Languages, including recording and notes ([39675c9](https://github.com/danbaruka/developer-experience/commit/39675c9))
* Add recordings and detailed session notes for the Wallet Integration session ([bb7ff45](https://github.com/danbaruka/developer-experience/commit/bb7ff45))
* Add Wallet Integration session resources and category file ([0a17c2b](https://github.com/danbaruka/developer-experience/commit/0a17c2b))
* Add recordings and detailed session notes for the Wallet Integration session ([db9655c](https://github.com/danbaruka/developer-experience/commit/db9655c))
* Update Docusaurus configuration and dependencies ([e1378a1](https://github.com/danbaruka/developer-experience/commit/e1378a1))
* Add documentation search functionality with dark mode support ([2cd549b](https://github.com/danbaruka/developer-experience/commit/2cd549b))

### Fixed

* rename floating button label from Meetup to DevEx Sessions (#171) ([dad2d7a](https://github.com/danbaruka/developer-experience/commit/dad2d7a))
* ensure qs resolves to 6.14.2 in yarn.lock (#31) ([19e1a57](https://github.com/danbaruka/developer-experience/commit/19e1a57))
* update package-lock.json to node-forge 1.3.2 ([2aefc36](https://github.com/danbaruka/developer-experience/commit/2aefc36))
* add dependency overrides for Dependabot alerts ([1bcef56](https://github.com/danbaruka/developer-experience/commit/1bcef56))
* Corrected quarter links, readme context, and session labels ([2cf2d7c](https://github.com/danbaruka/developer-experience/commit/2cf2d7c))

### Documentation

* add Session-2 structure and content ([3b20fe5](https://github.com/danbaruka/developer-experience/commit/3b20fe5))
* add Session-1 structure and content ([654f590](https://github.com/danbaruka/developer-experience/commit/654f590))
* remove obsolete wallet-integration readmes ([2032eb1](https://github.com/danbaruka/developer-experience/commit/2032eb1))
* update Maintainer Retainer Program label and comments ([f9198c0](https://github.com/danbaruka/developer-experience/commit/f9198c0))
* Enhance Wallet Integration session notes with abbreviations for clarity ([f823d20](https://github.com/danbaruka/developer-experience/commit/f823d20))
* Update Wallet Integration session recordings and resources ([c6b56bb](https://github.com/danbaruka/developer-experience/commit/c6b56bb))
* Enhance Wallet Integration session notes with detailed wallet concepts and resources ([c32913c](https://github.com/danbaruka/developer-experience/commit/c32913c))
* Revise Wallet Integration session notes for clarity and depth ([f226070](https://github.com/danbaruka/developer-experience/commit/f226070))
* Update Wallet Integration session notes to remove redundancy ([89bb875](https://github.com/danbaruka/developer-experience/commit/89bb875))
* update session 09 structure and content ([9ce4a16](https://github.com/danbaruka/developer-experience/commit/9ce4a16))
* expand Maintainer Retainer Program (MRP) documentation ([ae6895e](https://github.com/danbaruka/developer-experience/commit/ae6895e))
* update Maintainer Retainer Program overview with official link ([c3c5f90](https://github.com/danbaruka/developer-experience/commit/c3c5f90))
* enhance Maintainer Retainer Program (MRP) documentation ([34f08bd](https://github.com/danbaruka/developer-experience/commit/34f08bd))
* update Maintainer Retainer Program section ([04cfc57](https://github.com/danbaruka/developer-experience/commit/04cfc57))
* add Maintainer Retainer Program (MRP) section ([85f8e02](https://github.com/danbaruka/developer-experience/commit/85f8e02))
* adding FAQs to the site ([e354a3a](https://github.com/danbaruka/developer-experience/commit/e354a3a))
* Remove exclusion of Open Clinic 1 readme from Docusaurus sidebar ([4623c22](https://github.com/danbaruka/developer-experience/commit/4623c22))
* Update Docusaurus configuration to show last update time and hide author ([7006dec](https://github.com/danbaruka/developer-experience/commit/7006dec))
* Simplify Open Clinic 1 session category by removing collapsible properties ([38a7020](https://github.com/danbaruka/developer-experience/commit/38a7020))
* Update documentation link for Mesh in Open Clinic session resources ([c0ee5e5](https://github.com/danbaruka/developer-experience/commit/c0ee5e5))
* Update Open Clinic session resources documentation by removing outdated CLI reference link ([d92f5c7](https://github.com/danbaruka/developer-experience/commit/d92f5c7))
* Remove learning resources section from Open Clinic session resources ([34e7419](https://github.com/danbaruka/developer-experience/commit/34e7419))
* Remove development resources section from Open Clinic session resources ([45c590f](https://github.com/danbaruka/developer-experience/commit/45c590f))
* Remove user-friendly platform section from Open Clinic session resources ([504e5ce](https://github.com/danbaruka/developer-experience/commit/504e5ce))
* Update Docusaurus configuration with sitemap settings and metadata enhancements ([7cec515](https://github.com/danbaruka/developer-experience/commit/7cec515))
* enhance session description for Developer Story #1 ([d873fdb](https://github.com/danbaruka/developer-experience/commit/d873fdb))

### Chore

* bump @types/node from 25.3.0 to 25.3.3 in /website ([b7ea749](https://github.com/danbaruka/developer-experience/commit/b7ea749))
* update package versions in /website ([b6ab63d](https://github.com/danbaruka/developer-experience/commit/b6ab63d))
* bump @easyops-cn/docusaurus-search-local in /website ([5ec8953](https://github.com/danbaruka/developer-experience/commit/5ec8953))
* bump react and react-dom in /website ([007298b](https://github.com/danbaruka/developer-experience/commit/007298b))
* bump @types/node from 20.19.33 to 25.3.0 in /website ([883c79b](https://github.com/danbaruka/developer-experience/commit/883c79b))
* bump mermaid from 10.9.5 to 11.12.3 in /website ([1672551](https://github.com/danbaruka/developer-experience/commit/1672551))
* bump typescript from 5.6.3 to 5.9.3 in /website ([6834450](https://github.com/danbaruka/developer-experience/commit/6834450))
* update Docusaurus configuration and enhance markdown link handling ([1bb8565](https://github.com/danbaruka/developer-experience/commit/1bb8565))
* update yarn.lock ([fbabb80](https://github.com/danbaruka/developer-experience/commit/fbabb80))
* bump typescript from 5.6.3 to 5.9.3 in /website ([b811476](https://github.com/danbaruka/developer-experience/commit/b811476))
* bump mermaid from 10.9.5 to 11.12.3 in /website ([c26b06e](https://github.com/danbaruka/developer-experience/commit/c26b06e))
* bump @easyops-cn/docusaurus-search-local in /website ([4fab7b0](https://github.com/danbaruka/developer-experience/commit/4fab7b0))
* bump react and react-dom in /website ([0cc11cb](https://github.com/danbaruka/developer-experience/commit/0cc11cb))
* bump @types/node from 20.19.33 to 25.3.0 in /website ([cf6c01a](https://github.com/danbaruka/developer-experience/commit/cf6c01a))
* bump actions/checkout from 4 to 6 ([ac53708](https://github.com/danbaruka/developer-experience/commit/ac53708))
* bump actions/setup-node from 4 to 6 ([80e2f3d](https://github.com/danbaruka/developer-experience/commit/80e2f3d))
* bump actions/upload-pages-artifact from 3 to 4 ([8e1330d](https://github.com/danbaruka/developer-experience/commit/8e1330d))
* bump actions/checkout from 4 to 6 ([8fbf36e](https://github.com/danbaruka/developer-experience/commit/8fbf36e))
* bump actions/upload-pages-artifact from 3 to 4 ([f4f3136](https://github.com/danbaruka/developer-experience/commit/f4f3136))
* bump actions/setup-node from 4 to 6 ([86ddd79](https://github.com/danbaruka/developer-experience/commit/86ddd79))
* clean up dependabot configuration by removing empty reviewers section ([df94674](https://github.com/danbaruka/developer-experience/commit/df94674))
* update dependabot configuration to remove reviewers ([0f843ac](https://github.com/danbaruka/developer-experience/commit/0f843ac))
* update package versions and resolve registry URLs ([faabbc0](https://github.com/danbaruka/developer-experience/commit/faabbc0))
* update dependencies and add audit scripts ([9d50d38](https://github.com/danbaruka/developer-experience/commit/9d50d38))
* update yarn.lock to adjust package version ranges and remove unused dependencies ([1e59e06](https://github.com/danbaruka/developer-experience/commit/1e59e06))
* bump the npm_and_yarn group across 1 directory with 6 updates ([7af794b](https://github.com/danbaruka/developer-experience/commit/7af794b))
* upgrade docusaurus-search-local to ^0.54.1 ([bf33f45](https://github.com/danbaruka/developer-experience/commit/bf33f45))
* make featureCards clickable ([36d26d6](https://github.com/danbaruka/developer-experience/commit/36d26d6))
* add new resource pdf to website ([824cb12](https://github.com/danbaruka/developer-experience/commit/824cb12))
* updating contribution guide ([5d0aa08](https://github.com/danbaruka/developer-experience/commit/5d0aa08))

## [2.2.0] - 2025-12-20

### Added

* add Meetup Reminder Button with dynamic session management ([7ae9176](https://github.com/danbaruka/developer-experience/commit/7ae91768f0c7b63ac7f29c49de55c52879419d6b))
* complete homepage redesign with Intersect MBO branding ([f2349cf](https://github.com/danbaruka/developer-experience/commit/f2349cf27aca0168db791d1bcd5e196b60f599d7)), closes [#0128](https://github.com/danbaruka/developer-experience/issues/0128)

### Changed

* reduce homepage contents for better UX ([d9c3f20](https://github.com/danbaruka/developer-experience/commit/d9c3f20064e3df4816911d0a50652c1030fcf94d)), closes [#f55521](https://github.com/danbaruka/developer-experience/issues/f55521)

### Fixed

* configure GitHub Actions as Pages publishing source ([3f7204e](https://github.com/danbaruka/developer-experience/commit/3f7204e83ad8a86f3304933b02745b19e5627ee3))
* config file / baseUrl and build issue ([0e235e4](https://github.com/danbaruka/developer-experience/commit/0e235e4e385176d39fe660f405321d30cffb2fba))
* resolve broken links and restore strict validation for successful build ([1e83067](https://github.com/danbaruka/developer-experience/commit/1e83067f4a91f7f5beae6695a4cd94717a4d0c21))
* update production URL and resolve all build warnings ([02761d5](https://github.com/danbaruka/developer-experience/commit/02761d5cffe59bb420b332777283780287cf97a9)), closes [#65](https://github.com/danbaruka/developer-experience/issues/65)
* resolve broken anchor links and remove advanced README ([65a0d3c](https://github.com/danbaruka/developer-experience/commit/65a0d3c3378a26fb8b7cd238ca631aee5cdef4ac))
* ensure active sidebar menu items display in blue ([54934f5](https://github.com/danbaruka/developer-experience/commit/54934f5b8dca58fedc0a3c6744c109d9769cd94f)), closes [#0128](https://github.com/danbaruka/developer-experience/issues/0128)
* improve navbar and footer accessibility colors ([d1a84b3](https://github.com/danbaruka/developer-experience/commit/d1a84b39f5a18e17662f62c829d6229f212a0c9e))
* **nav:** force theme toggle icon to white across themes ([9a90644](https://github.com/danbaruka/developer-experience/commit/9a9064430636159ae14e0becadc67f1439228136))
* revise security.md ([a50b435](https://github.com/danbaruka/developer-experience/commit/a50b43522c3a27fdb5dfe66750e0a494213419e6))
* update issue template links and remove working group update template ([43dd21c](https://github.com/danbaruka/developer-experience/commit/43dd21caa83b40e8641faa297af984bb45b44889))
* update issue template links to point to repo CONTRIBUTING.md and Intersect membership ([b760e95](https://github.com/danbaruka/developer-experience/commit/b760e950236d628a1e5ef9566a840720a80ca70a))
* update README with project website link ([75eed1a](https://github.com/danbaruka/developer-experience/commit/75eed1a2a6e8c4cc4a7f022f59b0e52d2404fd09))
* updated contributing.md ([2f60085](https://github.com/danbaruka/developer-experience/commit/2f60085ca4f7302857f98e74c0505e344609ac4e))

### Documentation

* add Cardano ecosystem kickoff & orientation guide ([aafd86d](https://github.com/danbaruka/developer-experience/commit/aafd86d48ed1d91eada8323fb2524f188b9c861f))
* add Cardano ecosystem kickoff & orientation guide ([8eb7e41](https://github.com/danbaruka/developer-experience/commit/8eb7e411ab636b8eb23c27d202cd8e9a10fd44cb))
* Add cardano-api repository documentation ([317df18](https://github.com/danbaruka/developer-experience/commit/317df184bc0d19969fc28deac658d33bd3113f92))
* add cardano-db-sync documentation ([cc6e232](https://github.com/danbaruka/developer-experience/commit/cc6e232ad033e3ba8265f320425b2711abf61029))
* **env:** refine Cardano Dev Environment doc; add wallets section; clarify node/CLI vs APIs; link to kickoff anchors and official node install (incl. Nix) ([5ae78ed](https://github.com/danbaruka/developer-experience/commit/5ae78ed4d5cbb03a328788be02af6d5658722aaa))
* **kickoff:** clean up kickoff session docs; remove deprecated directive-kickoff.md; refine orientation readme ([bf4139b](https://github.com/danbaruka/developer-experience/commit/bf4139b13e546de3d6ecb5193282fc805099244d))
* **kickoff:** restore 01-kickoff-orientation from upstream ([93e641b](https://github.com/danbaruka/developer-experience/commit/93e641bf762a673e2edd63ea4f76b1eb09a0aaa4))
* **session-03:** add overview page ([6cf522c](https://github.com/danbaruka/developer-experience/commit/6cf522c4933cafa053244efe6eec5e0275baf0fa))
* **session-03:** add recording page ([93fd12e](https://github.com/danbaruka/developer-experience/commit/93fd12e1b3994aeafa01936722842e769b4956f6))
* **session-03:** add resources page ([bc4c7d5](https://github.com/danbaruka/developer-experience/commit/bc4c7d5efaf006c1c6014c87230b277545faae2e))
* **session-03:** expose section in sidebar ([e55e7a2](https://github.com/danbaruka/developer-experience/commit/e55e7a2a52fca4d70f7581e28b8bad83613e8536))
* Update cardano-api documentation structure ([2489726](https://github.com/danbaruka/developer-experience/commit/24897262d1f0d9b966b0a8362a0a4aacec028d38))
* **wg-sessions:** Update Session 06 to Repository Walkthrough & add recordings ([79475d0](https://github.com/danbaruka/developer-experience/commit/79475d0c7d4e3799f3672e8426e6349d791eb8b9))

## [2.1.1] - 2025-01-01

### Added

- github repo created

## [2.1.0] - 2024-08-01

### Added

- Developer Advocate Program was kicked off

## [2.0.0] - 2024-01-01

### Changed

- ownership of developer experience went from IOG to Intersect MBO

## [1.0.0] - 2023-01-01

### Added

- Initial release

[See Github](https://github.com/input-output-hk/Developer-Experience-working-group)

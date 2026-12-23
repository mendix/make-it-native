---
paths:
    - "scripts/**"
    - "CHANGELOG*"
    - "**/fastlane/**"
---

Purpose: rules for release scripts, the changelog and fastlane.

-   Releases are for maintainers. Do not run `scripts/release-make-it-native.mjs`, fastlane lanes (`internal`, `beta`, `promote_*`) or `npm run snyk*`; they sign, upload or release.
-   `CHANGELOG.md` is the source for release notes. Put user-facing sentences under `## [Unreleased]` in Keep a Changelog form; the release script reads that section. Do not add version headings.
-   Some older notes files (`CHANGELOG.android.txt`, `CHANGELOG.ios.txt`) exist for store listings. Do not treat them as the changelog.
-   `package.json` `store-versions` and the fastlane version variables are changed by the release process, not by feature branches.
-   Store listings, signing and distribution settings change only with a maintainer.
-   Branches `main`, `mx/*`, `beta` and `production` are protected. Open a pull request from a feature branch.

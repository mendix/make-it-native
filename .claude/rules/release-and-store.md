---
paths:
    - "scripts/**"
    - "CHANGELOG*"
    - "**/fastlane/**"
---

Purpose: rules for release scripts, the changelog and fastlane.

-   Releases are for maintainers. Do not run `scripts/release-make-it-native.mjs`, any fastlane lane other than `ci_build`, or `npm run snyk*`.
-   Store uploads and GitHub releases are manual runs of `.github/workflows/build.yml` by a maintainer (its header comment lists the inputs). Do not start them from a session.
-   Signing assets (certificate, provisioning profile, keystore, API keys) are GitHub secrets. Never add them to the repository; renew them as `.github/workflows/README.md` describes.
-   `CHANGELOG.md` is the source for release notes. Put user-facing sentences under `## [Unreleased]` in Keep a Changelog form; the release script reads that section. Do not add version headings.
-   Some older notes files (`CHANGELOG.android.txt`, `CHANGELOG.ios.txt`) exist for store listings. Do not treat them as the changelog.
-   `package.json` `store-versions` and the fastlane version variables are changed by the release process, not by feature branches.
-   The upload lanes take the next build number from the store; the FAQ in `.github/workflows/README.md` says when the value in the project files counts.
-   Store listings, signing and distribution settings change only with a maintainer.
-   Branches `main`, `mx/*`, `beta` and `production` are protected. Open a pull request from a feature branch.

---
paths:
    - "scripts/**"
    - "CHANGELOG*"
    - "**/fastlane/**"
---

Purpose: rules for release scripts, the changelog and fastlane.

-   Releases are for maintainers. Do not run `scripts/release-make-it-native.mjs`, the fastlane lanes that sign or upload (`signed_build`, `upload_internal`, `upload_testflight`, `internal`, `beta`, `beta_manually`, `promote_*`) or `npm run snyk*`. `ci_build` is the only lane for feature work.
-   Store uploads go through the Build Make It Native workflow (`.github/workflows/build.yml`): a maintainer starts it with `upload_to_play` or `upload_to_testflight`, and a reviewer approves the `production` environment. Do not start it from a session.
-   Signing assets (certificate, provisioning profile, keystore, API keys) are GitHub secrets. Never add them to the repository; renew them as `.github/workflows/README.md` describes.
-   `CHANGELOG.md` is the source for release notes. Put user-facing sentences under `## [Unreleased]` in Keep a Changelog form; the release script reads that section. Do not add version headings.
-   Some older notes files (`CHANGELOG.android.txt`, `CHANGELOG.ios.txt`) exist for store listings. Do not treat them as the changelog.
-   `package.json` `store-versions` and the fastlane version variables are changed by the release process, not by feature branches.
-   The upload lanes take the next build number from the store; the FAQ in `.github/workflows/README.md` says when the value in the project files counts.
-   Store listings, signing and distribution settings change only with a maintainer.
-   Branches `main`, `mx/*`, `beta` and `production` are protected. Open a pull request from a feature branch.

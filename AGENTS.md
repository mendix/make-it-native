# AGENTS.md: contributing to make-it-native

This is the contributor guide for AI coding assistants and people. It describes how to work in this repository.

Make It Native is the Mendix developer app for iOS and Android. It runs Mendix native apps without a build. It is a React Native app with native iOS and Android projects. You are on the `mx/11.18` line.

## Ground rules

-   Keep iOS and Android in step. A change on one platform needs a matching change or a stated reason on the other.
-   Never commit secrets: `google-services.json`, `GoogleService-Info.plist`, Google Maps keys, signing certificates, keystores or provisioning profiles. `ios/DeveloperApp/Config/ApiKeys.xcconfig` is a tracked placeholder; keep it a placeholder.
-   Build with fastlane's `ci_build` lane (see "Build with fastlane"). Do not run the lanes that sign, upload or install certificates: `signed_build`, `upload_internal`, `upload_testflight`, `internal`, `beta`, `beta_manually`, `promote_*` and `install_dev_certificate`. CI and maintainers run them.
-   Do not run `npm run snyk*`, `npm run ios:dev`, `npm run ios:debug` or `npm run android:debug`. They upload dependency data, install certificates or run the old debug lanes.
-   Never push to `main`, `mx/*`, `beta` or `production`, and never push tags. Use a feature branch and open a pull request.
-   Never skip hooks (`--no-verify`). Do not run `scripts/release-make-it-native.mjs`; releases are for maintainers.

<!-- Sources: package.json scripts, Gemfile, ios/fastlane/Fastfile and android/fastlane/Fastfile lanes, .github/workflows/build.yml and README.md, .gitignore, README.md. Verified 2026-12-22 on main and mx/11.18. -->

## Setup

-   Node from `.nvmrc`, Java from `.java-version`, then `npm install` (`postinstall` runs jetify and patch-package).
-   iOS: a Mac with Xcode, Ruby and Bundler. From the root run `bundle install` (it installs CocoaPods and fastlane), then `cd ios && bundle exec pod install` (the `pod-install` script does both). Open `ios/DeveloperApp.xcworkspace`, not the project file.
-   Android: Android Studio, the SDK and NDK versions named in `android/build.gradle`. Open the `android` folder. Use the `productionDebug` variant on `mx/11.18`; check the variants on other lines. To build with fastlane you also need Ruby and Bundler (`bundle install` at the root).
-   Firebase and Maps keys are your own, kept out of git. README sections 1.3 and 4 explain where each file goes.
-   On Windows, the NDK build can create paths that are too long. See the "Windows Long Path Limitation" section of the README.
-   There is no lint and there are no unit tests. Verify a change by building and running on both platforms; use the `ci_build` lane described below.

## Build with fastlane

-   fastlane is in the `Gemfile`. Run lanes from `ios` or `android` with `bundle exec fastlane <lane>`.
-   `ci_build` is the build to use. It is an unsigned Release build and needs no signing keys. iOS writes a Simulator app to `artifacts/DeveloperApp-simulator.zip`, for the simulator named in `ios/fastlane/Fastfile` (where the lane reads `IOS_SIMULATOR`, set it to pick another). Android writes an unsigned `productionRelease` APK to `artifacts/`.
-   `ci_build` runs `npm ci` first (every Android lane does), and on iOS it runs `pod install`. Revert unrelated changes to `ios/Podfile.lock` and `ios/developerapp.xcodeproj` before you commit.
-   CI: the Build Make It Native workflow (`.github/workflows/build.yml`) builds both platforms on pull requests to `main`: iOS with `ci_build`, Android with `signed_build` and the repository upload key. Pull requests from forks are skipped. Store uploads are manual runs that a reviewer approves. `.github/workflows/README.md` explains the secrets, signing assets, build numbers and artifacts.
-   `ios/fastlane/README.md` and `android/fastlane/README.md` list the lanes. fastlane regenerates them, so do not edit them by hand.

## Branches and versions

-   `main` follows the newest Studio Pro line; `mx/<version>` branches follow older Studio Pro versions. The README branch table is out of date: list `git branch -r --list 'origin/mx/*'` instead.
-   Versions, SDK levels and the React Native version differ per line. Read them from the line: `git show origin/<line>:package.json`.
-   A change that belongs on several lines is one pull request per branch. Re-check the build settings on each line.

## Changes that ripple

-   Native dependency parity: a library that widgets use must be in this app as well, at a compatible version. Compare with native-template and native-widgets before you add or bump one.
-   The app loads Mendix bundles compiled for one Hermes bytecode version. A React Native or Hermes upgrade changes which bundles it can load; say so in the changelog.
-   Sample apps are zipped bundles checked in under `android/app/src/main/assets/` and `ios/DeveloperApp/SampleApps/`. Update them as README section 7 describes, and bump the version in the sample-apps config.

## Changelog

-   Put user-facing changes in `CHANGELOG.md` under `## [Unreleased]`, in Keep a Changelog form. The release script reads that section.
-   Do not add version headings and do not bump the version yourself.

## Commits and pull requests

-   Short, descriptive commit messages (conventional prefixes such as `fix:` and `feat:` are welcome). Stage with `git add <paths>`, then commit. Do not commit on a protected branch.
-   Keep pull requests small. Say which platforms and OS versions you tested on.

## Area guides (`.claude/rules/`, loaded when you touch matching files)

-   `ios`, `android`: native project work. `dependencies-and-patches`: `package.json` and `patches/`.
-   `sample-apps`: bundled sample apps. `release-and-store`: scripts, changelog and fastlane.
-   `github-workflows`: CI. `react-native-upgrade`: upgrading React Native.

## Help

Open an issue or a pull request in this repository. For product questions use Mendix Support (see the Mendix documentation). Never include secrets or customer data.

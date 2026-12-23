# AGENTS.md: contributing to make-it-native

This is the contributor guide for AI coding assistants and people. It describes how to work in this repository.

Make It Native is the Mendix developer app for iOS and Android. It runs Mendix native apps without a build. It is a React Native app with native iOS and Android projects. You are on the `mx/11.18` line.

## Ground rules

-   Keep iOS and Android in step. A change on one platform needs a matching change or a stated reason on the other.
-   Never commit secrets: `google-services.json`, `GoogleService-Info.plist`, Google Maps keys, signing certificates, keystores or provisioning profiles. `ios/DeveloperApp/Config/ApiKeys.xcconfig` is a tracked placeholder; keep it a placeholder.
-   Build with fastlane's `ci_build` lane (see "Build with fastlane"). Do not run any other lane: the others sign, upload, install certificates or run the old debug flow (see the lane lists in `ios/fastlane/README.md` and `android/fastlane/README.md`). CI and maintainers run them.
-   Do not run `npm run snyk*`, `npm run ios:dev`, `npm run ios:debug` or `npm run android:debug`. They upload dependency data, install certificates or run the old debug lanes.
-   Never push to `main`, `mx/*`, `beta` or `production`, and never push tags. Use a feature branch and open a pull request.
-   Never skip hooks (`--no-verify`). Do not run `scripts/release-make-it-native.mjs`; releases are for maintainers.

<!-- Sources: package.json scripts, Gemfile, ios/fastlane/Fastfile and android/fastlane/Fastfile lanes, .github/workflows/build.yml and README.md, .gitignore, README.md. -->

## Setup

-   Node from `.nvmrc`, Java from `.java-version`, then `npm install` (see `postinstall` in `package.json`).
-   iOS: a Mac with Xcode, Ruby and Bundler. From the root run `bundle install` (it installs CocoaPods and fastlane), then `cd ios && bundle exec pod install` (the `pod-install` script does both). Open `ios/DeveloperApp.xcworkspace`, not the project file.
-   Android: Android Studio, the SDK and NDK versions named in `android/build.gradle`. Open the `android` folder. Use the `productionDebug` variant on `mx/11.18`; check the variants on other lines. To build with fastlane you also need Ruby and Bundler (`bundle install` at the root).
-   Firebase and Maps keys are your own, kept out of git. The README sections "Additional Setup Requirements" and "Google Maps Configuration" explain where each file goes.
-   On Windows, the NDK build can create paths that are too long. See the "Windows Long Path Limitation" section of the README.
-   `scripts` in `package.json` lists any lint or test commands. Verify a change by building and running on both platforms; use the `ci_build` lane described below.

## Build with fastlane

-   fastlane is in the `Gemfile`. Run lanes from `ios` or `android` with `bundle exec fastlane <lane>`.
-   `ci_build` is the build to use: an unsigned Release build that needs no signing keys. The `desc` lines above the lane in `ios/fastlane/Fastfile` and `android/fastlane/Fastfile` say what it builds, where the output goes and which variables it reads.
-   `ci_build` runs `npm ci` first (every Android lane does), and on iOS it runs `pod install`. Revert unrelated changes to `ios/Podfile.lock` and `ios/developerapp.xcodeproj` before you commit.
-   CI: the header comment of `.github/workflows/build.yml` lists its jobs, lanes and manual inputs; `.github/workflows/README.md` explains the secrets, signing assets, build numbers, releases and artifacts. Store uploads and releases are maintainer runs.
-   `ios/fastlane/README.md` and `android/fastlane/README.md` list the lanes. fastlane regenerates them, so do not edit them by hand.

## Branches and versions

-   `main` follows the newest Studio Pro line; `mx/<version>` branches follow older Studio Pro versions. To pick a branch, see the README section "Switch to the Compatible Branch" or list `git branch -r --list 'origin/mx/*'`. Which app version matches which Studio Pro version: the [Make It Native release notes](https://docs.mendix.com/releasenotes/mobile/make-it-native-parent/) and [Native App Prerequisites](https://docs.mendix.com/refguide/mobile/getting-started-with-mobile/prerequisites/).
-   Versions, SDK levels and the React Native version differ per line. Read them from the line: `git show origin/<line>:package.json`.
-   A change that belongs on several lines is one pull request per branch. Re-check the build settings on each line.

## Changes that ripple

-   Native dependency parity: a library that widgets use must be in this app as well, at a compatible version. Compare with native-template and native-widgets before you add or bump one.
-   The app loads Mendix bundles compiled for one Hermes bytecode version. A React Native or Hermes upgrade changes which bundles it can load; say so in the changelog.
-   Sample apps are zipped bundles checked in under `android/app/src/main/assets/` and `ios/DeveloperApp/SampleApps/`. Update them as the README section "Sample Apps" describes, and bump `version` in `android/app/src/main/assets/sample_apps.json`.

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

Open an issue or a pull request in this repository. For product questions use Mendix Support (see the [Mendix documentation](https://docs.mendix.com)). Never include secrets or customer data.

<p align="center">
  <img src="./assets/images/mx_logo.png" alt="logo" height="150"/>
</p>
<h3 align="center">
  Make it Native
</h3>
<p align="center">
  Welcome to the Make it Native App repository! The Make it Native app is a powerful tool designed to streamline the development process for Mendix Studio Pro users. This app allows you to run your Mendix mobile applications directly on your device without needing a build, facilitating a smoother and faster development cycle.
</p>

<div align="center">

[![Made with Node](https://img.shields.io/badge/node->=_18-blue)](https://nodejs.org "Go to Node.js homepage")
![platform - android | ios](https://img.shields.io/badge/platform-android_|_ios-inactive)

[![License - Apache-2](https://img.shields.io/badge/License-Apache--2-yellowgreen)](./LICENCE)

</div>

---

#### Table of Contents

- [Introduction](#introduction)
- [1.1 Getting started](#11-getting-started)
  - [1.2 Switching to the Compatible Mendix Studio Pro Branch](#12-switching-to-the-compatible-mendix-studio-pro-branch)
    - [1.2.1 Identify Your Mendix Studio Pro Version](#121-identify-your-mendix-studio-pro-version)
    - [1.2.2 Switch to the Compatible Branch](#122-switch-to-the-compatible-branch)
    - [1.2.3 Install Dependencies](#123-install-dependencies)
  - [1.3 Additional Setup Requirements](#13-additional-setup-requirements)
    - [1.3.1 Setting up Firebase](#131-setting-up-firebase)
    - [1.3.2 Setting up Google Maps API](#132-setting-up-google-maps-api)
      - [1.3.2.1 Getting a Google Maps API key](#1321-getting-a-google-maps-api-key)
      - [1.3.2.2 Integrate the API Key into an Android Project](#1322-integrate-the-api-key-into-an-android-project)
      - [1.3.2.3 Integrate the API Key into an iOS Project](#1323-integrate-the-api-key-into-an-ios-project)
- [2 Building](#2-building)
  - [2.1 iOS](#21-ios)
    - [2.1.1 Build Manually with Xcode](#211-build-manually-with-xcode)
    - [2.1.2 Build with Fastlane](#212-build-with-fastlane)
  - [2.2 Android](#22-android)
- [3 Set Up your Developer Environment](#3-set-up-your-developer-environment)
  - [3.1 iOS](#31-ios)
    - [3.1.1 When to Reinstall Dependencies](#311-when-to-reinstall-dependencies)
  - [3.2 Android](#32-android)
    - [3.2.1 Remote Debugging](#321-remote-debugging)
    - [3.2.2 Connecting to the Mendix Runtime from an Android Emulator](#322-connecting-to-the-mendix-runtime-from-an-android-emulator)
- [4 Google Maps Configuration](#4-google-maps-configuration)
  - [4.1 iOS](#41-ios)
  - [4.2 Android](#42-android)
- [5 FAQ](#5-faq)
  - [5.1. Android Syncing Breaks](#51-android-syncing-breaks)
    - [5.1.1 Dependency Missing or was Falsely Imported](#511-dependency-missing-or-was-falsely-imported)
    - [5.1.2 Android Studio Fails to Load NPM modules](#512-android-studio-fails-to-load-npm-modules)
    - [5.1.3 Windows Long Path Limitation](#513-windows-long-path-limitation)
    - [5.1.4 Android NDK Cannot be Found](#514-android-ndk-cannot-be-found)
- [6 Contribution Guide](#6-contribution-guide)
- [7 Sample Apps](#7-sample-apps)
  - [7.1 Updating Sample App Bundles and Assets](#71-updating-sample-app-bundles-and-assets)
    - [7.1.1 Android](#711-android)
    - [7.1.2 iOS](#712-ios)
- [8 Generating iOS \& Android Native Bundles and Assets {#generate-native-bundles}](#8-generating-ios--android-native-bundles-and-assets-generate-native-bundles)
  - [8.1 Using Native Builder UI (also creates native apps to use for testing)](#81-using-native-builder-ui-also-creates-native-apps-to-use-for-testing)
  - [8.2 Using Studio Pro in Dev Mode](#82-using-studio-pro-in-dev-mode)
  - [8.3 Bundle and Asset Location](#83-bundle-and-asset-location)
    - [8.3.1 Android Bundle {#android-bundle}](#831-android-bundle-android-bundle)
    - [8.3.2 Android Assets {#android-assets}](#832-android-assets-android-assets)
    - [8.3.3 iOS Bundle {#ios-bundle}](#833-ios-bundle-ios-bundle)
    - [8.3.4 iOS Assets {#ios-assets}](#834-ios-assets-ios-assets)
- [License](#license)

---

## Introduction

The Make It Native (MIN) app lets you test native apps during development. Check [Getting the Make It Native App](https://docs.mendix.com/refguide/mobile/getting-started-with-mobile/prerequisites/#get-min-app) for downloads compatible with your Studio Pro version. If a compatible download isn't available, you can build the open-source app yourself. If you need to test app-specific native dependencies, you can also [create a custom developer app](https://docs.mendix.com/refguide/mobile/distributing-mobile-apps/building-native-apps/how-to-devapps/).

> Mendix does not support self-built Make It Native apps for older Studio Pro versions. If you use one, you are responsible for building and maintaining it.

## 1.1 Getting started

Clone the repository:

```bash
git clone https://github.com/mendix/make-it-native.git
cd make-it-native
```

### 1.2 Switching to the Compatible Mendix Studio Pro Branch

To ensure that you can build and run the Make it Native (MiN) application successfully, you need to use a version of the application that is compatible with your Mendix Studio Pro version. Our repository includes multiple branches, each compatible with different versions of Mendix Studio Pro. Follow these steps to switch to the appropriate branch and build the application.

#### 1.2.1 Identify Your Mendix Studio Pro Version

First, confirm the version of Mendix Studio Pro you are currently using. You can find this information in the Mendix Studio Pro application under Help > About Mendix Studio Pro.

#### 1.2.2 Switch to the Compatible Branch

Check the [repository branches](https://github.com/mendix/make-it-native/branches/all) for your Studio Pro version before installing dependencies. For example, for the Studio Pro 10.24 release line, run:

```bash
git checkout mx/10.24
```

The build instructions below describe `main`. If you check out an older branch, use that branch's toolchain and verify its project settings and build variants.

#### 1.2.3 Install Dependencies

Use the [Node.js](https://nodejs.org/) version specified in [`.nvmrc`](./.nvmrc). From the repository root, install the JavaScript dependencies:

```bash
npm install
```

For iOS, use a Mac with a compatible version of [Xcode](https://developer.apple.com/xcode/resources/), Ruby, and [Bundler](https://bundler.io/). The root [`Gemfile`](./Gemfile) specifies the CocoaPods version for `main`. From the repository root, run:

```bash
bundle install
(cd ios && bundle exec pod install)
```

### 1.3 Additional Setup Requirements

To build and run the native mobile app successfully, you must complete several setup steps related to external services like Firebase and Google Maps. Follow the instructions below carefully.

#### 1.3.1 Setting up Firebase

1. Create a Firebase Project:
   1. Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
1. Add your App to the Firebase Project:
   1. For Android, register an app with the `applicationId` you use in `android/app/build.gradle`.
   1. For iOS, register an app with the `BUNDLE_IDENTIFIER` you use in `ios/DeveloperApp/Config/DeveloperApp.xcconfig`.
1. Download configuration files:
   1. For Android, download the *google-services.json* file.
   1. For iOS, download the *GoogleService-Info.plist* file.
1. Place Configuration Files in Your Project:
   1. For Android, move the *google-services.json* file to the **android/app** directory.
   1. For iOS, move the *GoogleService-Info.plist* file to the **ios/DeveloperApp** directory.

#### 1.3.2 Setting up Google Maps API

##### 1.3.2.1 Getting a Google Maps API key

Follow Google's instructions to get an API key for the [Maps SDK for Android](https://developers.google.com/maps/documentation/android-sdk/get-api-key) or the [Maps SDK for iOS](https://developers.google.com/maps/documentation/ios-sdk/get-api-key).

##### 1.3.2.2 Integrate the API Key into an Android Project

Open your *android/app/src/main/AndroidManifest.xml* file and find the section with the placeholder `{{GEO_API_KEY}}`. Replace `{{GEO_API_KEY}}` with your actual Google Maps API key:

```xml
<meta-data android:name="com.google.android.geo.API_KEY"
         android:value="YOUR_API_KEY_HERE"/>
```

##### 1.3.2.3 Integrate the API Key into an iOS Project

For manual Xcode builds, set `GOOGLE_MAPS_API_KEY` in `ios/DeveloperApp/Config/ApiKeys.xcconfig`. If you use the Fastlane `beta` lane, set `GOOGLE_MAPS_API_KEY` in your environment before running it.

## 2 Building

After installing dependencies and completing the setup, build the app for [iOS](#21-ios) or [Android](#22-android).

### 2.1 iOS

Build manually in Xcode, or configure Fastlane if you need to automate your builds.

#### 2.1.1 Build Manually with Xcode

You do not need Fastlane to build or sign the app in Xcode.

1. Open `ios/DeveloperApp.xcworkspace` in Xcode, not the `.xcodeproj` file.
1. In `ios/DeveloperApp/Config/DeveloperApp.xcconfig`, set `BUNDLE_IDENTIFIER` to your own bundle identifier. Use the same identifier you registered with Firebase.
1. In the **DeveloperApp** target, open **Signing & Capabilities**. For a device build, select your Apple Developer team and configure signing. If you use automatic signing, select **Automatically manage signing**.
1. Select the **DeveloperApp** scheme and an iOS simulator or connected device, then choose **Product** > **Run**.

To distribute the app, select a device build destination and choose **Product** > **Archive**. In the Xcode Organizer, select the archive and choose **Distribute App** to export a signed `.ipa` or upload the build to App Store Connect for TestFlight or the App Store. Check [Apple's current submission requirements](https://developer.apple.com/app-store/submitting/) before uploading. An older branch may build locally with a toolchain that Apple no longer accepts for uploads. For details, see [Distributing your app for beta testing and releases](https://developer.apple.com/documentation/xcode/distributing-your-app-for-beta-testing-and-releases).

#### 2.1.2 Build with Fastlane

The repository's Fastlane configuration is set up for Mendix builds. Before using it for your app, adapt it to your project:

1. Install Fastlane with Bundler: run `bundle install` in the repository root. The repository's `Gemfile` includes Fastlane.
1. Review [`ios/fastlane/Fastfile`](./ios/fastlane/Fastfile) and the other configuration files in `ios/fastlane`. Set your bundle identifier, signing team, certificates, and provisioning profiles. If your lane uses Fastlane Match, configure it to use your own signing assets. For uploads, configure [App Store Connect authentication](https://docs.fastlane.tools/getting-started/ios/authentication/) and provide the environment variables the lane requires.
1. From `ios`, run the lane you configured with `bundle exec fastlane <lane>`.

On `main`, `bundle exec fastlane ci_build` builds an unsigned Release app for the iOS Simulator in `artifacts/DeveloperApp-simulator.zip`. The [Build Make It Native](./.github/workflows/build.yml) GitHub Actions workflow runs this lane on pull requests. For Android, the same workflow runs `bundle exec fastlane signed_build` from `android`, which builds a signed Release APK and AAB in `artifacts/`. On pull requests, the native code is built for arm64-v8a only, which makes the build much faster. The lane reads the upload keystore path, alias, and passwords from the `ANDROID_KEYSTORE_PATH`, `ANDROID_KEYSTORE_ALIAS`, `ANDROID_KEYSTORE_PASSWORD`, and `ANDROID_KEYSTORE_KEY_PASSWORD` environment variables. On GitHub Actions, these come from the `ANDROID_UPLOAD_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_ALIAS`, `ANDROID_KEYSTORE_PASSWORD`, and `ANDROID_KEYSTORE_KEY_PASSWORD` repository secrets. To upload to Google Play, run the workflow manually with **upload_to_play** selected. After a reviewer approves the `production` environment, `bundle exec fastlane signed_release` builds a signed AAB and APK and uploads the AAB to the internal testing track, where you can promote it to a release in Play Console. Select **create_github_release** to attach the same APK and AAB to a draft GitHub Release, and **version_bump** to raise the version first. After each upload or release, the workflow opens a PR that writes the versions and build numbers it used back into the files; see [Releases and the version bump PR](./.github/workflows/README.md#releases-and-the-version-bump-pr). The lane sets `versionCode` to one more than the highest version code on Google Play or in `android/app/build.gradle`, and reads the Google Play service account key from the `GOOGLE_PLAY_JSON_KEY` environment secret. To upload to TestFlight, run the workflow manually with **upload_to_testflight** selected. After a reviewer approves the `production` environment, `bundle exec fastlane upload_testflight` builds a signed App Store `.ipa` and uploads it to TestFlight without assigning testers. The lane sets the build number to one more than the highest TestFlight build number (of any version) or `CURRENT_PROJECT_VERSION` in the Xcode project. It signs with the distribution certificate and App Store provisioning profile from the `IOS_DISTRIBUTION_CERT_P12_BASE64`, `IOS_DISTRIBUTION_CERT_PASSWORD`, and `IOS_APPSTORE_PROFILE_BASE64` environment secrets, and connects to App Store Connect with the API key from `APP_STORE_CONNECT_API_KEY_ID`, `APP_STORE_CONNECT_API_ISSUER_ID`, and `APP_STORE_CONNECT_API_KEY_BASE64`. The certificate and profile expire every year; see [Signing assets and renewals](./.github/workflows/README.md) for how to renew them and the other CI secrets. `fastlane internal` builds an `.ipa` for internal testing in `ios/builds/internal/output`. The `fastlane beta` command uses `APPLE_STORE_VERSION` in `Fastfile` and uploads the build to TestFlight. To release the app on the App Store, select the uploaded build and submit it for review in App Store Connect.

### 2.2 Android

Android builds are made via Android Studio:

1. Open the repository's `android` directory in Android Studio.
1. In `android/app/build.gradle`, update `versionName` and set `versionCode` to an integer greater than the last release's version code.
1. Choose **Build** > **Generate Signed Bundle / APK**, select **APK**, and configure signing. For details, see [Sign your app](https://developer.android.com/studio/publish/app-signing#sign_release).
1. Select the `productionRelease` build variant on `main`. On other branches, check which release variant the project defines.
1. Build your Android app.

## 3 Set Up your Developer Environment

### 3.1 iOS

For local development, follow [Build Manually with Xcode](#211-build-manually-with-xcode).

#### 3.1.1 When to Reinstall Dependencies

After switching branches, reinstall the JavaScript and iOS dependencies using the commands for the branch you checked out.

### 3.2 Android

Set up your developer environment for Android as follows:

1. Install a recent Android Studio version.
1. Open the repository's `android` directory in Android Studio.
1. Install the [SDK](https://developer.android.com/studio/intro/update#sdk-manager) and [NDK](https://developer.android.com/studio/projects/install-ndk) versions specified in `android/build.gradle`.
1. Select the `productionDebug` build variant on `main` and sync the Gradle project.
1. Select an emulator or connected device, then choose **Run**.

#### 3.2.1 Remote Debugging

The Chrome-based [remote JavaScript debugger](https://reactnative.dev/docs/other-debugging-methods#remote-javascript-debugging-removed) is not available on `main`. For current options for inspecting and debugging Mendix native apps, see [Debugging Native Apps](https://docs.mendix.com/refguide/mobile/distributing-mobile-apps/native-debug/).

#### 3.2.2 Connecting to the Mendix Runtime from an Android Emulator

In the Android Emulator, `localhost` refers to the emulator, not the computer running Studio Pro. If the Mendix runtime is listening on port `8080`, use `http://10.0.2.2:8080` to reach it. Alternatively, run `adb reverse tcp:8080 tcp:8080` and use `http://localhost:8080` in the emulator.

## 4 Google Maps Configuration

### 4.1 iOS

See [Integrate the API Key into an iOS Project](#1323-integrate-the-api-key-into-an-ios-project).

### 4.2 Android

See [Integrate the API Key into an Android Project](#1322-integrate-the-api-key-into-an-android-project) for Google Maps. `FIREBASE_API_KEY_1` and `FIREBASE_API_KEY_2` used by the Android Fastlane configuration are Firebase settings, not Google Maps API keys.

## 5 FAQ

### 5.1. Android Syncing Breaks

There are a number of reasons why syncing would fail. Please consult the sections below depending on your use case.

#### 5.1.1 Dependency Missing or was Falsely Imported

We are trying to keep master working, but something might go wrong from time to time. If a dependency is missing or was falsely important due to developer error, we recommend consulting the build logs. The build logs should point exactly to the offending files, allowing you to fix the issue and resync.

#### 5.1.2 Android Studio Fails to Load NPM modules

If the project explorer does not list any of the NPM modules imported, check for both of the following situations:

- `npm i` has not been run yet
- Android Studio caches are not functioning as intended

To solve in the first case, simply run `npm i` as directed above.

For the second case, do the following:

- `File -> Invalidate Caches / Restart`
- `Build -> Clean Project`

As a last resort, delete the following folders relatively to the project's directory:

1. Delete the `.gradle` folder.
2. Delete the `.idea` folder.
3. Delete both `build` folders in `/app` and `/mendixNative`.
4. Restart android studio and open the project.

#### 5.1.3 Windows Long Path Limitation

When building on windows, the NDK build step generates extremely long paths that might break the build. A possible indication of this problem is errors in the form of "can't find directory or file in `c:\<extremely long path name>`".

To fix this issue, do the following:

1. Open the top level `build.gradle` file.
1. Search for line `allProject { ... }`.
1. Add `buildDir = c:/tmp/${rootProject.name}/${project.name}` after the first `{`.

From now on the output of the builds is being generated in the build directory provided. So if you are looking for the generated APKs, then look there.

#### 5.1.4 Android NDK Cannot be Found

For errors that point to the React Native Gradle files or native compilation, React Native probably cannot find your NDK installation.
The easiest way to fix it is to add the path to the NDK to your `PATH`:

Open `~/.bash_profile` or `~/.zshrc`:

```bash
export ANDROID_NDK="~/Library/Android/sdk/ndk/*add-your-ndk-version-number*"
export PATH=$PATH:$ANDROID_NDK
```

## 6 Contribution Guide

For deeper information on the best contributions, see the following:

1. See general recommendations located in the [MIN repo's README.md](https://github.com/mendix/make-it-native).
1. If the merge request contains changes that impact users, then the merge request should include an update to `CHANGELOG.ios.txt` or `CHANGELOG.android.txt`

For example

```text
- We deprecated MxAgent. Use the Core.metrics() API instead.
- We upgraded the embedded database HSQLDB to version 2.6.1.
```

## 7 Sample Apps

### 7.1 Updating Sample App Bundles and Assets

To update sample app bundles and assets, see the sections below for instructions based on platform.

#### 7.1.1 Android

In `android > app > src > main > assets` (from here on referred to as (A)) there is a `sampleapps.zip` file.

Once decompressed, you will find folders representing sample apps. Each folder's name can be arbitrary, but it must match up with an `id` from `sample_apps.json` in (A).

The file `sample_apps.json` file describes each sample app and contains information for those sample apps. Follow the steps below
to update the Android developer app bundle and assets:

1. Unzip `sampleapps.zip`.
1. Find the folder for the sample app you want to update — reference `sample_apps.json`.
1. `cd` to this folder.
1. In (A), replace `index.android.bundle` with the file located in [Android Bundle](#android-bundle).
1. In (A), delete all other folders (and any files) and replace with contents located in [Android Assets](#android-assets).
1. The app thumbnail can be updated by substituting the existing _splash.png_ file located in the app's root folder.
1. Zip the app folders by selecting all of them and then zip all app folders (rather than zipping the parent directory). The zipped folder should be called `sampleapps.zip`. Make sure that the root content of the `.zip` is each sample app folder.
1. In (A), open `sample_apps.json` and bump the version.

See [Generating iOS & Android Native Bundles and Assets](#generate-native-bundles) for details on generating a project's bundles and assets.

#### 7.1.2 iOS

In `ios > DeveloperApp > SampleApps > Bundles` there are folders that represent each sample app.

The folder name can be arbitrary. The `config.json` file describes each sample app, and each object's `id` property matches the folder name and provides details about the sample app. Follow the steps below to update the iOS developer app bundle and assets:

1. Find the folder for the sample app you want to update — reference `config.json`.
1. `cd` to this folder
1. Replace the `index.bundle` file with the updated one from [iOS Bundle](#ios-bundle). Note: make sure to rename the filename to _index.bundle_, as it is usually **index.ios.bundle**.
1. Clean the contents of the `assets` folder.
1. Copy all content from [iOS Assets](#ios-assets) into the `assets` folder.

See [Generating iOS & Android Native Bundles and Assets](#generate-native-bundles) for details on generating a project's bundles and assets.

## 8 Generating iOS & Android Native Bundles and Assets {#generate-native-bundles}

### 8.1 Using Native Builder UI (also creates native apps to use for testing)

If using Native Builder UI (which also creates native apps to use for testing), do the following to generate iOS & Android native bundles and assets:

1. In Studio Pro, click **App** > **Build Native Mobile App**.
1. Click **Configure app for local building**.
1. (Build type) Select a disk location for the native app source code.
1. (Build type) Disable GitHub and App Center cloud services.
1. (Splash screens / App icon / Custom fonts) Use the default splash screen and app icons and no custom fonts (because we need the JavaScript bundle and project assets, this step isn't important but required).
1. (App details) Select **Portrait** and **Landscape** for app's **orientation selection**.
1. (App details) Select **Phones** and **Tablets** for app's **Device targets selection**.
1. (App capabilities) Disable all capabilities.
1. (App capabilities) If your project contains a widget or action that requires a Google API key, add it.
1. (Configure app locally) Enter in a version number.
1. (Configure app locally) Enter in a runtime URL — if you want to test the native app, enter an appropriate runtime URL.
1. Click **Configure locally**.

The native app's source code will be in the disk location selected in step 3. In your Mendix Project directory, in
**deployment** > **native** > **bundle** there will be both the Android and iOS bundles and assets.

### 8.2 Using Studio Pro in Dev Mode

To generate native bundles and assets while using Studio Pro in developer mode, do the following:

1. Add `--enable-dev-mode` in the launch options for Studio Pro executable.
1. In the **DEV** menu in the topbar, under `NativeUI` click `Native Packager settings` then enable the native bundles to be created during deployment.
1. Run the Mendix project.

In your Mendix Project directory, in **deployment** > **native** > **bundle** you will find both the Android and iOS bundles and assets.

### 8.3 Bundle and Asset Location

In your Mendix project folder you will find the files listed below depending on your platform.

#### 8.3.1 Android Bundle {#android-bundle}

In **deployment** > **native** > **bundle** > **android** > **assets** > **index.android.bundle**

#### 8.3.2 Android Assets {#android-assets}

In **deployment** > **native** > **bundle** > **android** > **res** > **(all folders and files)**

#### 8.3.3 iOS Bundle {#ios-bundle}

In **deployment** > **native** > **bundle** > **iOS** > **index.ios.bundle**

#### 8.3.4 iOS Assets {#ios-assets}

In **deployment** > **native** > **bundle** > **iOS** > **assets** > **(all folders and files)**

## License

Make it Native is open source software licensed under the [Apache-2 license](./LICENCE).

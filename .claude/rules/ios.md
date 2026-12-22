---
paths:
    - "ios/**"
---

Purpose: rules for the iOS project of the Make It Native developer app.

-   The workspace is `ios/DeveloperApp.xcworkspace` (open it, not the project file). The app target and scheme are `DeveloperApp`. Configuration is in `ios/DeveloperApp/Config/*.xcconfig`.
-   Pods: `bundle install` at the root, then `cd ios && bundle exec pod install`. Do not hand-edit `ios/Podfile.lock` (generated, denied by the settings). Check the Ruby and CocoaPods versions in `Gemfile` and `Gemfile.lock`.
-   Never commit `GoogleService-Info.plist`, Maps API keys, certificates or provisioning profiles. `ApiKeys.xcconfig` stays a placeholder; real keys go in your environment or an untracked file.
-   Keep the privacy manifest (`PrivacyInfo.xcprivacy`) in step with the libraries you add.
-   Edit the Xcode project only in Xcode and review the diff for unrelated reordering.
-   `ios/fastlane`: build with `bundle exec fastlane ci_build` (an unsigned Simulator build in `artifacts/`). `upload_testflight`, `beta`, `beta_manually`, `internal` and `install_dev_certificate` sign or upload; do not run them. Do not change signing settings in a feature branch. `upload_testflight` rewrites them in `ios/developerapp.xcodeproj` for its build; never commit that change.
-   CI pins the Xcode version in `.github/workflows/build.yml` (`XCODE_VERSION`, `IOS_RUNNER`, `IOS_SIMULATOR`) or, on lines without those variables, in `.github/actions/setup-ios/action.yml`. Change the runner and the simulator with it; `.github/workflows/README.md` says how.
-   Test on a simulator and a device. If the change touches a shared library, build Android too.

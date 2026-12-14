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
-   `ios/fastlane` signs and uploads builds. Do not run it or change signing settings in a feature branch.
-   Test on a simulator and a device. If the change touches a shared library, build Android too.

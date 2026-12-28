---
paths:
    - "android/**"
---

Purpose: rules for the Android project of the Make It Native developer app.

-   Open `android/` in Android Studio. The main variants are `productionDebug` and `productionRelease` (check `android/app/build.gradle` on your line).
-   Take the SDK, NDK, Kotlin and Gradle versions from `android/build.gradle`, `android/gradle.properties` and `android/gradle/wrapper/`. Do not copy them into docs.
-   Never commit `google-services.json`, keystores or Maps keys. The Maps key placeholder in the manifest stays a placeholder.
-   `android/fastlane`: build with `bundle exec fastlane ci_build` (an unsigned `productionRelease` APK in `artifacts/`). The other lanes in `android/fastlane/Fastfile` sign with the upload keystore or use the Google Play key; CI and maintainers run them.
-   `versionCode` and `versionName` in `android/app/build.gradle` are defaults that the signing lanes in `android/fastlane/Fastfile` override with Gradle properties. Keep the `project.hasProperty(...)` form.
-   Keep permissions minimal and justified in the pull request.
-   Windows builds can hit path-length limits; see the README section on the Windows long path limitation.
-   Test on an emulator and a device. If the change touches a shared library, build iOS too.

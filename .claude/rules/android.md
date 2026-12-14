---
paths:
    - "android/**"
---

Purpose: rules for the Android project of the Make It Native developer app.

-   Open `android/` in Android Studio. The main variants are `productionDebug` and `productionRelease` (check `android/app/build.gradle` on your line).
-   Take the SDK, NDK, Kotlin and Gradle versions from `android/build.gradle`, `android/gradle.properties` and `android/gradle/wrapper/`. Do not copy them into docs.
-   Never commit `google-services.json`, keystores or Maps keys. The Maps key placeholder in the manifest stays a placeholder.
-   `android/fastlane` builds and uploads. Do not run it.
-   Keep permissions minimal and justified in the pull request.
-   Windows builds can hit path-length limits; see the README section on the Windows long path limitation.
-   Test on an emulator and a device. If the change touches a shared library, build iOS too.

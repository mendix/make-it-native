---
paths:
    - "package.json"
    - "package-lock.json"
    - "patches/**"
---

Purpose: rules for `package.json`, the lockfile and `patches/`.

-   npm (`package-lock.json`). Change `package.json` and let npm update the lockfile; never edit it by hand (the settings deny it). See `postinstall` in `package.json` for what runs after an install.
-   Pin exact versions for native libraries. For `mendix-native`, check its entry in `package.json`: when it is a URL, point it only at a published archive.
-   Patch files in `patches/` are named after the package version they apply to. When you bump the package, regenerate the patch and delete the old one.
-   Native dependency parity: a library that widgets or the template use must also be in this app at a compatible version. Compare with native-template and native-widgets before you add, bump or remove one.
-   A bump of `react-native` or Hermes changes which Mendix bundles the app can load. Say so in `CHANGELOG.md`.
-   After a dependency change run `npm install`, `pod install` and build both platforms. List the lockfile and Podfile.lock changes in the pull request.

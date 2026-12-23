---
paths:
    - "android/app/src/main/assets/**"
    - "ios/DeveloperApp/SampleApps/**"
---

Purpose: rules for the bundled sample apps (zipped Mendix bundles shown in the app).

-   Android: `android/app/src/main/assets/sampleapps.zip` plus `sample_apps.json`. The zip root holds one folder per sample app; each folder name matches an `id` in `sample_apps.json`. Bump the version in `sample_apps.json` when the content changes.
-   iOS: `ios/DeveloperApp/SampleApps/Bundles/<id>/` with `index.bundle` and an `assets` folder, described by `config.json`.
-   Bundles are compiled for one Hermes bytecode version and one Mendix runtime. After a React Native, Hermes or Studio Pro upgrade, rebuild every sample app bundle for that version.
-   Generate bundles and assets with the Native Mobile Builder in local mode or with Studio Pro (the README section "Generating iOS & Android Native Bundles and Assets"). Do not edit a bundle by hand.
-   The files are binary or generated. Review sizes in the diff, and do not commit anything that contains customer data or keys.
-   Test each sample app on both platforms after an update.

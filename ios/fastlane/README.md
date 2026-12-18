fastlane documentation
----

# Installation

Make sure you have the latest version of the Xcode command line tools installed:

```sh
xcode-select --install
```

For _fastlane_ installation instructions, see [Installing _fastlane_](https://docs.fastlane.tools/#installing-fastlane)

# Available Actions

## iOS

### ios install_dev_certificate

```sh
[bundle exec] fastlane ios install_dev_certificate
```



### ios internal

```sh
[bundle exec] fastlane ios internal
```

Build an internal version for automation

It always uses v.0.0.0 and build number 0 by design

### ios debug_internal

```sh
[bundle exec] fastlane ios debug_internal
```

Builds and install DeveloperApp into the simulator

This will use iPhone 15 Pro simulator with OS 17.5

### ios ci_build

```sh
[bundle exec] fastlane ios ci_build
```

CI: unsigned Release build for the iOS Simulator (iPhone 17 Pro)

Output: artifacts/DeveloperApp-simulator.zip in the repository root

### ios upload_testflight

```sh
[bundle exec] fastlane ios upload_testflight
```

CI: signed App Store IPA uploaded to TestFlight (upload only, no tester groups)

Signing files from IOS_DISTRIBUTION_CERT_PATH / IOS_APPSTORE_PROFILE_PATH, API key from APP_STORE_CONNECT_API_KEY_* env vars

Build number = highest on TestFlight or in the project + 1. Pass dry_run:true to build without uploading

Output: artifacts/DeveloperApp.ipa and DeveloperApp.app.dSYM.zip in the repository root

### ios beta

```sh
[bundle exec] fastlane ios beta
```

Submit a new Beta Build to Apple TestFlight

This will also make sure the profile is up to date

### ios beta_manually

```sh
[bundle exec] fastlane ios beta_manually
```



### ios promote_to_production

```sh
[bundle exec] fastlane ios promote_to_production
```

Send appstore version to review

----

This README.md is auto-generated and will be re-generated every time [_fastlane_](https://fastlane.tools) is run.

More information about _fastlane_ can be found on [fastlane.tools](https://fastlane.tools).

The documentation of _fastlane_ can be found on [docs.fastlane.tools](https://docs.fastlane.tools).

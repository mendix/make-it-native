# Build Make It Native: signing assets and renewals

The [Build Make It Native](./build.yml) workflow signs and uploads the apps with assets stored as GitHub secrets. Some of these assets expire. When one expires, the upload jobs fail, so renew them before the dates below.

## What expires

| Asset | Expires | Used by | Secret(s) |
|---|---|---|---|
| iOS distribution certificate: Apple Distribution: Mendix Technology B.V. (BC32QNM6AD) | **27 Oct 2027**, then every year | TestFlight upload | `IOS_DISTRIBUTION_CERT_P12_BASE64`, `IOS_DISTRIBUTION_CERT_PASSWORD` |
| iOS App Store provisioning profile: Fastlane Github Make it Native ProvisioningProfile | **27 Oct 2027**, then every year, or as soon as its certificate is revoked | TestFlight upload | `IOS_APPSTORE_PROFILE_BASE64` |
| Apple Developer Program membership (team BC32QNM6AD) | Every year, on the membership renewal date | Everything on Apple's side | none |
| App Store Connect API key | Never (until revoked) | TestFlight upload | `APP_STORE_CONNECT_API_KEY_ID`, `APP_STORE_CONNECT_API_ISSUER_ID`, `APP_STORE_CONNECT_API_KEY_BASE64` |
| Google Play service account key: `fastlane-supply@mendix-developerapp.iam.gserviceaccount.com` | Never, unless a Google Cloud policy sets key expiry | Google Play upload | `GOOGLE_PLAY_JSON_KEY` |
| Android upload key, alias `key0` | 20 Jun 2048 | Every Android build | `ANDROID_UPLOAD_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_ALIAS`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEYSTORE_KEY_PASSWORD` |

Set a calendar reminder **one month before 27 Oct 2027** to renew the iOS certificate and profile together.

The workflow doesn't use an Apple **development** certificate. Developers only need their own development certificates to run the app on a device from Xcode. Those are managed in Xcode, not in this workflow.

## Where the secrets live

- **Repository secrets** are readable by every job, including pull request builds: the Android signing secrets, the Firebase configs and the Google Maps keys.
- **`production` environment secrets** are readable only by the upload jobs, and only after a required reviewer approves the run: the Google Play key, the iOS certificate and profile, and the App Store Connect API key. To see them, go to **Settings → Environments → production**.

Secret values can't be read back from GitHub. To renew one, create the new file and overwrite the secret. Run all commands below from the repository root, and keep the files in `ios/keystores/` or `android/keystores/`, which git ignores. When you're done, delete the local copies or move them to the team's password manager.

## Renew the iOS distribution certificate and profile (every year)

The profile is tied to one certificate, so a new certificate always needs a new profile too. If only the profile expires, start at step 4.

1. **Create a certificate signing request.** On a Mac, open Keychain Access and choose **Keychain Access → Certificate Assistant → Request a Certificate From a Certificate Authority**. Enter your email, choose **Saved to disk**, and save the `.certSigningRequest` file. Keychain Access stores the new private key in your login keychain.
2. **Create the certificate.** In [Certificates, Identifiers & Profiles](https://developer.apple.com/account/resources/certificates/list), click **+**, choose **Apple Distribution**, upload the request and download the `.cer` file. Double-click the file to add it to your keychain.
   - Don't revoke the old certificate until the new one is working. Revoking it immediately invalidates every profile that uses it.
   - Apple allows only a few distribution certificates per team. If you hit the limit, ask a team admin which old certificate can go.
3. **Export the certificate as `.p12`.** In Keychain Access, open **login → My Certificates**. Find the new "Apple Distribution: Mendix Technology B.V. (BC32QNM6AD)". It must show a private key underneath, which is the case on the Mac that created the request. Right-click it, choose **Export**, save it as `ios/keystores/Certificates.p12`, and set a strong password.
4. **Update the profile.** In [Profiles](https://developer.apple.com/account/resources/profiles/list), open **Fastlane Github Make it Native ProvisioningProfile**. Click **Edit**, select the **new** certificate, save, and download it as `ios/keystores/appstore.mobileprovision`.
   - If the profile has already expired, create a new one instead: click **+**, choose **App Store Connect**, then App ID `com.mendix.developerapp.native.mx10` and the new certificate. You can choose any name, because the lane reads it from the file.
5. **Check that the certificate and profile belong together.** This prints only public information:
   ```sh
   security cms -D -i ios/keystores/appstore.mobileprovision > /tmp/profile.plist
   /usr/libexec/PlistBuddy -c "Print :Name" -c "Print :ExpirationDate" -c "Print :Entitlements:application-identifier" /tmp/profile.plist
   python3 -I -c "import plistlib,hashlib; print('profile cert SHA-1:', hashlib.sha1(plistlib.load(open('/tmp/profile.plist','rb'))['DeveloperCertificates'][0]).hexdigest().upper())"
   read -rs P12_PASS && export P12_PASS   # type the .p12 password; it is not shown
   openssl pkcs12 -legacy -in ios/keystores/Certificates.p12 -passin env:P12_PASS -nokeys -clcerts | openssl x509 -noout -subject -enddate -fingerprint -sha1
   ```
   The two SHA-1 values must match. The application identifier must be `BC32QNM6AD.com.mendix.developerapp.native.mx10`. Keychain Access exports `.p12` files in a format that OpenSSL 3 reads only with `-legacy`.
6. **Update the secrets.** The password command prompts for the value without showing it.
   ```sh
   base64 -i ios/keystores/Certificates.p12 | gh secret set IOS_DISTRIBUTION_CERT_P12_BASE64 --env production
   gh secret set IOS_DISTRIBUTION_CERT_PASSWORD --env production
   base64 -i ios/keystores/appstore.mobileprovision | gh secret set IOS_APPSTORE_PROFILE_BASE64 --env production
   ```
7. **Verify.** You can either:
   - Run the workflow with **upload_to_testflight**, approve it, and check that the build appears in TestFlight. This uploads a real TestFlight build.
   - Run the lane locally without uploading. From `ios`, set `IOS_DISTRIBUTION_CERT_PATH`, `IOS_APPSTORE_PROFILE_PATH` and `IOS_DISTRIBUTION_CERT_PASSWORD`, then run `bundle exec fastlane upload_testflight dry_run:true`. Afterwards, revert the signing changes the lane makes with `git checkout ios/developerapp.xcodeproj/project.pbxproj`.
8. Once the new certificate works, you can revoke the old one, if nothing else still uses it.

## Rotate the App Store Connect API key (when needed)

The key doesn't expire. Rotate it if it may have leaked, or when the person who created it leaves the team.

1. In App Store Connect, go to **Users and Access → Integrations → App Store Connect API → Team Keys**. Click **+** and choose the **App Manager** role. Download the `.p8` file to `ios/keystores/`. Apple lets you download it only once. Note the **Key ID** and the **Issuer ID** shown on that page.
2. Update the secrets:
   ```sh
   gh secret set APP_STORE_CONNECT_API_KEY_ID --env production       # paste the Key ID
   gh secret set APP_STORE_CONNECT_API_ISSUER_ID --env production    # paste the Issuer ID
   base64 -i ios/keystores/AuthKey_<KEYID>.p8 | tr -d '\n' | gh secret set APP_STORE_CONNECT_API_KEY_BASE64 --env production
   ```
3. Verify with an **upload_to_testflight** run, then revoke the old key on the same page.

## Rotate the Google Play service account key (when needed)

The key doesn't expire. Rotate it if it may have leaked, or if Google Cloud reports that it is expiring.

1. In the [Google Cloud console](https://console.cloud.google.com/iam-admin/serviceaccounts), open project **mendix-developerapp**. Open `fastlane-supply@mendix-developerapp.iam.gserviceaccount.com`, then **Keys → Add key → Create new key → JSON**.
2. Update the secret:
   ```sh
   gh secret set GOOGLE_PLAY_JSON_KEY --env production < path/to/new-key.json
   ```
3. Check the connection without uploading anything:
   ```sh
   cd android && bundle exec fastlane run validate_play_store_json_key json_key:path/to/new-key.json
   ```
4. Delete the old key under **Keys** in Google Cloud, then delete the local JSON file.

The service account's access to the app is set in **Play Console → Users and permissions**, not in Google Cloud. A new key doesn't change that access.

## Android upload key (valid until 2048)

There's nothing to renew. If the keystore or its passwords are lost or leaked:
1. Create a new upload key.
2. Ask Google to reset it in **Play Console → Test and release → App integrity → App signing → Request upload key reset**.
3. Once Google confirms, update the 4 `ANDROID_*` secrets:
   ```sh
   base64 -i android/keystores/upload.keystore | gh secret set ANDROID_UPLOAD_KEYSTORE_BASE64
   gh secret set ANDROID_KEYSTORE_ALIAS
   gh secret set ANDROID_KEYSTORE_PASSWORD
   gh secret set ANDROID_KEYSTORE_KEY_PASSWORD
   ```
4. The SHA-256 of the new upload certificate must match **Upload key certificate** on the App signing page.

## Other recurring updates

These aren't secrets, but they come back every year and can block uploads:

- **Apple's minimum Xcode for uploads.** Each spring, App Store Connect starts requiring a newer Xcode and SDK. The workflow pins Xcode 26.4 with `XCODE_VERSION` at the top of [`build.yml`](build.yml). When Apple raises the minimum, or the GitHub macOS runner image drops that Xcode, update it there, together with the two values next to it. `IOS_RUNNER` is the runner image that has that Xcode. For example, Xcode 27 is on `xcode-27`, not `macos-26`. `IOS_SIMULATOR` is an iPhone simulator that exists for that Xcode. For example, the Xcode 27 image has no iPhone 17 Pro, so use iPhone 18 Pro. Check the [runner image readmes](https://github.com/actions/runner-images/tree/main/images/macos) for both. The setup step picks `Xcode_<XCODE_VERSION>.app`, so use a version the image lists, such as `27.2`. Some images point a version at a release candidate. In that case the step shows a warning.
- **Google Play's target API level.** Each year, usually by 31 August, app updates must target a recent Android API level. Raise `targetSdkVersion` in [`android/build.gradle`](../../android/build.gradle) in time.
- **Google Maps keys.** `ANDROID_GOOGLE_MAPS_API_KEY` and `IOS_GOOGLE_MAPS_API_KEY` don't expire, but they currently hold placeholder values. Set the real keys with `gh secret set <NAME>`.

## Releases and the version bump PR

Start a manual run on the branch you release from, for example `mx/11.18`: **Actions → Build Make It Native → Run workflow**, or `gh workflow run build.yml --ref mx/11.18 -f create_github_release=true -f version_bump=patch`. A reviewer of the `production` environment approves the run before anything is signed or uploaded.

The run uses the workflow and lanes of the branch you select, so that branch needs them. After a change to the pipeline on `main`, merge `main` into the `mx/x.y` branches you still release from, as in [#308](https://github.com/mendix/make-it-native/pull/308) for `mx/11.18`. The **Run workflow** form shows the inputs of the selected branch: if `create_github_release` or `version_bump` is missing, that branch doesn't have this version yet.

| Input | What it does |
|---|---|
| `upload_to_play` | Uploads the signed AAB to the Google Play internal testing track |
| `upload_to_testflight` | Uploads the signed IPA to TestFlight, without assigning testers |
| `create_github_release` | Creates a **draft** GitHub Release with the signed APK and AAB |
| `version_bump` | `none` keeps the version in `package.json` (`store-versions`). `patch`, `minor` or `major` raises it first, for example 11.18.0 → 11.18.1, 11.19.0 or 12.0.0. Only allowed together with an upload or a release. |

**The GitHub Release.**
- **What it contains:** the same build as the Play upload when both are selected.
  - Tag `v<version>` and title "Make it Native v<version>".
  - Assets `Make-it-native-v<version>.apk` / `.aab`.
  - Notes "This version is compatible with Mendix <major.minor>."
- **Before the build starts:** the run checks that no release or tag `v<version>` exists, drafts included. If one exists, it stops before the long build. Pick a `version_bump`, or delete the old draft.
- **Publishing:** the draft is only visible to people with write access. Review it on the **Releases** page, edit the notes if needed, and click **Publish release**. Publishing creates the tag on the commit that was built.

**The version bump PR.** After a successful upload or release, the `bump-pr` job opens a PR into the run's branch, or updates the one that is already open.
- **The branch:** `ci/bump-versions/<branch>`.
- **What it writes:** the version and build number that were used, into these files:
  - `package.json` (`store-versions`)
  - `android/app/build.gradle` (`versionCode` / `versionName`)
  - `ios/developerapp.xcodeproj/project.pbxproj` (`CURRENT_PROJECT_VERSION` / `MARKETING_VERSION`)
- **If the draft release fails:** Android is only bumped when the same run also uploaded to Google Play, and then the PR says that the release wasn't created. A release-only run whose draft fails opens no PR.
- **Several runs before a merge:** values are never lowered, and a platform that wasn't uploaded is left as it is. So an iOS-only run keeps the Android bump of an earlier run that isn't merged yet.
- **No PR build:** GitHub Actions opens the PR, so the PR build doesn't run on it. It still needs one approval.
- **Merge it before the next release**, so the next build starts from these numbers.
- **The script:** the job calls [`scripts/bump-versions.mjs`](../../scripts/bump-versions.mjs). You can also run it locally: `node scripts/bump-versions.mjs read` prints the current values.

## FAQ

### Which build number does an upload get?

Each upload asks the store which numbers are already in use and takes the next one. The value in the project files only counts when it's higher than everything in the store.

- **Android:** version code = the highest of `versionCode` in `android/app/build.gradle` and the version codes on the production, beta, alpha and internal tracks, plus 1. For example, if `build.gradle` says 639 and Play already has 640 on internal, the upload gets **641**.
- **iOS:** build number = the highest of `CURRENT_PROJECT_VERSION` in the Xcode project, the latest TestFlight build of any version, and the latest build of the current version, plus 1. For example, if TestFlight already has 641, the upload gets **642**.

The file value only matters in two cases:
- **Builds without an upload** (PR builds and manual runs without `upload_to_play`, `upload_to_testflight` or `create_github_release`) use the file value as it is. Those artifacts are only for testing and never go to a store, so it doesn't matter that the number is already taken.
- **The file is higher than the store:** then the file value + 1 is used. Raise the value in the file to jump ahead on purpose.

A draft GitHub Release also counts as an Android upload: its version code is the highest on Google Play + 1, the same as for a Play upload. After each upload or release, the [version bump PR](#releases-and-the-version-bump-pr) writes the numbers that were used back into the files.

Google Play also refuses any version code that was ever uploaded, including drafts that were discarded and releases that a newer one replaced. The lane only sees the releases currently on the four tracks. If an upload fails with "version code … has already been used", raise `versionCode` in `android/app/build.gradle` above the highest code ever uploaded and run it again.

### Which files does a run produce, and where are they?

Each job uploads its output as a workflow artifact. Open the run on the **Actions** tab and scroll to **Artifacts** at the bottom of the summary page, or run `gh run download <run-id> -n <artifact-name>`.

| Job | Runs on | Artifact | Contents |
|---|---|---|---|
| Android (signed Release APK + AAB) | PRs, and manual runs without `upload_to_play` and `create_github_release` | `android-release-signed` | Signed AAB and signed APK. On PRs, the native code is built for **arm64-v8a only** |
| Android (signed release for Google Play / GitHub Release) | Manual runs with `upload_to_play` or `create_github_release` | `android-release` | The signed AAB and APK that were uploaded or attached to the release |
| iOS (unsigned Release Simulator build) | PRs, and manual runs without `upload_to_testflight` | `ios-simulator-release` | Unsigned `.app` for the iOS Simulator, zipped |
| iOS (upload IPA to TestFlight) | Manual runs with `upload_to_testflight` | `ios-testflight` | The signed IPA that was uploaded, and its dSYM |

PR builds compile the C++ code only for arm64-v8a, which roughly halves the Android build. Their APK runs on real phones and on ARM emulators, including Android Studio on Apple Silicon Macs, but not on x86 emulators. Manual runs, the Play upload and GitHub Releases build all four ABIs from `reactNativeArchitectures` in `android/gradle.properties`. To limit the ABIs in a local build, set `ANDROID_ABIS`, for example `ANDROID_ABIS=arm64-v8a bundle exec fastlane signed_build`.

The Android files are signed with the upload key. Both Android jobs check the signatures (`apksigner` and `keytool`) before they upload them. iOS outside TestFlight is an unsigned Simulator build. An App Store-signed IPA only installs through TestFlight.

The artifacts are kept for **14 days**, which is set in `build.yml` and capped by the repository's retention setting (**Settings → Actions → General → Artifact and log retention**, now 14 days). Since October 2026, that setting also removes the workflow runs and PR checks themselves after the same period. A workflow that isn't on `main` and has no runs left disappears from the workflow list and can't be dispatched until it runs again.

This repository is public, so any logged-in GitHub user can download the artifacts while they exist, including the signed APK and AAB. They're signed with the upload key, not the Play app-signing key.

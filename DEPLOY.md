# [App Name] — Release Runbook

## One-Time Setup

### 1. Create the app in App Store Connect
[appstoreconnect.apple.com](https://appstoreconnect.apple.com) → My Apps → `+` → New App
- Bundle ID: `FILL_IN_BUNDLE_ID`
- SKU: same as slug

### 2. Get an App Store Connect API key
ASC → Users and Access → Integrations → Keys → `+` (App Manager role)
Download the `.p8` → save to `~/.appstoreconnect/`

Add to `~/.zshrc` (one key works for all your apps on the same account):
```bash
export FASTLANE_API_KEY_ID="XXXXXXXXXX"
export FASTLANE_API_KEY_ISSUER_ID="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
export FASTLANE_API_KEY_FILEPATH="$HOME/.appstoreconnect/AuthKey_XXXXXXXXXX.p8"
```

### 3. Link to EAS (optional, for cloud builds)
```bash
cd <app-dir>
eas login
eas init
```

---

## Every Release

### TestFlight (beta)
```bash
./scripts/release.sh --beta
```

### App Store (full release)
```bash
./scripts/release.sh
```

### Build only
```bash
./scripts/release.sh --build-only
```

### Skip prebuild (ios/ already up to date)
```bash
./scripts/release.sh --skip-prebuild --beta
```

---

## What the release script does

1. `expo prebuild --platform ios` — sync `app.config.ts` → native `ios/` project
2. `pod install` — install CocoaPods
3. `fastlane build` — increment build number, archive with Xcode
4. `fastlane beta` or `fastlane release` — upload + submit

---

## Fastlane lanes

| Lane | Command | What it does |
|------|---------|-------------|
| `build` | `fastlane build` | Archive only |
| `beta` | `fastlane beta` | Build + TestFlight |
| `release` | `fastlane release` | Build + App Store review |
| `metadata` | `fastlane metadata` | Push metadata/screenshots only |
| `bump` | `fastlane bump type:minor` | Bump version (patch/minor/major) |

---

## Troubleshooting

**Prebuild fails — plugin error**
Check `app.config.ts` plugins. Run: `npx expo prebuild --platform ios --clean`

**Pod install fails**
```bash
cd ios && pod repo update && pod install
```

**`latest_testflight_build_number` fails**
App must exist in App Store Connect before first build. Create it there first.

**API key auth fails**
Verify env vars are exported: `echo $FASTLANE_API_KEY_ID`

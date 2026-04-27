# CLAUDE.md

## Project

[APP_NAME] — [one-line description]

## Customisation Checklist (do this first on every new app)

- [ ] `app.config.ts` — update `APP_NAME`, `BUNDLE_ID`, `SLUG`
- [ ] `eas.json` — fill in `appleId`, `ascAppId`, `appleTeamId`
- [ ] `fastlane/Appfile` — fill in `app_identifier` and `team_id`
- [ ] `fastlane/Fastfile` — update `APP_NAME`, `SCHEME`, `XCWORKSPACE`, `XCODEPROJ`
- [ ] `fastlane/metadata/en-US/` — write real name, subtitle, description, keywords
- [ ] `assets/` — replace placeholder icon/splash with real app assets
- [ ] `package.json` — update `name` and `version`
- [ ] `DEPLOY.md` — update bundle ID and app name

## Tech Stack

- **React Native** 0.77 + **Expo** SDK 54
- **TypeScript** strict mode, path aliases (`@/*`)
- **expo-router** for file-based routing
- **expo-sqlite** for local-first data
- **NativeWind** (Tailwind CSS) for styling
- **expo-notifications** for local push notifications
- **expo-local-authentication** for Face ID / biometrics

## Architecture

- `app/` — Expo Router screens
  - `_layout.tsx` — Root: SQLiteProvider + AuthGate + Stack
  - `(tabs)/` — Bottom tab navigation
  - `onboarding/` — First-run onboarding flow (set `onboarding_completed` to skip)
  - `settings.tsx` — Settings modal
- `components/` — Reusable UI components
- `constants/theme.ts` — Colors + tint() helper
- `db/` — SQLite schema + query functions (one file per domain table)
- `hooks/` — Data hooks (one hook per domain, uses `useFocusEffect` to reload on tab focus)
- `lib/` — Generic utility functions
- `services/` — Side-effect services (notifications, network, AI)
- `types/` — Shared TypeScript interfaces

## Patterns to follow

**Adding a new screen:**
1. Create `app/screen-name.tsx`
2. Add to Stack in `app/_layout.tsx` if needed

**Adding a new data domain (e.g. "tasks"):**
1. Add table to `db/schema.ts`
2. Create `db/tasks.ts` with query functions
3. Create `hooks/useTasks.ts` — fetches on mount + focus, exposes add/update/remove
4. Use hook in screens

**Styling:**
- Use NativeWind `className` for layout and spacing
- Use `style={{ ... }}` with `colors.*` from `constants/theme.ts` for dynamic colors
- Use `tint(color, 0.1)` for semi-transparent backgrounds

**AuthGate:**
- `enabled={false}` by default — set to `true` to require biometrics on app launch

**Onboarding:**
- Gate is in `app/_layout.tsx` — check `onboarding_completed` from settings DB
- Redirect to `/onboarding` if not complete; call `setSetting(db, 'onboarding_completed', 'true')` to finish

## Commands

```bash
npx expo start                    # dev server
npx expo start --port 8082        # alt port if 8081 is taken
npx expo run:ios                  # run on iOS simulator
npx expo prebuild --platform ios  # regenerate ios/ (run after app.config.ts changes)
npx tsc --noEmit                  # type check
```

## Release

See `DEPLOY.md` for full runbook.

```bash
./scripts/release.sh --beta   # TestFlight
./scripts/release.sh          # App Store
```

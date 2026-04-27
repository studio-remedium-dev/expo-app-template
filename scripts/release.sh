#!/usr/bin/env bash
# =============================================================================
# release.sh — Build and submit an Expo app to the App Store via fastlane
# =============================================================================
#
# USAGE:
#   ./scripts/release.sh [OPTIONS]
#
# OPTIONS:
#   --beta           Upload to TestFlight only (default: full App Store release)
#   --build-only     Archive only, no upload
#   --skip-prebuild  Skip expo prebuild (use existing ios/ dir)
#   --skip-pods      Skip pod install
#
# FIRST-TIME SETUP:
#   1. Create app in App Store Connect (bundle ID must match app.config.ts)
#   2. Get API key: ASC → Users → Integrations → Keys → App Manager role
#   3. Set env vars in ~/.zshrc:
#        export FASTLANE_API_KEY_ID="..."
#        export FASTLANE_API_KEY_ISSUER_ID="..."
#        export FASTLANE_API_KEY_FILEPATH="~/.appstoreconnect/AuthKey_....p8"
#   4. brew install fastlane
#
# =============================================================================
set -euo pipefail

BETA=false
BUILD_ONLY=false
SKIP_PREBUILD=false
SKIP_PODS=false

while [[ $# -gt 0 ]]; do
  case "$1" in
    --beta)          BETA=true;          shift ;;
    --build-only)    BUILD_ONLY=true;    shift ;;
    --skip-prebuild) SKIP_PREBUILD=true; shift ;;
    --skip-pods)     SKIP_PODS=true;     shift ;;
    *) echo "Unknown option: $1" >&2; exit 1 ;;
  esac
done

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$DIR"

BLUE='\033[0;34m'; GREEN='\033[0;32m'; RED='\033[0;31m'; NC='\033[0m'
info()    { echo -e "${BLUE}▶${NC} $*"; }
success() { echo -e "${GREEN}✓${NC} $*"; }
error()   { echo -e "${RED}✗${NC} $*" >&2; exit 1; }

# ── Preflight ─────────────────────────────────────────────────────────────────
command -v fastlane >/dev/null 2>&1 || error "fastlane not installed: brew install fastlane"
[[ -n "${FASTLANE_API_KEY_ID:-}" ]]       || error "FASTLANE_API_KEY_ID not set"
[[ -n "${FASTLANE_API_KEY_ISSUER_ID:-}" ]] || error "FASTLANE_API_KEY_ISSUER_ID not set"
[[ -n "${FASTLANE_API_KEY_FILEPATH:-}" ]]  || error "FASTLANE_API_KEY_FILEPATH not set"

# ── Prebuild ──────────────────────────────────────────────────────────────────
if [[ "$SKIP_PREBUILD" == false ]]; then
  info "Running expo prebuild..."
  APP_ENV=production npx expo prebuild --platform ios --non-interactive
  success "Prebuild done"
fi

# ── CocoaPods ─────────────────────────────────────────────────────────────────
if [[ "$SKIP_PODS" == false ]]; then
  info "Installing CocoaPods..."
  cd ios && pod install --repo-update && cd ..
  success "Pods installed"
fi

# ── Fastlane ──────────────────────────────────────────────────────────────────
if [[ "$BUILD_ONLY" == true ]]; then
  info "Building (no upload)..."
  fastlane build
elif [[ "$BETA" == true ]]; then
  info "Building and uploading to TestFlight..."
  fastlane beta
else
  info "Building and submitting for App Store review..."
  fastlane release
fi

success "Done!"

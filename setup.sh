#!/usr/bin/env bash
# =============================================================================
# setup.sh — Configure this app from the template
# Run once after cloning: ./setup.sh
# =============================================================================
set -euo pipefail

BLUE='\033[0;34m'; GREEN='\033[0;32m'; YELLOW='\033[1;33m'; BOLD='\033[1m'; NC='\033[0m'
info()    { echo -e "${BLUE}▶${NC} $*"; }
success() { echo -e "${GREEN}✓${NC} $*"; }
prompt()  { echo -e "${BOLD}$*${NC}"; }

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$DIR"

echo ""
echo -e "${BOLD}Expo App Setup${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# ── Gather inputs ─────────────────────────────────────────────────────────────
prompt "App name (e.g. Quit Gambling):"
read -r APP_NAME
[[ -n "$APP_NAME" ]] || { echo "App name required"; exit 1; }

# Auto-derive slug: lowercase, spaces → hyphens
SLUG=$(echo "$APP_NAME" | tr '[:upper:]' '[:lower:]' | tr ' ' '-' | tr -cd '[:alnum:]-')
prompt "Slug [$SLUG]:"
read -r INPUT_SLUG
SLUG="${INPUT_SLUG:-$SLUG}"

# Auto-derive bundle ID base
BUNDLE_BASE="com.remediumdev.$(echo "$SLUG" | tr -d '-')"
prompt "Bundle ID [$BUNDLE_BASE]:"
read -r INPUT_BUNDLE
BUNDLE_ID="${INPUT_BUNDLE:-$BUNDLE_BASE}"

# Apple Team ID (pre-filled from your account)
DEFAULT_TEAM="96D2F255U7"
prompt "Apple Team ID [$DEFAULT_TEAM]:"
read -r INPUT_TEAM
TEAM_ID="${INPUT_TEAM:-$DEFAULT_TEAM}"

# Apple ID
DEFAULT_APPLE_ID="stephane@remediumdev.com"
prompt "Apple ID [$DEFAULT_APPLE_ID]:"
read -r INPUT_APPLE_ID
APPLE_ID="${INPUT_APPLE_ID:-$DEFAULT_APPLE_ID}"

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "  App Name:  ${BOLD}$APP_NAME${NC}"
echo -e "  Slug:      ${BOLD}$SLUG${NC}"
echo -e "  Bundle ID: ${BOLD}$BUNDLE_ID${NC}"
echo -e "  Team ID:   ${BOLD}$TEAM_ID${NC}"
echo -e "  Apple ID:  ${BOLD}$APPLE_ID${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
read -rp "Looks good? [Y/n] " confirm
[[ "${confirm:-Y}" =~ ^[Yy]?$ ]] || { echo "Aborted."; exit 0; }

# ── Derive Xcode names (PascalCase, no spaces) ────────────────────────────────
# e.g. "Quit Gambling" → "QuitGambling"
XCODE_NAME=$(echo "$APP_NAME" | tr -d ' ')

# ── Find/replace in all text files ───────────────────────────────────────────
info "Replacing placeholders..."

replace_in_files() {
  local OLD="$1"
  local NEW="$2"
  # All text files, skip .git and node_modules
  grep -rl "$OLD" . \
    --exclude-dir=.git \
    --exclude-dir=node_modules \
    --exclude-dir=ios \
    --exclude-dir=android \
    --exclude="*.png" \
    --exclude="*.jpg" \
    --exclude="*.ico" \
    2>/dev/null \
  | while read -r file; do
      sed -i '' "s|${OLD}|${NEW}|g" "$file"
    done
}

replace_in_files "AppName"               "$XCODE_NAME"
replace_in_files "app-name"              "$SLUG"
replace_in_files "App Name"              "$APP_NAME"
replace_in_files "com.yourcompany.appname" "$BUNDLE_ID"
replace_in_files "FILL_IN_BUNDLE_ID"     "$BUNDLE_ID"
replace_in_files "FILL_IN_TEAM_ID"       "$TEAM_ID"
replace_in_files "FILL_IN_APPLE_ID"      "$APPLE_ID"

success "Placeholders replaced"

# ── Update package.json name ──────────────────────────────────────────────────
info "Updating package.json..."
sed -i '' "s|\"name\": \".*\"|\"name\": \"$SLUG\"|" package.json
success "package.json updated"

# ── Install deps ──────────────────────────────────────────────────────────────
if command -v pnpm >/dev/null 2>&1; then
  info "Installing dependencies with pnpm..."
  pnpm install
elif command -v npm >/dev/null 2>&1; then
  info "Installing dependencies with npm..."
  npm install
fi
success "Dependencies installed"

# ── Git init ──────────────────────────────────────────────────────────────────
if [[ ! -d ".git" ]]; then
  info "Initialising git repo..."
  git init
  git add .
  git commit -m "Initial commit: $APP_NAME from expo-app-template"
  success "Git repo initialised"
fi

echo ""
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN}  $APP_NAME is ready!${NC}"
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
echo "  Next steps:"
echo "  1. Replace assets/icon.png with your app icon (1024×1024)"
echo "  2. Replace assets/splash-icon.png with your splash (1284×2778)"
echo "  3. Create the app in App Store Connect"
echo "  4. Run: npx expo start"
echo ""
echo "  When ready to release:"
echo "  ./scripts/release.sh --beta   # TestFlight"
echo "  ./scripts/release.sh          # App Store"
echo ""

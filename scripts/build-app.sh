#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
if [ "$#" -eq 0 ]; then
    identity=$(git config --local --get bloodtab.signingIdentity || true)
    if ! printf '%s\n' "$identity" | grep -Eq '^[[:xdigit:]]{40}$'; then
        echo "Set bloodtab.signingIdentity to your personal certificate fingerprint. See CONTRIBUTING.md." >&2
        exit 1
    fi
elif [ "$#" -eq 2 ] && [ "$1" = --release ] && printf '%s\n' "$2" | grep -Eq '^v[0-9]+\.[0-9]+\.[0-9]+$'; then
    identity="BloodTab Release"
    version=${2#v}
else
    echo "Usage: $0 [--release vMAJOR.MINOR.PATCH]" >&2
    exit 1
fi
app=build/BloodTab.app
icons=build/BloodTab.iconset
mkdir -p "$app/Contents/MacOS" "$app/Contents/Resources" "$icons"
plutil -lint src/mac/Info.plist
cp src/mac/Info.plist "$app/Contents/Info.plist"
if [ -n "${version:-}" ]; then
    plutil -replace CFBundleShortVersionString -string "$version" "$app/Contents/Info.plist"
    plutil -replace CFBundleVersion -string "$version" "$app/Contents/Info.plist"
fi
blood build bloodtab.main --release -o "$app/Contents/MacOS/BloodTab"
sips -s format png assets/icons/BloodTab.svg --out build/BloodTab.png >/dev/null
for size in 16 32 128 256 512; do
    base="$icons/icon_${size}x${size}"
    sips -z "$size" "$size" build/BloodTab.png --out "$base.png" >/dev/null
    double=$((size * 2))
    sips -z "$double" "$double" build/BloodTab.png --out "$base@2x.png" >/dev/null
done
iconutil -c icns "$icons" -o "$app/Contents/Resources/BloodTab.icns"
sips -s format png assets/icons/MenuBarIcon.svg --out build/MenuBarIcon.png >/dev/null
sips -z 18 20 build/MenuBarIcon.png --out "$app/Contents/Resources/MenuBarIconTemplate.png" >/dev/null
sips -z 36 40 build/MenuBarIcon.png --out "$app/Contents/Resources/MenuBarIconTemplate@2x.png" >/dev/null
codesign --force --options runtime --sign "$identity" "$app"
codesign --verify --strict "$app"

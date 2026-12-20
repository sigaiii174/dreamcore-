set -eu
node build.cjs
app="Mac/Still Hour.app"
mkdir -p "$app/Contents/MacOS" "$app/Contents/Resources" Windows
cp 'Still Hour.html' node_modules/three/LICENSE "$app/Contents/Resources/"
cp 'Still Hour.html' node_modules/three/LICENSE Windows/
cat > "$app/Contents/Info.plist" <<'PLIST'
<?xml version="1.0" encoding="UTF-8"?>
<plist version="1.0"><dict>
<key>CFBundleExecutable</key><string>StillHour</string>
<key>CFBundleIdentifier</key><string>local.stillhour.dream</string>
<key>CFBundlePackageType</key><string>APPL</string>
<key>CFBundleVersion</key><string>1</string>
<key>CFBundleName</key><string>Still Hour</string>
</dict></plist>
PLIST
swiftc -O mac.swift -o "$app/Contents/MacOS/StillHour"
codesign --force --sign - "$app"
codesign --verify "$app"
ditto -c -k --keepParent "$app" StillHour-macOS.zip
if [ "${1:-}" = mac ]; then exit 0; fi
x86_64-w64-mingw32-gcc -Os -s -municode -mwindows windows.c -lshell32 -o 'Windows/Still Hour.exe'
file "$app/Contents/MacOS/StillHour" Windows/*.exe
ditto -c -k --keepParent Windows StillHour-Windows.zip

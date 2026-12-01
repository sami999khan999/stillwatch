#!/bin/sh
# Installs the helper that lets the floating player's bar move its window on
# Hyprland (Wayland doesn't let Chrome move its own windows). Linux only;
# other systems don't need it.
#   sh tools/float-host/install.sh <extension id>
# The id is on chrome://extensions (Developer mode), under the extension.
set -eu
ID="${1:?usage: install.sh <extension id>}"
NAME="com.ytt.float_host"
DEST="$HOME/.local/share/youtube-time-tracker"
mkdir -p "$DEST"
cp "$(dirname "$0")/ytt_float_host.py" "$DEST/ytt_float_host.py"
chmod +x "$DEST/ytt_float_host.py"
for dir in "$HOME/.config/google-chrome" "$HOME/.config/google-chrome-beta" "$HOME/.config/chromium" "$HOME/.config/BraveSoftware/Brave-Browser"; do
  [ -d "$dir" ] || continue
  mkdir -p "$dir/NativeMessagingHosts"
  cat > "$dir/NativeMessagingHosts/$NAME.json" <<EOF
{
  "name": "$NAME",
  "description": "YouTube Time Tracker: moves the floating player window on Hyprland",
  "path": "$DEST/ytt_float_host.py",
  "type": "stdio",
  "allowed_origins": ["chrome-extension://$ID/"]
}
EOF
  echo "Installed for $dir"
done

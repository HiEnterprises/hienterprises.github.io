#!/bin/sh
# Shrinks wallpapers from HiOSMobile for the website (Mac only). For example:
#   npm run add-wallpaper ../harmony-main/app/public/assets/backgrounds/rose*.webp
cd "$(dirname "$0")/../public/assets/backgrounds" || exit 1

# Even sizes only: browsers can't show these pictures with an odd height
shrink() {
  width=$(sips -g pixelWidth "$1" | awk '/pixelWidth/ {print $2}')
  height=$(sips -g pixelHeight "$1" | awk '/pixelHeight/ {print $2}')
  new=$3
  [ "$width" -lt "$new" ] && new=$((width / 2 * 2))
  sips -s format avif -s formatOptions 55 \
    --resampleHeightWidth $((height * new / width / 2 * 2)) "$new" \
    "$1" --out "$2.avif" >/dev/null 2>&1 || echo "Couldn't convert $1"
}

for file in "$@"; do
  case $file in /*) ;; *) file="$INIT_CWD/$file" ;; esac
  name=$(basename "$file" .webp | sed 's/^backgroundimage/default/')
  shrink "$file" "$name" 2560
  shrink "$file" "$name-small" 400
  echo "Added $name"
done

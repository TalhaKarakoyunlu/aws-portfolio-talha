#!/usr/bin/env bash
# Rebuilds src/assets/fonts from the @fontsource-variable packages. Needs: pip install fonttools brotli
set -euo pipefail
cd "$(dirname "$0")/.."
out=src/assets/fonts
inter=node_modules/@fontsource-variable/inter/files
mono=node_modules/@fontsource-variable/jetbrains-mono/files
turkish="U+011E-011F,U+0130,U+015E-015F"

pyftsubset "$inter/inter-latin-wght-normal.woff2" --flavor=woff2 \
  --unicodes="U+0000-00FF,U+0130-0131,U+011E-011F,U+015E-015F,U+0152-0153,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212" \
  --layout-features='kern,liga,calt,ss01,cv11,tnum' --output-file="$out/inter-latin.woff2"
pyftsubset "$inter/inter-latin-ext-wght-normal.woff2" --flavor=woff2 --unicodes="$turkish" \
  --layout-features='kern' --output-file="$out/inter-turkish.woff2"
pyftsubset "$mono/jetbrains-mono-latin-wght-normal.woff2" --flavor=woff2 \
  --unicodes="U+0020-007E,U+00A0-00FF,U+0131,U+2013-2014,U+2018-201D,U+2026,U+2192" \
  --layout-features='kern' --output-file="$out/jetbrains-mono-latin.woff2"
pyftsubset "$mono/jetbrains-mono-latin-ext-wght-normal.woff2" --flavor=woff2 --unicodes="$turkish" \
  --layout-features='kern' --output-file="$out/jetbrains-mono-turkish.woff2"

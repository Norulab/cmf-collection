#!/bin/sh
set -eu
: "${FMC:?Path to FMC checkout required}"
: "${TOOLS:?Path to npm tools required}"
"$TOOLS/node_modules/.bin/esbuild" compiler.mjs --bundle --platform=node --format=esm \
  --alias:@fmc="$FMC/src/lib/modules/editor/core" --external:@napi-rs/canvas --outfile="$TOOLS/compiler.mjs"
for name in quai-08 balise magnetique motel-59 ligne-de-fuite; do
  mkdir -p "dist/$name/qa"
  python3 assets.py "$name" "assets/$name"
  node "$TOOLS/compiler.mjs" "assets/$name" "dist/$name"
done

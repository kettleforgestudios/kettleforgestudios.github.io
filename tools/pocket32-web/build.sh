#!/usr/bin/env bash
# Builds assets/play/pocket32.wasm, the website's Pocket 32 player, from Kernelcade's own
# Pocket 32 core (SkyEmu GBA core, MIT, with the open-source Cult-of-GBA BIOS, MIT).
#
# Needs: clang with the wasm32 target, wasm-ld, and WASI libc
#   (Ubuntu: apt-get install clang lld wasi-libc libclang-rt-18-dev-wasm32)
# and a checkout of the Kernelcade repository.
#
# Usage: tools/pocket32-web/build.sh /path/to/kernelcade
set -euo pipefail
KC=${1:?path to a kernelcade checkout}
SKY="$KC/app/src/main/cpp/third_party/skyemu"
HERE=$(cd "$(dirname "$0")" && pwd)
OUT="$HERE/../../assets/play/pocket32.wasm"
# -mexec-model=reactor: a library the page calls into, not a program with main().
clang --target=wasm32-wasi --sysroot=/usr -isystem /usr/include/wasm32-wasi -O3 -w \
  -mexec-model=reactor -I"$SKY" "$HERE/web.c" "$SKY/kc_gba.c" \
  -Wl,--export-dynamic -Wl,-z,stack-size=1048576 -o "$OUT"
echo "built $OUT ($(wc -c < "$OUT") bytes)"

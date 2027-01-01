#!/bin/sh
set -eu
cd "$(dirname "$0")"
rustc --target wasm32-unknown-unknown -O --crate-type cdylib --edition=2021 \
  -C panic=abort -C codegen-units=1 -C lto=yes -C strip=symbols \
  -o palm.wasm palm.rs

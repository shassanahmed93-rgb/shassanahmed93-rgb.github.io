#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"
mkdir -p evidence
expect_failure() {
  local name="$1" fixture="$2" exception_file="$3"
  if conftest test "$fixture" --policy policy --data "$exception_file" >"evidence/$name.txt" 2>&1; then
    echo "ERROR: $name unexpectedly passed"; cat "evidence/$name.txt"; exit 1
  fi
  echo "PASS: $name correctly blocked"
}
expect_success() {
  local name="$1" fixture="$2" exception_file="$3"
  if ! conftest test "$fixture" --policy policy --data "$exception_file" >"evidence/$name.txt" 2>&1; then
    echo "ERROR: $name unexpectedly failed"; cat "evidence/$name.txt"; exit 1
  fi
  echo "PASS: $name correctly accepted"
}
expect_failure "01-blocked-no-exception" "fixtures/insecure-plan.json" "exceptions/approved.json"
expect_success "02-approved-active-exception" "fixtures/active-exception-plan.json" "exceptions/approved.json"
expect_failure "03-expired-exception" "fixtures/expired-exception-plan.json" "exceptions/expired.json"
echo "All exception-lifecycle expectations behaved correctly."

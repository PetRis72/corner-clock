
#!/usr/bin/env bash

# Corner Clock RPM build script
# SPDX-License-Identifier: GPL-3.0-or-later
# Copyright (C) 2026 Peter Risberg

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

SPEC="$ROOT/packaging/rpm/corner-clock.spec"
DIST="$ROOT/dist"
TOPDIR="$DIST/rpmbuild"

VERSION="$(rpmspec -q --srpm --qf '%{version}' "$SPEC")"
NAME="corner-clock"
TAG="v${VERSION}"

echo "========================================"
echo " Corner Clock RPM Builder"
echo " Version: ${VERSION}"
echo "========================================"

for cmd in git rpmbuild rpmspec gzip; do
    if ! command -v "$cmd" >/dev/null 2>&1; then
        echo "Error: Required command not found: $cmd"
        exit 1
    fi
done

if ! git -C "$ROOT" rev-parse \
    --verify "${TAG}^{commit}" >/dev/null 2>&1; then
    echo "Error: Git tag ${TAG} does not exist."
    exit 1
fi

mkdir -p "$TOPDIR"/{BUILD,BUILDROOT,RPMS,SOURCES,SPECS,SRPMS}

echo "Creating source archive from ${TAG}..."

git -C "$ROOT" archive \
    --format=tar \
    --prefix="${NAME}-${VERSION}/" \
    "$TAG" |
    gzip -n > "$TOPDIR/SOURCES/v${VERSION}.tar.gz"

cp "$SPEC" "$TOPDIR/SPECS/"

echo "Building RPM and source RPM..."

rpmbuild -ba \
    --define "_topdir $TOPDIR" \
    "$TOPDIR/SPECS/corner-clock.spec"

echo "Copying packages to dist/..."

find "$TOPDIR/RPMS" "$TOPDIR/SRPMS" \
    -type f -name '*.rpm' \
    -exec cp -v {} "$DIST/" \;

echo
echo "Build completed successfully."
echo

find "$DIST" -maxdepth 1 -type f -name '*.rpm' -print

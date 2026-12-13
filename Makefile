
# Corner Clock
# Build and installation system
# Author: Peter Risberg (Pettsko)
# SPDX-License-Identifier: GPL-3.0-or-later

UUID := corner-clock@peterrisberg
VERSION := 1.0.1
DIST := dist
PACKAGE := $(DIST)/$(UUID).shell-extension.zip

.DEFAULT_GOAL := help

.PHONY: help build install enable disable uninstall rpm release clean

help:
	@echo "Corner Clock $(VERSION)"
	@echo ""
	@echo "Available commands:"
	@echo "  make build      Build extension ZIP"
	@echo "  make install    Install extension"
	@echo "  make enable     Enable extension"
	@echo "  make disable    Disable extension"
	@echo "  make uninstall  Remove extension"
	@echo "  make rpm        Build RPM and source RPM"
	@echo "  make release    Build ZIP release and checksum"
	@echo "  make clean      Remove generated packages"

build:
	mkdir -p $(DIST)
	gnome-extensions pack --force --extra-source=LICENSE --out-dir=$(DIST) .
	@echo "Package created: $(PACKAGE)"

install: build
	gnome-extensions install --force $(PACKAGE)
	@echo "Log out and back in before enabling."

enable:
	gnome-extensions enable $(UUID)

disable:
	gnome-extensions disable $(UUID)

uninstall:
	gnome-extensions uninstall $(UUID)

rpm:
	./scripts/build-rpm.sh

release: build
	cd $(DIST) && sha256sum $(UUID).shell-extension.zip > SHA256SUMS
	@echo "Release package ready."

clean:
	rm -rf $(DIST)
	@echo "Build artifacts removed."

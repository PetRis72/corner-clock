# Changelog

All notable changes to Corner Clock will be documented in this file.

This project follows Semantic Versioning.

## [1.0.1] - 2026-12-13

### Added

- GNOME Shell 49 compatibility.
- GNOME Shell 50 compatibility.
- Human-readable extension version metadata.
- Native RPM and source RPM packaging.

### Changed

- Extended GNOME Shell compatibility to versions 49, 50 and 51.
- Updated RPM dependency requirements.
- Improved RPM build-time validation.
- Reduced RPM package size.
- Updated installation and compatibility documentation.

### Fixed

- Extension being marked as incompatible on GNOME Shell 49 and 50.
- Manual metadata modification is no longer required on supported GNOME versions.

### Compatibility

- Fedora 44 with GNOME Shell 50.6 and Wayland.
- Fedora 45 with GNOME Shell 51.1 and Wayland.
- Ubuntu 25.10 with GNOME Shell 49.0 and Wayland.

## [1.0.0] - 2026-12-10

### Added

- Native analog clock for GNOME Shell.
- Discreet bottom-right corner wedge.
- Hover-to-reveal functionality.
- Click-to-pin and hide functionality.
- Smooth reveal and hide animations.
- Hour, minute and second hands.
- Automatic clock updates.
- Monitor layout change handling.
- Project documentation and screenshots.
- Official project logo and cover artwork.
- Automated Makefile build system.
- Portable GNOME extension ZIP package.
- SHA256 package verification.

### Compatibility

- Tested on Fedora with GNOME Shell 51.1 and Wayland.
- Ubuntu compatibility testing is planned.

### Known limitations

- Clock position is currently fixed.
- No graphical preferences window.
- Older GNOME Shell versions have not been tested.
- Native RPM and DEB packages are not yet available.

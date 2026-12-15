
# Corner Clock

![Corner Clock](assets/cover.png)

**Time when you need it. Hidden when you don't.**

![Version](https://img.shields.io/badge/version-1.0.2-blue)
![GNOME Shell](https://img.shields.io/badge/GNOME_Shell-49%20%7C%2050%20%7C%2051-blue)
![Wayland](https://img.shields.io/badge/Wayland-supported-green)
![License](https://img.shields.io/badge/license-GPL--3.0--or--later-green)

Corner Clock is a lightweight, native analog desktop clock extension
for GNOME Shell.

The clock remains hidden in the bottom-right corner of the desktop
until you hover over or click its discreet corner indicator.

Designed to provide quick access to the current time without adding
unnecessary clutter to your desktop.

## Features

- Native GNOME Shell integration.
- Discreet bottom-right corner indicator.
- Hover-to-reveal functionality.
- Click-to-pin and hide functionality.
- Smooth reveal and hide animations.
- Analog clock with hour, minute and second hands.
- Automatic clock updates.
- Monitor layout change handling.
- Wayland support.
- No additional runtime dependencies beyond GNOME Shell.

## Screenshots

### Full desktop view

![Full desktop view](assets/screenshots/clock-fullscreen.png)

### Hidden clock

![Hidden clock](assets/screenshots/clock-hidden.png)

### Revealed clock

![Revealed clock](assets/screenshots/clock-revealed.png)

### Pinned clock

![Pinned clock](assets/screenshots/clock-pinned.png)

## Compatibility

Corner Clock supports GNOME Shell versions 49, 50 and 51.

Previous releases have been successfully run in the following
environments:

| Distribution | GNOME Shell | Display protocol |
|--------------|-------------|------------------|
| Fedora 44 Workstation | 50.6 | Wayland |
| Fedora 45 Workstation | 51.1 | Wayland |
| Ubuntu 25.10 | 49.0 | Wayland |

Other Linux distributions running GNOME Shell 49, 50 or 51 may also
be compatible.

GNOME Shell 48 and earlier have not been verified.

Ubuntu 25.10 is listed as a compatibility reference and is no longer
a supported Ubuntu release.

## Installation

### GNOME Extensions

Publication on GNOME Extensions is planned.

https://extensions.gnome.org/

Until the extension is available through GNOME Extensions, use
GitHub Releases or install directly from source.

### Install from GitHub Releases

Download the latest release from:

https://github.com/PetRis72/corner-clock/releases/latest

Download the following file:

`corner-clock@petris72.shell-extension.zip`

Install the extension:

```bash
gnome-extensions install --force corner-clock@petris72.shell-extension.zip
```

Log out and log back in.

Enable Corner Clock:

```bash
gnome-extensions enable corner-clock@petris72
```

Corner Clock can also be enabled or disabled using the GNOME
Extensions application.

### Upgrading from earlier releases

Starting with version 1.0.2, Corner Clock uses a new extension UUID:

`corner-clock@petris72`

Users of earlier releases must remove the previous extension before
installing version 1.0.2.

### Install from source

Clone the repository:

```bash
git clone https://github.com/PetRis72/corner-clock.git
cd corner-clock
```

Build and install:

```bash
make install
```

Log out and log back in, then enable the extension:

```bash
make enable
```

## Usage

- Move the mouse pointer over the bottom-right corner indicator
  to reveal the clock.
- Move the mouse pointer away to hide the clock.
- Click the corner indicator to pin the clock.
- Click again to hide the clock.

## Build commands

| Command | Description |
|---------|-------------|
| `make help` | Display available commands |
| `make build` | Build the extension ZIP |
| `make install` | Install the extension locally |
| `make enable` | Enable Corner Clock |
| `make disable` | Disable Corner Clock |
| `make uninstall` | Remove the local extension |
| `make release` | Build the ZIP and SHA256 checksum |
| `make clean` | Remove generated build artifacts |

## Package verification

Download `SHA256SUMS` alongside the extension ZIP.

Verify the downloaded package:

```bash
sha256sum -c SHA256SUMS
```

## Uninstallation

Disable and uninstall Corner Clock:

```bash
gnome-extensions disable corner-clock@petris72
gnome-extensions uninstall corner-clock@petris72
```

The extension can also be removed using the GNOME Extensions
application.

## Distribution

Corner Clock is distributed as a native GNOME Shell extension.

The project uses a single extension ZIP package for distribution
through GitHub Releases and GNOME Extensions, once approved.

Distribution is independent of the underlying Linux distribution,
provided that a compatible GNOME Shell version is installed.

## Development roadmap

- GNOME Extensions publication.
- Additional GNOME Shell compatibility.
- Configurable clock position and appearance.
- Graphical preferences window.

## Contributing

Contributions, suggestions and bug reports are welcome.

Please use GitHub Issues to report problems or suggest improvements:

https://github.com/PetRis72/corner-clock/issues

Development takes place on dedicated development and feature branches.
The main branch contains the stable project version.

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for release history.

## License

Corner Clock is free and open-source software licensed under the
GNU General Public License v3.0 or later.

See [LICENSE](LICENSE) for details.

## Author

![Corner Clock logo](assets/logo.png)

**Peter Risberg (PetRis72)**

https://github.com/PetRis72

Copyright (C) 2026 Peter Risberg

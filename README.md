
# Corner Clock

![Corner Clock](assets/cover.png)

**Time when you need it. Hidden when you don't.**

![Version](https://img.shields.io/badge/version-1.0.2-blue)
![GNOME Shell](https://img.shields.io/badge/GNOME_Shell-49%20%7C%2050%20%7C%2051-blue)
![Wayland](https://img.shields.io/badge/Wayland-supported-green)
![License](https://img.shields.io/badge/license-GPL--3.0--or--later-green)

Corner Clock is a lightweight, native analog clock extension
for GNOME Shell.

The clock stays hidden in the bottom-right corner of the desktop
until you hover over or click its discreet corner indicator.

## Features

- Native GNOME Shell integration.
- Discreet bottom-right corner indicator.
- Hover to reveal and click to pin.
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

Corner Clock supports GNOME Shell 49, 50 and 51.

Previous releases have been tested in the following environments:

| Distribution | GNOME Shell | Display protocol |
|--------------|-------------|------------------|
| Fedora 44 Workstation | 50.6 | Wayland |
| Fedora 45 Workstation | 51.1 | Wayland |
| Ubuntu 25.10 | 49.0 | Wayland |

Other Linux distributions running a supported GNOME Shell version
may also be compatible.

GNOME Shell 48 and earlier have not been verified.

## Installation

### GNOME Extensions

Publication on [GNOME Extensions](https://extensions.gnome.org/)
is planned.

### GitHub Releases

Download the latest release from
[GitHub Releases](https://github.com/PetRis72/corner-clock/releases/latest).

Download the extension package:

`corner-clock@petris72.shell-extension.zip`

Install the extension:

```bash
gnome-extensions install --force corner-clock@petris72.shell-extension.zip
```

Log out and log back in, then enable Corner Clock:

```bash
gnome-extensions enable corner-clock@petris72
```

### Package verification (optional)

Download `SHA256SUMS` alongside the extension ZIP and verify
the downloaded package:

```bash
sha256sum -c SHA256SUMS
```

### Upgrading from earlier releases

> Starting with version 1.0.2, Corner Clock uses the UUID
> `corner-clock@petris72`.
> Remove the previous extension before upgrading.

### Install from source

```bash
git clone https://github.com/PetRis72/corner-clock.git
cd corner-clock
make install
```

Log out and log back in, then enable the extension:

```bash
make enable
```

## Usage

- Hover over the bottom-right corner indicator to reveal the clock.
- Move the pointer away to hide the clock.
- Click the indicator to pin the clock.
- Click again to hide the clock.

## Uninstallation

```bash
gnome-extensions disable corner-clock@petris72
gnome-extensions uninstall corner-clock@petris72
```

Corner Clock can also be managed using the GNOME Extensions
application.

## Contributing

Contributions, suggestions and bug reports are welcome.

Please use [GitHub Issues](https://github.com/PetRis72/corner-clock/issues)
to report problems or suggest improvements.

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for release history.

## License

Corner Clock is free and open-source software licensed under the
GNU General Public License v3.0 or later.

See [LICENSE](LICENSE) for details.

## Author

![Corner Clock logo](assets/logo.png)

**[Peter Risberg (PetRis72)](https://github.com/PetRis72)**

Copyright (C) 2026 Peter Risberg

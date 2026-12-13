# Corner Clock

![Corner Clock](assets/cover.png)

**Time when you need it. Hidden when you don't.**

![Version](https://img.shields.io/badge/version-1.0.1-blue)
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

### Hidden clock

![Hidden clock](assets/screenshots/clock-hidden.png)

### Revealed clock

![Revealed clock](assets/screenshots/clock-revealed.png)

### Pinned clock

![Pinned clock](assets/screenshots/clock-pinned.png)

### Full desktop view

![Full desktop view](assets/screenshots/clock-fullscreen.png)

## Compatibility

Corner Clock v1.0.1 supports GNOME Shell versions 49, 50 and 51.

The extension has been successfully run in the following environments:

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

### Install from GitHub Releases

Download the latest release from:

https://github.com/PetRis72/corner-clock/releases/latest

Download the following file:

`corner-clock@peterrisberg.shell-extension.zip`

Install the extension:

```bash
gnome-extensions install --force corner-clock@peterrisberg.shell-extension.zip
```

Log out and log back in.

Enable Corner Clock:

```bash
gnome-extensions enable corner-clock@peterrisberg
```

Corner Clock can also be enabled or disabled using the GNOME
Extensions application.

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

### Fedora RPM installation

Native RPM packaging is available in the source repository.

To build the RPM and source RPM:

```bash
sudo dnf install git make rpm-build python3
make rpm
```

Install the generated binary RPM from the `dist` directory:

```bash
sudo dnf install ./dist/corner-clock-1.0.1-1.fc*.noarch.rpm
```

Remove any existing user-local installation before installing the
system-wide RPM to avoid duplicate extension installations.

Log out and log back in, then enable Corner Clock.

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
| `make rpm` | Build RPM and source RPM packages |
| `make release` | Build the ZIP and SHA256 checksum |
| `make clean` | Remove generated build artifacts |

RPM builds use the corresponding Git release tag as their source.

## Package verification

Download `SHA256SUMS` alongside the extension ZIP.

Verify the downloaded package:

```bash
sha256sum -c SHA256SUMS
```

## Uninstallation

For a user-local installation:

```bash
gnome-extensions disable corner-clock@peterrisberg
gnome-extensions uninstall corner-clock@peterrisberg
```

For an RPM installation:

```bash
gnome-extensions disable corner-clock@peterrisberg
sudo dnf remove corner-clock
```

## Distribution roadmap

The long-term goal is to make Corner Clock available through
native Linux package managers and official distribution repositories.

Planned installation methods include:

### Fedora

```bash
sudo dnf install corner-clock
```

### Debian and Ubuntu

```bash
sudo apt install corner-clock
```

### Arch Linux

```bash
sudo pacman -S corner-clock
```

### openSUSE

```bash
sudo zypper install corner-clock
```

These repository-based installation methods are planned and are not
currently available through the official distribution repositories.

## Development roadmap

- Official Fedora repository inclusion.
- Debian and Ubuntu package support.
- Arch Linux package support.
- openSUSE package support.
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

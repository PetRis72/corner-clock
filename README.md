
<p align="center">
  <img src="assets/cover.png" alt="Corner Clock" width="100%">
</p>

# Corner Clock

**Time when you need it. Hidden when you don't.**

Corner Clock is a lightweight, open-source analog clock
extension for the GNOME desktop environment.

It stays discreetly hidden behind a small triangular wedge
in the corner of your screen. Simply hover over the wedge
to reveal the clock, or click it to keep the clock visible.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![GNOME](https://img.shields.io/badge/GNOME-49%20%7C%2051-4A86CF)
![Wayland](https://img.shields.io/badge/Wayland-supported-green)
![License](https://img.shields.io/badge/license-GPL--3.0--or--later-blue)

## Features

- Clean and minimal analog clock.
- Discreet bottom-right corner wedge.
- Hover to temporarily reveal the clock.
- Click to pin or hide the clock.
- Smooth reveal and hide animations.
- Hour, minute and second hands.
- Native GNOME Shell integration.
- Wayland support.
- No internet connection required.
- No external clock dependencies.

## Screenshots

### Full desktop view

![Fullscreen Clock](assets/screenshots/clock-fullscreen.png)

Corner Clock displayed in the bottom-right corner of the desktop.

### Hidden mode

![Hidden clock](assets/screenshots/clock-hidden.png)

The clock remains hidden behind a small corner wedge.

### Hover mode

![Revealed clock](assets/screenshots/clock-revealed.png)

Move your mouse over the wedge to reveal the analog clock.

### Pinned mode

![Pinned clock](assets/screenshots/clock-pinned.png)

Click the wedge to keep the clock visible.
Click again to hide it.

## Compatibility

Corner Clock is designed specifically for GNOME Shell
and has been tested on multiple Linux distributions.

### Tested environments

| Distribution | GNOME Shell | Display Server | Status |
|--------------|-------------|----------------|--------|
| Fedora 45 Workstation | 51.1 | Wayland | Tested and working |
| Ubuntu 25.10 (Questing Quokka) | 49.0 | Wayland | Tested and working |

### Release compatibility

The current release, v1.0.0, officially declares support
for GNOME Shell 51.

GNOME Shell 49 compatibility has been successfully tested
using a local metadata adjustment. Official GNOME 49
support is planned for the next release.

### Planned compatibility testing

| Distribution | GNOME Shell | Status |
|--------------|-------------|--------|
| Ubuntu 26.04 LTS | 50 | Pending |
| Ubuntu 26.10 | 51 | Pending |
| Ubuntu 24.04 LTS | 46 | Pending |
| Debian 13 | 48 | Pending |
| Arch Linux | GNOME | Pending |
| openSUSE | GNOME | Pending |

Other desktop environments, including KDE Plasma,
Cinnamon and XFCE, are not currently supported.

## Installation

### Manual installation

Download the extension ZIP package from the
[GitHub Releases](https://github.com/PetRis72/corner-clock/releases)
page.

The extension package is named:

`corner-clock@peterrisberg.shell-extension.zip`

Open a terminal in the download directory and run:

```bash
gnome-extensions install corner-clock@peterrisberg.shell-extension.zip
```

Log out and log back in.

Enable Corner Clock:

```bash
gnome-extensions enable corner-clock@peterrisberg
```

Verify the installation:

```bash
gnome-extensions info corner-clock@peterrisberg
```

The extension should report `State: ACTIVE`.

### Ubuntu 25.10 (GNOME 49)

GNOME Shell 49 compatibility has been tested successfully,
but the v1.0.0 release requires a local metadata adjustment.

After installing the ZIP package, open:

```bash
nano ~/.local/share/gnome-shell/extensions/corner-clock@peterrisberg/metadata.json
```

Change:

```json
"shell-version": ["51"],
```

To:

```json
"shell-version": ["49", "51"],
```

Save the file, log out and log back in, then enable
Corner Clock.

This temporary adjustment will no longer be required
once official GNOME 49 support is released.

### Fedora RPM installation

Native RPM packaging has been implemented and tested
on Fedora 45 Workstation.

Once an RPM package has been downloaded or built,
it can be installed using DNF:

```bash
sudo dnf install ./corner-clock-*.noarch.rpm
```

Run this command from the directory containing the RPM,
with only the intended binary RPM present.

If Corner Clock is already installed as a user-local
extension, disable and uninstall that copy before
installing the RPM package.

Log out and log back in, then enable the extension:

```bash
gnome-extensions enable corner-clock@peterrisberg
```

The RPM package installs Corner Clock system-wide under:

```text
/usr/share/gnome-shell/extensions/corner-clock@peterrisberg/
```

### Native package repositories

Native package distribution is currently under development.

The long-term goal is to make Corner Clock available
through the standard package managers of supported
Linux distributions.

| Distribution | Target installation command | Status |
|--------------|-----------------------------|--------|
| Fedora | `sudo dnf install corner-clock` | RPM tested; repository pending |
| Ubuntu | `sudo apt install corner-clock` | Planned |
| Debian | `sudo apt install corner-clock` | Planned |
| Arch Linux | `sudo pacman -S corner-clock` | Planned |
| openSUSE | `sudo zypper install corner-clock` | Planned |

These are future repository installation targets and
are not currently available through the default
distribution repositories.

## Build from source

Clone the project:

```bash
git clone https://github.com/PetRis72/corner-clock.git
cd corner-clock
```

### Build the GNOME extension ZIP

Make sure Git, Make and the GNOME extension command-line
tools are installed.

Build the extension:

```bash
make build
```

The installation package will be generated in `dist/`.

### Build the Fedora RPM

Install the required build tools on Fedora:

```bash
sudo dnf install git make rpm-build rpmdevtools rpmlint python3
```

Build the RPM packages:

```bash
make rpm
```

The binary RPM and source RPM will be generated in `dist/`.

The RPM build uses the Git release tag corresponding
to the version declared in the RPM specification.

### Build a ZIP release

```bash
make release
```

This generates the extension ZIP package and its
SHA256 checksum.

Verify the checksum:

```bash
cd dist
sha256sum -c SHA256SUMS
```

### Available Makefile commands

| Command | Description |
|---------|-------------|
| `make help` | Display available commands |
| `make build` | Build the extension ZIP |
| `make install` | Install the extension locally |
| `make enable` | Enable Corner Clock |
| `make disable` | Disable Corner Clock |
| `make uninstall` | Remove the user-local extension |
| `make rpm` | Build binary and source RPM packages |
| `make release` | Build the ZIP release and checksum |
| `make clean` | Remove generated build artifacts |

## Usage

1. Locate the small wedge in the bottom-right corner.
2. Hover over the wedge to reveal the clock.
3. Move the mouse away to hide the clock.
4. Click the wedge to pin the clock.
5. Click again to hide it.

## Uninstallation

### Manual ZIP installation

```bash
gnome-extensions disable corner-clock@peterrisberg
gnome-extensions uninstall corner-clock@peterrisberg
```

### Fedora RPM installation

```bash
gnome-extensions disable corner-clock@peterrisberg
sudo dnf remove corner-clock
```

Log out and log back in if necessary.

## Technology

Corner Clock is built using:

- JavaScript (GJS)
- GNOME Shell
- Cairo
- Clutter
- St
- GLib

Corner Clock runs locally and does not require an
internet connection, external services or additional
clock applications.

## Development and testing

Corner Clock is developed on Fedora Workstation.

Dedicated virtual machines are used to test compatibility,
installation, removal and package upgrades across
different Linux distributions.

Current test environments:

- Fedora 45 Workstation — GNOME Shell 51.1
- Ubuntu 25.10 — GNOME Shell 49.0

Both environments use Wayland.

Ubuntu 25.10 is retained for backward-compatibility
testing. Supported Ubuntu releases will be prioritized
for future package distribution.

## Roadmap

### Core functionality

- [x] Analog clock rendering
- [x] Corner wedge
- [x] Hover interaction
- [x] Click-to-pin functionality
- [x] Smooth animations
- [x] Wayland support

### Compatibility

- [x] Fedora 45 compatibility testing
- [x] GNOME Shell 51.1 testing
- [x] Ubuntu 25.10 compatibility testing
- [x] GNOME Shell 49.0 testing
- [ ] Official GNOME 49 release support
- [ ] GNOME Shell 50 testing
- [ ] Ubuntu 26.04 LTS testing
- [ ] Ubuntu 24.04 LTS testing
- [ ] Debian compatibility testing
- [ ] Arch Linux compatibility testing
- [ ] openSUSE compatibility testing

### Packaging and distribution

- [x] Public GitHub repository
- [x] GitHub release v1.0.0
- [x] GNOME extension ZIP packaging
- [x] SHA256 release checksum
- [x] Fedora RPM packaging
- [x] Fedora source RPM packaging
- [x] RPM static validation
- [x] Native DNF installation testing
- [ ] RPM removal and upgrade testing
- [ ] Fedora COPR repository
- [ ] Ubuntu and Debian DEB packaging
- [ ] Ubuntu PPA repository
- [ ] Arch Linux AUR packaging
- [ ] openSUSE OBS packaging
- [ ] GNOME Extensions publication
- [ ] Automated CI/CD builds
- [ ] Official distribution repository inclusion

## Contributing

Contributions, bug reports, suggestions and translations
are welcome.

Please include the following information when reporting
a bug:

- Linux distribution and version.
- GNOME Shell version.
- Display server (Wayland or X11).
- Corner Clock version.
- Steps to reproduce the issue.
- Relevant error messages.

Useful diagnostic commands:

```bash
gnome-shell --version
echo "$XDG_SESSION_TYPE"
gnome-extensions info corner-clock@peterrisberg
```

To inspect relevant log messages:

```bash
journalctl --user -b --no-pager | grep -Ei 'corner-clock|JS ERROR'
```

Report bugs or suggest improvements through
[GitHub Issues](https://github.com/PetRis72/corner-clock/issues).

## License

Corner Clock is licensed under the GNU General Public
License v3.0 or later (GPL-3.0-or-later).

See [LICENSE](LICENSE) for details.

## Author

Developed by **Peter Risberg (PetRis72)**.

GitHub: [PetRis72](https://github.com/PetRis72)

Copyright (C) 2026 Peter Risberg.

---

Made for Linux. Built for GNOME. Designed for simplicity.

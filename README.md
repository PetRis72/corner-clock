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
![GNOME](https://img.shields.io/badge/GNOME-51-4A86CF)
![Wayland](https://img.shields.io/badge/Wayland-supported-green)
![License](https://img.shields.io/badge/license-GPL--3.0-blue)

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

### Fullscreen

![Fullscreen Clock](assets/screenshots/clock-fullscreen.png)

The clocks placement on main desktop. 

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

| Platform | GNOME version | Status |
|----------|---------------|--------|
| Fedora | 51.1 | Tested |
| Ubuntu | GNOME | Pending testing |
| Other Linux distributions | GNOME | Pending testing |

Corner Clock is designed for GNOME Shell.

Other desktop environments, including KDE Plasma,
Cinnamon and XFCE, are not currently supported.

## Installation

Download the extension ZIP package from the project's
release page when available.

Install it using:

```bash
gnome-extensions install corner-clock@peterrisberg.shell-extension.zip
```

Log out and log back in.

Enable Corner Clock:

```bash
gnome-extensions enable corner-clock@peterrisberg
```

## Build from source

Download or clone the project source code.

From the project directory, run:

```bash
mkdir -p dist
gnome-extensions pack --force --out-dir=dist .
```

The installation package will be generated in `dist/`.

## Usage

1. Locate the small wedge in the bottom-right corner.
2. Hover over the wedge to reveal the clock.
3. Move the mouse away to hide the clock.
4. Click the wedge to pin the clock.
5. Click again to hide it.

## Uninstallation

```bash
gnome-extensions disable corner-clock@peterrisberg
gnome-extensions uninstall corner-clock@peterrisberg
```

## Technology

Corner Clock is built using:

- JavaScript (GJS)
- GNOME Shell
- Cairo
- Clutter
- St
- GLib

## Roadmap

- [x] Analog clock rendering
- [x] Corner wedge
- [x] Hover interaction
- [x] Click-to-pin functionality
- [x] Smooth animations
- [x] GNOME 51.1 testing
- [ ] Public installation packages
- [ ] Ubuntu compatibility testing
- [ ] RPM and DEB packages
- [ ] GNOME Extensions publication

## Contributing

Contributions, bug reports, suggestions and translations
are welcome.

Please include your Linux distribution, GNOME Shell
version and relevant error messages when reporting bugs.

## License

Corner Clock is licensed under the GNU General Public
License v3.0 or later (GPL-3.0-or-later).

See [LICENSE](LICENSE) for details.

## Author

Developed by **Peter Risberg (PetRis72)**.

Copyright (C) 2026 Peter Risberg.

---

Made for Linux. Built for GNOME. Designed for simplicity.

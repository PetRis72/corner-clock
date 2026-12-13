
Name:           corner-clock
Version:        1.0.0
Release:        1%{?dist}
Summary:        A hidden analog desktop clock for GNOME Shell

License:        GPL-3.0-or-later
URL:            https://github.com/PetRis72/corner-clock
Source0:        %{url}/archive/refs/tags/v%{version}.tar.gz

BuildArch:      noarch
Requires:       gnome-shell

%global uuid corner-clock@peterrisberg
%global extensiondir %{_datadir}/gnome-shell/extensions/%{uuid}

%description
Corner Clock is a lightweight analog desktop clock for GNOME Shell.

The clock remains hidden until the user hovers over the bottom-right
corner of the screen. Clicking the corner indicator allows the clock
to remain visible.

Features include smooth animations, a continuously updating analog
clock, native GNOME Shell integration and minimal desktop clutter.

This version supports GNOME Shell 51.

%prep
%autosetup -n corner-clock-%{version}

%build
# No compilation required.

%install
install -d %{buildroot}%{extensiondir}

install -m 0644 extension.js \
    %{buildroot}%{extensiondir}/extension.js

install -m 0644 metadata.json \
    %{buildroot}%{extensiondir}/metadata.json

install -m 0644 stylesheet.css \
    %{buildroot}%{extensiondir}/stylesheet.css

%files
%license LICENSE
%doc README.md
%doc CHANGELOG.md
%doc assets
%{extensiondir}/

%changelog
* Thu Dec 10 2026 Peter Risberg - 1.0.0-1
- Initial RPM package for Corner Clock.
- Support for GNOME Shell 51.
- System-wide extension installation.

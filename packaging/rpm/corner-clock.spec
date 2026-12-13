# Corner Clock RPM specification
# SPDX-License-Identifier: GPL-3.0-or-later
# Copyright (C) 2026 Peter Risberg

Name:           corner-clock
Version:        1.0.1
Release:        1%{?dist}
Summary:        A hidden analog desktop clock for GNOME Shell

License:        GPL-3.0-or-later
URL:            https://github.com/PetRis72/corner-clock
Source0:        %{url}/archive/refs/tags/v%{version}.tar.gz

BuildArch:      noarch
BuildRequires:  python3

Requires:       gnome-shell >= 49
Requires:       gnome-shell < 52

%global uuid corner-clock@peterrisberg
%global extensiondir %{_datadir}/gnome-shell/extensions/%{uuid}

%description
Corner Clock is a lightweight analog desktop clock for GNOME Shell.

The clock remains hidden until the user hovers over the bottom-right
corner of the screen. Clicking the corner indicator allows the clock
to remain visible.

Features include smooth animations, a continuously updating analog
clock, native GNOME Shell integration and minimal desktop clutter.

This version supports GNOME Shell 49, 50 and 51.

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

%check
test -s extension.js
test -s metadata.json
test -s stylesheet.css
test -s LICENSE

python3 -m json.tool metadata.json > /dev/null

python3 -c 'import json; m = json.load(open("metadata.json")); assert m["uuid"] == "%{uuid}"; assert m["shell-version"] == ["49", "50", "51"]'

grep -Eq 'enable[[:space:]]*\(' extension.js
grep -Eq 'disable[[:space:]]*\(' extension.js

%files
%license LICENSE
%doc README.md
%doc CHANGELOG.md
%{extensiondir}/

%changelog
* Sun Dec 13 2026 Peter Risberg - 1.0.1-1
- Add GNOME Shell 49 and 50 compatibility.
- Retain GNOME Shell 51 compatibility.
- Update package dependencies and validation checks.
- Update extension version metadata.

* Sun Dec 13 2026 Peter Risberg - 1.0.0-2
- Reduce binary package size.
- Restrict dependencies to GNOME Shell 51.
- Add build-time validation checks.

* Thu Dec 10 2026 Peter Risberg - 1.0.0-1
- Initial RPM package for Corner Clock.
- Support for GNOME Shell 51.
- System-wide extension installation.

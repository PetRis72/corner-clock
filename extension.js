// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Peter Risberg
//
// Corner Clock - A hidden analog desktop clock
// for GNOME Shell.


import St from 'gi://St';
import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import Cairo from 'cairo';

import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import { Extension } from 'resource:///org/gnome/shell/extensions/extension.js';

const CLOCK_SIZE = 220;
const WEDGE_SIZE = 36;
const ANIMATION_TIME = 250;

export default class CornerClock extends Extension {

    enable() {
        this._pinned = false;
        this._visible = false;

        // Analog clock drawing area
        this._clock = new St.DrawingArea({
            width: CLOCK_SIZE,
            height: CLOCK_SIZE,
            reactive: false,
            opacity: 0,
        });

        this._clockRepaintId = this._clock.connect('repaint', area => {
            this._drawClock(area);
        });

        // Corner wedge
        this._wedge = new St.DrawingArea({
            width: WEDGE_SIZE,
            height: WEDGE_SIZE,
            reactive: true,
            track_hover: true,
        });

        this._wedgeRepaintId = this._wedge.connect('repaint', area => {
            this._drawWedge(area);
        });

        // Hover to reveal
        this._wedgeEnterId = this._wedge.connect('enter-event', () => {
            this._showClock();
            return Clutter.EVENT_PROPAGATE;
        });

        // Leave to hide
        this._wedgeLeaveId = this._wedge.connect('leave-event', () => {
            if (!this._pinned)
                this._hideClock();

            return Clutter.EVENT_PROPAGATE;
        });

        // Click to pin or hide
        this._wedgeButtonId = this._wedge.connect('button-press-event', () => {
            this._pinned = !this._pinned;

            if (this._pinned)
                this._showClock();
            else
                this._hideClock();

            this._wedge.queue_repaint();

            return Clutter.EVENT_STOP;
        });

        // Add elements to GNOME Shell
        Main.layoutManager.addChrome(this._clock, {
            affectsStruts: false,
            trackFullscreen: true,
        });

        Main.layoutManager.addChrome(this._wedge, {
            affectsStruts: false,
            trackFullscreen: true,
        });

        this._positionClock();

        // Handle monitor and resolution changes
        this._monitorSignal =
            Main.layoutManager.connect(
                'monitors-changed',
                () => this._positionClock()
            );

        // Update clock once per second
        this._timer = GLib.timeout_add_seconds(
            GLib.PRIORITY_DEFAULT,
            1,
            () => {
                if (this._visible)
                    this._clock.queue_repaint();

                return GLib.SOURCE_CONTINUE;
            }
        );
    }

    _positionClock() {
        const monitor = Main.layoutManager.primaryMonitor;

        if (!monitor)
            return;

        this._clock.set_position(
            monitor.x + monitor.width - CLOCK_SIZE - 18,
            monitor.y + monitor.height - CLOCK_SIZE - 42
        );

        this._wedge.set_position(
            monitor.x + monitor.width - WEDGE_SIZE,
            monitor.y + monitor.height - WEDGE_SIZE
        );
    }

    _showClock() {
        this._visible = true;

        this._clock.remove_all_transitions();
        this._clock.queue_repaint();

        this._clock.ease({
            opacity: 255,
            translation_x: 0,
            translation_y: 0,
            duration: ANIMATION_TIME,
            mode: Clutter.AnimationMode.EASE_OUT_QUAD,
        });
    }

    _hideClock() {
        this._visible = false;

        this._clock.remove_all_transitions();

        this._clock.ease({
            opacity: 0,
            translation_x: 24,
            translation_y: 24,
            duration: ANIMATION_TIME,
            mode: Clutter.AnimationMode.EASE_IN_QUAD,
        });
    }

    _drawClock(area) {
        const cr = area.get_context();
        const [width, height] = area.get_surface_size();

        const cx = width / 2;
        const cy = height / 2;
        const radius = Math.min(cx, cy) - 4;

        const now = new Date();

        const seconds = now.getSeconds();
        const minutes = now.getMinutes() + seconds / 60;
        const hours = now.getHours() % 12 + minutes / 60;

        // Clock background
        cr.arc(cx, cy, radius, 0, Math.PI * 2);
        cr.setSourceRGBA(0.05, 0.07, 0.10, 0.92);
        cr.fillPreserve();

        // Outer border
        cr.setSourceRGBA(0.65, 0.70, 0.75, 0.8);
        cr.setLineWidth(1.5);
        cr.stroke();

        // Minute and hour markers
        for (let i = 0; i < 60; i++) {
            const angle = i * Math.PI / 30;
            const major = i % 5 === 0;

            const outer = radius - 7;
            const inner = radius - (major ? 17 : 11);

            cr.moveTo(
                cx + Math.sin(angle) * inner,
                cy - Math.cos(angle) * inner
            );

            cr.lineTo(
                cx + Math.sin(angle) * outer,
                cy - Math.cos(angle) * outer
            );

            cr.setSourceRGBA(0.9, 0.92, 0.95, 0.9);
            cr.setLineWidth(major ? 2.4 : 0.8);
            cr.stroke();
        }

        // Numbers
        cr.selectFontFace(
            'Sans',
            Cairo.FontSlant.NORMAL,
            Cairo.FontWeight.NORMAL
        );

        cr.setFontSize(17);
        cr.setSourceRGBA(0.95, 0.95, 0.95, 1);

        for (let i = 1; i <= 12; i++) {
            const angle = i * Math.PI / 6;
            const distance = radius - 30;

            const x = cx + Math.sin(angle) * distance;
            const y = cy - Math.cos(angle) * distance;

            const text = String(i);
            const ext = cr.textExtents(text);

            cr.moveTo(
                x - ext.width / 2 - ext.xBearing,
                y - ext.height / 2 - ext.yBearing
            );

            cr.showText(text);
        }

        // Hour hand
        this._drawHand(
            cr, cx, cy,
            hours * Math.PI / 6,
            radius * 0.50,
            6,
            [0.95, 0.95, 0.95, 1]
        );

        // Minute hand
        this._drawHand(
            cr, cx, cy,
            minutes * Math.PI / 30,
            radius * 0.73,
            3.5,
            [0.95, 0.95, 0.95, 1]
        );

        // Red second hand
        this._drawHand(
            cr, cx, cy,
            seconds * Math.PI / 30,
            radius * 0.84,
            1.7,
            [0.95, 0.25, 0.22, 1]
        );

        // Center pin
        cr.arc(cx, cy, 4, 0, Math.PI * 2);
        cr.setSourceRGBA(0.95, 0.25, 0.22, 1);
        cr.fill();

        cr.$dispose();
    }

    _drawHand(cr, cx, cy, angle, length, width, color) {
        cr.setSourceRGBA(...color);
        cr.setLineWidth(width);
        cr.setLineCap(Cairo.LineCap.ROUND);

        cr.moveTo(cx, cy);

        cr.lineTo(
            cx + Math.sin(angle) * length,
            cy - Math.cos(angle) * length
        );

        cr.stroke();
    }

    _drawWedge(area) {
        const cr = area.get_context();
        const [width, height] = area.get_surface_size();

        // Triangular corner tab
        cr.moveTo(width, 0);
        cr.lineTo(width, height);
        cr.lineTo(0, height);
        cr.closePath();

        if (this._pinned)
            cr.setSourceRGBA(0.35, 0.65, 0.85, 0.95);
        else
            cr.setSourceRGBA(0.55, 0.62, 0.70, 0.8);

        cr.fill();

        // Small clock symbol
        const x = width * 0.72;
        const y = height * 0.72;

        cr.setSourceRGBA(0.08, 0.12, 0.17, 1);
        cr.setLineWidth(1.5);

        cr.arc(x, y, 6, 0, Math.PI * 2);
        cr.stroke();

        cr.moveTo(x, y - 4);
        cr.lineTo(x, y);
        cr.lineTo(x + 3, y + 2);
        cr.stroke();

        cr.$dispose();
    }

    disable() {
        if (this._timer) {
            GLib.source_remove(this._timer);
            this._timer = null;
        }

        if (this._monitorSignal) {
            Main.layoutManager.disconnect(
                this._monitorSignal
            );
            this._monitorSignal = null;
        }

        if (this._clock) {
            if (this._clockRepaintId) {
                this._clock.disconnect(this._clockRepaintId);
                this._clockRepaintId = null;
            }

            Main.layoutManager.removeChrome(this._clock);
            this._clock.destroy();
            this._clock = null;
        }

        if (this._wedge) {
            if (this._wedgeRepaintId) {
                this._wedge.disconnect(this._wedgeRepaintId);
                this._wedgeRepaintId = null;
            }

            if (this._wedgeEnterId) {
                this._wedge.disconnect(this._wedgeEnterId);
                this._wedgeEnterId = null;
            }

            if (this._wedgeLeaveId) {
                this._wedge.disconnect(this._wedgeLeaveId);
                this._wedgeLeaveId = null;
            }

            if (this._wedgeButtonId) {
                this._wedge.disconnect(this._wedgeButtonId);
                this._wedgeButtonId = null;
            }

            Main.layoutManager.removeChrome(this._wedge);
            this._wedge.destroy();
            this._wedge = null;
        }
    }
}


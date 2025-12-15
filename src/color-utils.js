"use strict";
/**
 * Color conversion utilities for Figma Token Sync Plugin
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.hexToRgba = hexToRgba;
exports.rgbaToHex = rgbaToHex;
/**
 * Parse hex color to RGBA object (values in 0-1 range for Figma)
 * @param hex - Hex color string (e.g., "#ff0000" or "#ff0000ff")
 * @returns RGB or RGBA object with values from 0 to 1
 */
function hexToRgba(hex) {
    const cleanHex = hex.replace('#', '');
    const r = parseInt(cleanHex.substring(0, 2), 16) / 255;
    const g = parseInt(cleanHex.substring(2, 4), 16) / 255;
    const b = parseInt(cleanHex.substring(4, 6), 16) / 255;
    if (cleanHex.length === 8) {
        const a = parseInt(cleanHex.substring(6, 8), 16) / 255;
        return { r, g, b, a };
    }
    return { r, g, b };
}
/**
 * Convert RGBA color object to 8-char hex string
 * @param r - Red value (0-255)
 * @param g - Green value (0-255)
 * @param b - Blue value (0-255)
 * @param a - Alpha value (0-1), defaults to 1
 * @returns 8-character hex string (e.g., "#ff0000ff")
 */
function rgbaToHex(r, g, b, a = 1) {
    const toHex = (n) => {
        const hex = Math.round(n).toString(16).padStart(2, '0');
        return hex;
    };
    const rHex = toHex(r);
    const gHex = toHex(g);
    const bHex = toHex(b);
    const aHex = toHex(a * 255);
    return `#${rHex}${gHex}${bHex}${aHex}`;
}

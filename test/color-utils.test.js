"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chai_1 = require("chai");
const color_utils_js_1 = require("../src/color-utils.js");
describe('Color Utilities', () => {
    describe('hexToRgba', () => {
        it('should convert 6-character hex to RGB object', () => {
            const result = (0, color_utils_js_1.hexToRgba)('#ff0000');
            (0, chai_1.expect)(result).to.deep.equal({ r: 1, g: 0, b: 0 });
        });
        it('should convert 8-character hex to RGBA object', () => {
            const result = (0, color_utils_js_1.hexToRgba)('#ff0000ff');
            (0, chai_1.expect)(result).to.deep.equal({ r: 1, g: 0, b: 0, a: 1 });
        });
        it('should handle hex without # prefix', () => {
            const result = (0, color_utils_js_1.hexToRgba)('00ff00');
            (0, chai_1.expect)(result).to.deep.equal({ r: 0, g: 1, b: 0 });
        });
        it('should convert semi-transparent colors correctly', () => {
            const result = (0, color_utils_js_1.hexToRgba)('#0000ff80');
            (0, chai_1.expect)(result.r).to.equal(0);
            (0, chai_1.expect)(result.g).to.equal(0);
            (0, chai_1.expect)(result.b).to.equal(1);
            // Alpha 0x80 (128) / 255 ≈ 0.502
            (0, chai_1.expect)(result.a).to.be.closeTo(0.502, 0.01);
        });
        it('should handle mid-range colors', () => {
            const result = (0, color_utils_js_1.hexToRgba)('#7f7f7f');
            // 0x7f (127) / 255 ≈ 0.498
            (0, chai_1.expect)(result.r).to.be.closeTo(0.498, 0.01);
            (0, chai_1.expect)(result.g).to.be.closeTo(0.498, 0.01);
            (0, chai_1.expect)(result.b).to.be.closeTo(0.498, 0.01);
        });
        it('should handle black color', () => {
            const result = (0, color_utils_js_1.hexToRgba)('#000000');
            (0, chai_1.expect)(result).to.deep.equal({ r: 0, g: 0, b: 0 });
        });
        it('should handle white color', () => {
            const result = (0, color_utils_js_1.hexToRgba)('#ffffff');
            (0, chai_1.expect)(result).to.deep.equal({ r: 1, g: 1, b: 1 });
        });
    });
    describe('rgbaToHex', () => {
        it('should convert RGB values to 8-character hex', () => {
            const result = (0, color_utils_js_1.rgbaToHex)(255, 0, 0);
            (0, chai_1.expect)(result).to.equal('#ff0000ff');
        });
        it('should convert RGBA values to 8-character hex', () => {
            const result = (0, color_utils_js_1.rgbaToHex)(255, 0, 0, 0.5);
            (0, chai_1.expect)(result).to.equal('#ff000080');
        });
        it('should handle green color', () => {
            const result = (0, color_utils_js_1.rgbaToHex)(0, 255, 0, 1);
            (0, chai_1.expect)(result).to.equal('#00ff00ff');
        });
        it('should handle blue color', () => {
            const result = (0, color_utils_js_1.rgbaToHex)(0, 0, 255, 1);
            (0, chai_1.expect)(result).to.equal('#0000ffff');
        });
        it('should handle mid-range values', () => {
            const result = (0, color_utils_js_1.rgbaToHex)(127, 127, 127, 1);
            (0, chai_1.expect)(result).to.equal('#7f7f7fff');
        });
        it('should handle black color', () => {
            const result = (0, color_utils_js_1.rgbaToHex)(0, 0, 0, 1);
            (0, chai_1.expect)(result).to.equal('#000000ff');
        });
        it('should handle white color', () => {
            const result = (0, color_utils_js_1.rgbaToHex)(255, 255, 255, 1);
            (0, chai_1.expect)(result).to.equal('#ffffffff');
        });
        it('should handle fully transparent color', () => {
            const result = (0, color_utils_js_1.rgbaToHex)(255, 0, 0, 0);
            (0, chai_1.expect)(result).to.equal('#ff000000');
        });
        it('should round fractional values', () => {
            const result = (0, color_utils_js_1.rgbaToHex)(127.5, 127.5, 127.5, 0.5);
            // 127.5 rounds to 128 (0x80), 0.5 * 255 = 127.5 rounds to 128 (0x80)
            (0, chai_1.expect)(result).to.equal('#80808080');
        });
    });
    describe('Round-trip conversion', () => {
        it('should preserve color when converting hex -> rgba -> hex', () => {
            const originalHex = '#ff8000ff';
            const rgba = (0, color_utils_js_1.hexToRgba)(originalHex);
            // Convert RGBA (0-1 range) back to 0-255 range for rgbaToHex
            const r = Math.round(rgba.r * 255);
            const g = Math.round(rgba.g * 255);
            const b = Math.round(rgba.b * 255);
            const a = rgba.a !== undefined ? rgba.a : 1;
            const resultHex = (0, color_utils_js_1.rgbaToHex)(r, g, b, a);
            (0, chai_1.expect)(resultHex).to.equal(originalHex);
        });
        it('should handle 6-character hex to 8-character hex conversion', () => {
            const originalHex = '#ff8000';
            const rgba = (0, color_utils_js_1.hexToRgba)(originalHex);
            const r = Math.round(rgba.r * 255);
            const g = Math.round(rgba.g * 255);
            const b = Math.round(rgba.b * 255);
            const a = rgba.a !== undefined ? rgba.a : 1;
            const resultHex = (0, color_utils_js_1.rgbaToHex)(r, g, b, a);
            // Should add 'ff' for full opacity
            (0, chai_1.expect)(resultHex).to.equal('#ff8000ff');
        });
    });
});

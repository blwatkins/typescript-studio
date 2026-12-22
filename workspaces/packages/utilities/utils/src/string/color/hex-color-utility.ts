/*
 * Copyright (c) 2024-2026 Brittni Watkins. All rights reserved.
 */

import { StaticInstanceError, StringFormatError, throwError } from '../../error';

import { StringUtility } from '../string-utility';

const regularExpressions = {
    hexColor: /^#(?:[A-F0-9]{6}(?:[A-F0-9]{2})?|[a-f0-9]{6}(?:[a-f0-9]{2})?)$/,
    hexColorRGB: /^#(?:[A-F0-9]{6}|[a-f0-9]{6})$/,
    hexColorRGBA: /^#(?:[A-F0-9]{8}|[a-f0-9]{8})$/
};

/**
 * Static properties and methods for validating formatted hex code color strings.
 */
export class HexColorUtility {
    /**
     * Private constructor.
     *
     * @throws {StaticInstanceError} When the class is instantiated.
     * {@link HexColorUtility} is a static class and cannot be instantiated.
     *
     * @private
     */
    private constructor() {
        throw new StaticInstanceError('HexColorUtility is a static class and cannot be instantiated.');
    }

    /**
     * Gets the regular expression for hex colors.
     *
     * @remarks Case must be consistent in hex color strings: either all lowercase or all uppercase.
     *
     * @returns {RegExp} Regular expression pattern for hex color strings in the format `#RRGGBB` or `#RRGGBBAA`.
     *
     * @public
     */
    public static get hexColor(): RegExp {
        return regularExpressions.hexColor;
    }

    /**
     * Gets the regular expression for hex colors in RGB format.
     *
     * @remarks Case must be consistent in hex color strings: either all lowercase or all uppercase.
     *
     * @returns {RegExp} Regular expression pattern for hex color strings in the format `#RRGGBB`.
     *
     * @public
     */
    public static get hexColorRGB(): RegExp {
        return regularExpressions.hexColorRGB;
    }

    /**
     * Gets the regular expression for hex colors in RGBA format.
     *
     * @remarks Case must be consistent in hex color strings: either all lowercase or all uppercase.
     *
     * @returns {RegExp} Regular expression pattern for hex color strings in the format `#RRGGBBAA`.
     *
     * @public
     */
    public static get hexColorRGBA(): RegExp {
        return regularExpressions.hexColorRGBA;
    }

    /**
     * Is `input` a string matching {@link HexColorUtility.hexColor}?
     *
     * @remarks Case must be consistent in hex color strings: either all lowercase or all uppercase.
     *
     * @see {@link StringUtility.isString}
     * @see {@link HexColorUtility.hexColor}
     *
     * @param {unknown} input
     *
     * @returns {input is string}
     *
     * @public
     */
    public static isHexColor(input: unknown): input is string {
        return StringUtility.isString(input) && HexColorUtility.hexColor.test(input);
    }

    /**
     * Asserts that `input` matches {@link HexColorUtility.hexColor}.
     *
     * @remarks Case must be consistent in hex color strings: either all lowercase or all uppercase.
     *
     * @see {@link HexColorUtility.isHexColor}
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is string}
     *
     * @throws {StringFormatError} When `input` is not a well-formed hex color string.
     *
     * @public
     */
    public static assertHexColor(input: unknown, message?: string): asserts input is string {
        if (!HexColorUtility.isHexColor(input)) {
            throwError(StringFormatError, 'Expected a well-formed hex color string.', message);
        }
    }

    /**
     * Is `input` a string matching {@link HexColorUtility.hexColorRGB}?
     *
     * @remarks Case must be consistent in hex color strings: either all lowercase or all uppercase.
     *
     * @see {@link StringUtility.isString}
     * @see {@link HexColorUtility.hexColorRGB}
     *
     * @param {unknown} input
     *
     * @returns {input is string}
     *
     * @public
     */
    public static isHexColorRGB(input: unknown): input is string {
        return StringUtility.isString(input) && HexColorUtility.hexColorRGB.test(input);
    }

    /**
     * Asserts that `input` matches {@link HexColorUtility.hexColorRGB}.
     *
     * @remarks Case must be consistent in hex color strings: either all lowercase or all uppercase.
     *
     * @see {@link HexColorUtility.isHexColorRGB}
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is string}
     *
     * @throws {StringFormatError} When `input` is not a well-formed hex color RGB string.
     *
     * @public
     */
    public static assertHexColorRGB(input: unknown, message?: string): asserts input is string {
        if (!HexColorUtility.isHexColorRGB(input)) {
            throwError(StringFormatError, 'Expected a well-formed hex color RGB string.', message);
        }
    }

    /**
     * Is `input` a string matching {@link HexColorUtility.hexColorRGBA}?
     *
     * @remarks Case must be consistent in hex color strings: either all lowercase or all uppercase.
     *
     * @see {@link StringUtility.isString}
     * @see {@link HexColorUtility.hexColorRGBA}
     *
     * @param {unknown} input
     *
     * @returns {input is string}
     *
     * @public
     */
    public static isHexColorRGBA(input: unknown): input is string {
        return StringUtility.isString(input) && HexColorUtility.hexColorRGBA.test(input);
    }

    /**
     * Asserts that `input` matches {@link HexColorUtility.hexColorRGBA}.
     *
     * @remarks Case must be consistent in hex color strings: either all lowercase or all uppercase.
     *
     * @see {@link HexColorUtility.isHexColorRGBA}
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is string}
     *
     * @throws {StringFormatError} When `input` is not a well-formed hex color RGBA string.
     *
     * @public
     */
    public static assertHexColorRGBA(input: unknown, message?: string): asserts input is string {
        if (!HexColorUtility.isHexColorRGBA(input)) {
            throwError(StringFormatError, 'Expected a well-formed hex color RGBA string.', message);
        }
    }

     // TODO - stripAlpha(rgbaHex: string)
}

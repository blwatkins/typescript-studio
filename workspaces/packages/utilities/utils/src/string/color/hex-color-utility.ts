/*
 * Copyright (c) 2024-2026 Brittni Watkins. All rights reserved.
 */

import { StaticInstanceError, StringFormatError, throwError } from '../../error';

import { SlugUtility } from '../slug';
import { StringUtility } from '../string-utility';

const regularExpressions = {
    hexColor: /^#(?:[A-F0-9]{6}(?:[A-F0-9]{2})?|[a-f0-9]{6}(?:[a-f0-9]{2})?)$/,
    hexColorRGB: /^#(?:[A-F0-9]{6}|[a-f0-9]{6})$/,
    hexColorRGBA: /^#(?:[A-F0-9]{8}|[a-f0-9]{8})$/,
    hexColorSlug: /^[a-f0-9]{6}$/
};

/**
 * Static properties and methods for validating and building hex-code color strings.
 *
 * This class is static and cannot be instantiated.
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
     * Gets the regular expression for hex colors in the format `#RRGGBB` or `#RRGGBBAA`.
     *
     * @remarks Case must be consistent in hex color strings: either all lowercase or all uppercase.
     *
     * @returns {RegExp}
     *
     * @public
     */
    public static get hexColor(): RegExp {
        return regularExpressions.hexColor;
    }

    /**
     * Gets the regular expression for hex colors in the format `#RRGGBB`.
     *
     * @remarks Case must be consistent in hex color strings: either all lowercase or all uppercase.
     *
     * @returns {RegExp}
     *
     * @public
     */
    public static get hexColorRGB(): RegExp {
        return regularExpressions.hexColorRGB;
    }

    /**
     * Gets the regular expression for hex colors in the format `#RRGGBBAA`.
     *
     * @remarks Case must be consistent in hex color strings: either all lowercase or all uppercase.
     *
     * @returns {RegExp}
     *
     * @public
     */
    public static get hexColorRGBA(): RegExp {
        return regularExpressions.hexColorRGBA;
    }

    public static get hexColorSlug(): RegExp {
        return regularExpressions.hexColorSlug;
    }

    /**
     * Is `input` a well-formed hex color string?
     *
     * @see {@link StringUtility.assertString}
     * @see {@link HexColorUtility.hexColor}
     *
     * @param {string} input
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     *
     * @public
     */
    public static isHexColor(input: string): boolean {
        StringUtility.assertString(input);
        return HexColorUtility.hexColor.test(input);
    }

    /**
     * Asserts that `input` is a well-formed hex color string.
     *
     * @see {@link HexColorUtility.isHexColor}
     *
     * @param {string} input
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {StringFormatError} When `input` is not a well-formed hex color string.
     *
     * @public
     */
    public static assertHexColor(input: string, message?: string): void {
        if (!HexColorUtility.isHexColor(input)) {
            throwError(StringFormatError, 'Expected a well-formed hex color string.', message);
        }
    }

    /**
     * Is `input` a well-formed RGB hex color string?
     *
     * @see {@link StringUtility.assertString}
     * @see {@link HexColorUtility.hexColorRGB}
     *
     * @param {string} input
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     *
     * @public
     */
    public static isHexColorRGB(input: string): boolean {
        StringUtility.assertString(input);
        return HexColorUtility.hexColorRGB.test(input);
    }

    /**
     * Asserts that `input` is a well-formed RGB hex color string.
     *
     * @see {@link HexColorUtility.isHexColorRGB}
     *
     * @param {string} input
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {StringFormatError} When `input` is not a well-formed RGB hex color string.
     *
     * @public
     */
    public static assertHexColorRGB(input: string, message?: string): void {
        if (!HexColorUtility.isHexColorRGB(input)) {
            throwError(StringFormatError, 'Expected a well-formed RGB hex color string.', message);
        }
    }

    /**
     * Is `input` a well-formed RGBA hex color string?
     *
     * @see {@link StringUtility.assertString}
     * @see {@link HexColorUtility.hexColorRGBA}
     *
     * @param {string} input
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     *
     * @public
     */
    public static isHexColorRGBA(input: string): boolean {
        StringUtility.assertString(input);
        return HexColorUtility.hexColorRGBA.test(input);
    }

    /**
     * Asserts that `input` is a well-formed RGBA hex color string.
     *
     * @see {@link HexColorUtility.isHexColorRGBA}
     *
     * @param {string} input
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {StringFormatError} When `input` is not a well-formed RGBA hex color string.
     *
     * @public
     */
    public static assertHexColorRGBA(input: string, message?: string): void {
        if (!HexColorUtility.isHexColorRGBA(input)) {
            throwError(StringFormatError, 'Expected a well-formed RGBA hex color string.', message);
        }
    }

    /**
     * Is `input` a well-formed hex color slug?
     *
     * @see {@link StringUtility.assertString}
     * @see {@link HexColorUtility.isHexColor}
     * @see {@link SlugUtility.isSlug}
     *
     * @param {string} input
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     *
     * @public
     */
    public static isSlug(input: string): boolean {
        StringUtility.assertString(input);
        return HexColorUtility.isHexColor(`#${input}`) && SlugUtility.isSlug(input);
    }

    /**
     * Asserts that `input` is a well-formed hex color slug.
     *
     * @see {@link HexColorUtility.isSlug}
     *
     * @param {string} input
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {StringFormatError} When `input` is not a well-formed hex color slug.
     *
     * @public
     */
    public static assertSlug(input: string, message?: string): void {
        if (!HexColorUtility.isSlug(input)) {
            throwError(StringFormatError, 'Expected a well-formed hex color slug.', message);
        }
    }

    /**
     * Is `input` a well-formed RGB hex color slug?
     *
     * @see {@link StringUtility.assertString}
     * @see {@link HexColorUtility.isHexColorRGB}
     * @see {@link SlugUtility.isSlug}
     *
     * @param {string} input
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     *
     * @public
     */
    public static isRGBSlug(input: string): boolean {
        StringUtility.assertString(input);
        return HexColorUtility.isHexColorRGB(`#${input}`) && SlugUtility.isSlug(input);
    }

    /**
     * Asserts that `input` is a well-formed RGB hex color slug.
     *
     * @see {@link HexColorUtility.isRGBSlug}
     *
     * @param {string} input
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {StringFormatError} When `input` is not a well-formed RGB hex color slug.
     *
     * @public
     */
    public static assertRGBSlug(input: string, message?: string): void {
        if (!HexColorUtility.isRGBSlug(input)) {
            throwError(StringFormatError, 'Expected a well-formed RGB hex color slug.', message);
        }
    }

    /**
     * Is `input` a well-formed RGBA hex color slug?
     *
     * @see {@link StringUtility.assertString}
     * @see {@link HexColorUtility.isHexColorRGBA}
     * @see {@link SlugUtility.isSlug}
     *
     * @param {string} input
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     *
     * @public
     */
    public static isRGBASlug(input: string): boolean {
        StringUtility.assertString(input);
        return HexColorUtility.isHexColorRGBA(`#${input}`) && SlugUtility.isSlug(input);
    }

    /**
     * Asserts that `input` is a well-formed RGBA hex color slug.
     *
     * @see {@link HexColorUtility.isRGBASlug}
     *
     * @param {string} input
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {StringFormatError} When `input` is not a well-formed RGBA hex color slug.
     *
     * @public
     */
    public static assertRGBASlug(input: string, message?: string): void {
        if (!HexColorUtility.isRGBASlug(input)) {
            throwError(StringFormatError, 'Expected a well-formed RGBA hex color slug.', message);
        }
    }

    /**
     * Strips the alpha channel from a hex color string, if an alpha channel is present.
     *
     * @see {@link StringUtility.assertString}
     * @see {@link HexColorUtility.assertHexColor}
     *
     * @param {string} color
     *
     * @returns {string}
     *
     * @throws {PrimitiveTypeError} When `color` is not a string.
     * @throws {StringFormatError} When `color` is not a well-formed hex color string.
     *
     * @public
     */
    public static stripAlpha(color: string): string {
        StringUtility.assertString(color, 'color must be a string.');
        HexColorUtility.assertHexColor(color, 'color must be a well-formed hex color.');

        if (HexColorUtility.isHexColorRGB(color)) {
            return color;
        }

        return color.substring(0, color.length - 2);
    }
}

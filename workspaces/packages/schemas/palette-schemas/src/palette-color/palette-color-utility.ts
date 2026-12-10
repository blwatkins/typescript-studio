/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { SlugUtility, HexColorRGB } from '@blwatkins/base-schemas';

import {
    ArrayUtility,
    BooleanUtility,
    HexColorUtility,
    SchemaTypeError,
    StaticInstanceError,
    StringUtility,
    throwError
} from '@blwatkins/utils';

import { PaletteColor, paletteColorValidator } from './palette-color';
import { PaletteColorSlug, paletteColorSlugValidator } from './palette-color-slug';

/**
 * Static properties and methods for validating {@link PaletteColor} objects.
 *
 * This class is static and cannot be instantiated.
 */
export class PaletteColorUtility {
    /**
     * Private constructor.
     *
     * @throws {StaticInstanceError} When the class is instantiated.
     * {@link PaletteColorUtility} is a static class and cannot be instantiated.
     *
     * @private
     */
    private constructor() {
        throw new StaticInstanceError('PaletteColorUtility is a static class and cannot be instantiated.');
    }

    /**
     * Is `input` a well-formed {@link PaletteColor}?
     *
     * @remarks A well-formed {@link PaletteColor} must fulfill the following requirements:
     * - Must satisfy {@link paletteColorSchema}.
     * - Must have a name that can be converted to a well-formed {@link Slug}, if provided.
     *
     * @see {@link paletteColorValidator}
     * @see {@link SlugUtility.buildSlug}
     *
     * @param {unknown} input
     *
     * @returns {input is PaletteColor}
     *
     * @public
     */
    public static isPaletteColor(input: unknown): input is PaletteColor {
        if (paletteColorValidator.Check(input)) {
            if (input.name !== undefined) {
                try {
                    SlugUtility.buildSlug(input.name);
                    return true;
                } catch {
                    return false;
                }
            }

            return true;
        }

        return false;
    }

    /**
     * Asserts that `input` is a well-formed {@link PaletteColor}.
     *
     * @see {@link PaletteColorUtility.isPaletteColor}
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is PaletteColor}
     *
     * @throws {SchemaTypeError} When `input` is not a well-formed {@link PaletteColor}.
     *
     * @public
     */
    public static assertPaletteColor(input: unknown, message?: string): asserts input is PaletteColor {
        if (!PaletteColorUtility.isPaletteColor(input)) {
            throwError(SchemaTypeError, 'Expected input to be a well-formed PaletteColor.', message);
        }
    }

    /**
     * Is `input` a well-formed {@link PaletteColorSlug}?
     *
     * @see {@link paletteColorSlugValidator}
     *
     * @param {unknown} input
     *
     * @returns {input is PaletteColorSlug}
     *
     * @public
     */
    public static isPaletteColorSlug(input: unknown): input is PaletteColorSlug {
        return paletteColorSlugValidator.Check(input);
    }

    /**
     * Asserts that `input` is a well-formed {@link PaletteColorSlug}.
     *
     * @see {@link PaletteColorUtility.isPaletteColorSlug}
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is PaletteColorSlug}
     *
     * @throws {SchemaTypeError} When `input` is not a well-formed {@link PaletteColorSlug}.
     *
     * @public
     */
    public static assertPaletteColorSlug(input: unknown, message?: string): asserts input is PaletteColorSlug {
        if (!PaletteColorUtility.isPaletteColorSlug(input)) {
            throwError(SchemaTypeError, 'Expected input to be a well-formed PaletteColorSlug.', message);
        }
    }

    /**
     * Builds the slug of `color`.
     *
     * @see {@link HexColorUtility.assertHexColorRGB}
     * @see {@link PaletteColorUtility.assertPaletteColor}
     *
     * @param {HexColorRGB | PaletteColor} color
     *
     * @returns {PaletteColorSlug}
     *
     * @throws {PrimitiveTypeError} When `color` is a string that is not a well-formed {@link HexColorRGB}.
     * @throws {SchemaTypeError} When `color` is not a string and not a well-formed {@link PaletteColor}.
     *
     * @public
     */
    public static buildSlug(color: HexColorRGB | PaletteColor): PaletteColorSlug {
        let hexString: string;

        if (StringUtility.isString(color)) {
            HexColorUtility.assertHexColorRGB(color, 'color must be a well-formed HexColorRGB.');
            hexString = color;
        } else {
            PaletteColorUtility.assertPaletteColor(color, 'color must be a well-formed PaletteColor.');
            hexString = color.hex;
        }

        return SlugUtility.buildSlug(hexString);
    }

    /**
     * Copies `colors`.
     *
     * @see {@link ArrayUtility.assertDenseArray}
     * @see {@link ArrayUtility.assertMinLength}
     * @see {@link PaletteColorUtility.assertPaletteColor}
     *
     * @param {PaletteColor[]} colors
     *
     * @returns {PaletteColor[]} A shallow copy of `colors`.
     *
     * @throws {PrimitiveTypeError} When `colors` is not a dense array.
     * @throws {LengthRangeError} When `colors` is an empty array.
     * @throws {SchemaTypeError} When any element of `colors` is not a well-formed {@link PaletteColor}.
     *
     * @public
     */
    public static copyPaletteColors(colors: PaletteColor[]): PaletteColor[];
    /**
     * Copies `colors`.
     *
     * @see {@link BooleanUtility.assertBoolean}
     * @see {@link ArrayUtility.assertDenseArray}
     * @see {@link ArrayUtility.assertMinLength}
     * @see {@link PaletteColorUtility.assertPaletteColor}
     *
     * @param {PaletteColor[] | undefined} colors
     * @param {boolean} optional When `optional` is `false`, `colors` must be a dense, non-empty array of well-formed {@link PaletteColor} objects.
     * When `optional` is `true`, `colors` may be `undefined`.
     *
     * @returns {PaletteColor[] | undefined} A shallow copy of `colors`, or `undefined` when `optional` is `true` and `colors` is `undefined`.
     *
     * @throws {PrimitiveTypeError} When `optional` is not a boolean.
     * @throws {PrimitiveTypeError} When `colors` is not a dense array.
     * @throws {LengthRangeError} When `colors` is an empty array.
     * @throws {SchemaTypeError} When any element of `colors` is not a well-formed {@link PaletteColor}.
     *
     * @public
     */
    public static copyPaletteColors(colors: PaletteColor[] | undefined, optional: boolean): PaletteColor[] | undefined;
    public static copyPaletteColors(colors: PaletteColor[] | undefined, optional: boolean = false): PaletteColor[] | undefined {
        BooleanUtility.assertBoolean(optional, 'optional must be a boolean.');

        if (!optional || colors !== undefined) {
            PaletteColorUtility.#assertPaletteColors(colors);
            return [...colors];
        }

        return undefined;
    }

    /**
     * Asserts that `colors` is a dense, non-empty array of well-formed {@link PaletteColor} objects.
     *
     * @see {@link ArrayUtility.assertDenseArray}
     * @see {@link ArrayUtility.assertMinLength}
     * @see {@link PaletteColorUtility.assertPaletteColor}
     *
     * @param {PaletteColor[] | undefined} colors
     *
     * @returns {asserts colors is PaletteColor[]}
     *
     * @throws {PrimitiveTypeError} When `colors` is not a dense array.
     * @throws {LengthRangeError} When `colors` is an empty array.
     * @throws {SchemaTypeError} When any element of `colors` is not a well-formed {@link PaletteColor}.
     *
     * @private
     */
    static #assertPaletteColors(colors: PaletteColor[] | undefined): asserts colors is PaletteColor[] {
        ArrayUtility.assertDenseArray(colors, 'colors must be a dense array.');
        ArrayUtility.assertMinLength(colors, 1, 'colors must contain at least one element.');
        colors.forEach((color: PaletteColor) => {
            PaletteColorUtility.assertPaletteColor(color, 'Every element of colors must be a well-formed PaletteColor.');
        });
    }
}

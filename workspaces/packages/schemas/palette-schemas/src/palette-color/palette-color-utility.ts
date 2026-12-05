/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import {
    ArrayUtility,
    BooleanUtility,
    SchemaTypeError,
    StaticInstanceError,
    throwError
} from '@blwatkins/utils';

import { PaletteColor, paletteColorValidator } from './palette-color';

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
     * @see {@link paletteColorValidator}
     *
     * @param {unknown} input
     *
     * @returns {input is PaletteColor}
     *
     * @public
     */
    public static isPaletteColor(input: unknown): input is PaletteColor {
        return paletteColorValidator.Check(input);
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
     * Copies `colors`.
     *
     * @see {@link ArrayUtility.assertDenseArray}
     * @see {@link ArrayUtility.assertMinLength}
     * @see {@link PaletteColorUtility.assertPaletteColor}
     *
     * @param {PaletteColor[]} colors
     *
     * @returns {PaletteColor[]}
     *
     * @throws {PrimitiveTypeError} When `colors` is not a dense array.
     * @throws {LengthRangeError} When `colors` does not contain at least two elements.
     * @throws {SchemaTypeError} When `colors` is not an array of well-formed {@link PaletteColor} objects.
     *
     * @public
     */
    public static copyPaletteColors(colors: PaletteColor[]): PaletteColor[];
    /**
     * Copies `colors`.
     *
     * @remarks When `optional` is `false`, `colors` must be a dense array of at least two well-formed {@link PaletteColor} objects.
     * When `optional` is `true`, `colors` may be `undefined`.
     *
     * @see {@link BooleanUtility.assertBoolean}
     * @see {@link ArrayUtility.assertDenseArray}
     * @see {@link ArrayUtility.assertMinLength}
     * @see {@link PaletteColorUtility.assertPaletteColor}
     *
     * @param {PaletteColor[] | undefined} colors
     * @param {boolean} [optional]
     *
     * @returns {PaletteColor[] | undefined}
     *
     * @throws {PrimitiveTypeError} When `optional` is not a boolean.
     * @throws {PrimitiveTypeError} When `colors` is not a dense array.
     * @throws {LengthRangeError} When `colors` does not contain at least two elements.
     * @throws {SchemaTypeError} When `colors` is not an array of well-formed {@link PaletteColor} objects.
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
     * Asserts that `colors` is a dense array of at least two well-formed {@link PaletteColor} objects.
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
     * @throws {LengthRangeError} When `colors` does not contain at least two elements.
     * @throws {SchemaTypeError} When `colors` is not an array of well-formed {@link PaletteColor} objects.
     *
     * @private
     */
    static #assertPaletteColors(colors: PaletteColor[] | undefined): asserts colors is PaletteColor[] {
        ArrayUtility.assertDenseArray(colors, 'colors must be a dense array.');
        ArrayUtility.assertMinLength(colors, 2, 'colors must have at least two elements.');
        colors.forEach((source: PaletteColor) => {
            PaletteColorUtility.assertPaletteColor(source, 'Every element of colors must be a well-formed PaletteColor.');
        });
    }
}

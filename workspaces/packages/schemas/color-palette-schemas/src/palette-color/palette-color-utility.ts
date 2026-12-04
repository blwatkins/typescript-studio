/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { SchemaTypeError, StaticInstanceError, throwError } from '@blwatkins/utils';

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
}

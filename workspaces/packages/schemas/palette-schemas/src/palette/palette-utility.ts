/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { SchemaTypeError, SlugUtility, StaticInstanceError, throwError } from '@blwatkins/utils';

import { PaletteColor } from '../palette-color';

import { Palette, paletteValidator } from './palette';

/**
 * Static properties and methods for validating {@link Palette} objects.
 *
 * This class is static and cannot be instantiated.
 */
export class PaletteUtility {
    /**
     * Private constructor.
     *
     * @throws {StaticInstanceError} When the class is instantiated.
     * {@link PaletteUtility} is a static class and cannot be instantiated.
     *
     * @private
     */
    private constructor() {
        throw new StaticInstanceError('PaletteUtility is a static class and cannot be instantiated.');
    }

    /**
     * Is `input` a well-formed {@link Palette}?
     *
     * @remarks A well-formed {@link Palette} must fulfill the following requirements:
     * - Must satisfy {@link paletteSchema}.
     * - Must only contain unique hex colors, compared case-insensitively.
     *
     * @see {@link paletteValidator}
     *
     * @param {unknown} input
     *
     * @returns {input is Palette}
     *
     * @public
     */
    public static isPalette(input: unknown): input is Palette {
        if (paletteValidator.Check(input)) {
            const colorSlugs: Set<string> = new Set<string>(input.colors.map((color: PaletteColor): string => SlugUtility.toSlug(color.hex)));
            return colorSlugs.size === input.colors.length;
        }

        return false;
    }

    /**
     * Asserts that `input` is a well-formed {@link Palette}.
     *
     * @see {@link PaletteUtility.isPalette}
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is Palette}
     *
     * @throws {SchemaTypeError} When `input` is not a well-formed {@link Palette}.
     *
     * @public
     */
    public static assertPalette(input: unknown, message?: string): asserts input is Palette {
        if (!PaletteUtility.isPalette(input)) {
            throwError(SchemaTypeError, 'Expected input to be a well-formed Palette.', message);
        }
    }
}

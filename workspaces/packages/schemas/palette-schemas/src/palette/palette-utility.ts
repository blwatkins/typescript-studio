/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { SlugUtility } from '@blwatkins/base-schemas';
import { SchemaTypeError, StaticInstanceError, throwError } from '@blwatkins/utils';

import { PaletteColorUtility, PaletteColor, PaletteColorSlug } from '../palette-color';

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
     * - Must have a name that can be converted to a well-formed {@link Slug}.
     * - Must not contain two colors with the same hex color, compared case-insensitively.
     *
     * @see {@link paletteValidator}
     * @see {@link PaletteColorUtility.buildSlug}
     * @see {@link SlugUtility.buildSlug}
     *
     * @param {unknown} input
     *
     * @returns {input is Palette}
     *
     * @public
     */
    public static isPalette(input: unknown): input is Palette {
        if (paletteValidator.Check(input)) {
            const colorSlugs: Set<PaletteColorSlug> = new Set<PaletteColorSlug>(input.colors.map((color: PaletteColor): PaletteColorSlug => PaletteColorUtility.buildSlug(color.hex)));

            try {
                SlugUtility.buildSlug(input.name);
                return colorSlugs.size === input.colors.length;
            } catch {
                return false;
            }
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

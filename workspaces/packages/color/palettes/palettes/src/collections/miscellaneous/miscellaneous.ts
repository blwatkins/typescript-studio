/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteMap } from '@blwatkins/palette-models';
import { Palette } from '@blwatkins/palette-schemas';
import { ValueRangeError, throwError } from '@blwatkins/utils';

/**
 * Map of miscellaneous {@link Palette} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/palettes/miscellaneous/index.html Brittni's TypeScript Studio - Miscellaneous Palettes}
 *
 * @type {PaletteMap}
 * @category Miscellaneous
 */
export const miscellaneousPalettes: PaletteMap = new PaletteMap();

/**
 * Registers `palette` to {@link miscellaneousPalettes}.
 *
 * @see {@link PaletteMap.add}
 *
 * @param {Palette} palette
 *
 * @returns {void}
 *
 * @throws {SchemaTypeError} When `palette` is not a well-formed {@link Palette}.
 * @throws {ValueRangeError} When `palette` already exists in {@link miscellaneousPalettes}.
 *
 * @category Miscellaneous
 */
export function registerMiscellaneousPalette(palette: Palette): void {
    const success: boolean = miscellaneousPalettes.add(palette);

    if (!success) {
        throwError(ValueRangeError, `palette already exists in miscellaneousPalettes: ${palette.name}.`);
    }
}

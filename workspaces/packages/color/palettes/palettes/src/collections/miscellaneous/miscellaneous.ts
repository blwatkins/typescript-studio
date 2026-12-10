/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteMap } from '@blwatkins/palette-models';
import { Palette } from '@blwatkins/palette-schemas';

import { registerPalette } from '../all-palettes';

/**
 * Map of miscellaneous {@link Palette} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/palettes/miscellaneous/index.html Brittni's TypeScript Studio - Miscellaneous Palettes}
 *
 * @type {PaletteMap}
 */
export const miscellaneousPalettes: PaletteMap = new PaletteMap();

/**
 * Registers `palette` to {@link miscellaneousPalettes}.
 *
 * @see {@link registerPalette}
 * @see {@link PaletteMap.add}
 *
 * @param {Palette} palette
 *
 * @returns {void}
 *
 * @throws {SchemaTypeError} When `palette` is not a well-formed {@link Palette}.
 */
export function registerMiscellaneousPalette(palette: Palette): void {
    registerPalette(palette);
    miscellaneousPalettes.add(palette);
}

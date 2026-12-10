/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteMap } from '@blwatkins/palette-models';
import { Palette } from '@blwatkins/palette-schemas';

/**
 * Map of all {@link Palette} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/palettes/all.html Brittni's TypeScript Studio - All Palettes}
 *
 * @type {PaletteMap}
 */
export const allPalettes: PaletteMap = new PaletteMap();

/**
 * Registers `palette` to {@link allPalettes}.
 *
 * @see {@link PaletteMap.add}
 *
 * @param {Palette} palette
 *
 * @returns {void}
 *
 * @throws {SchemaTypeError} When `palette` is not a well-formed {@link Palette}.
 */
export function registerPalette(palette: Palette): void {
    allPalettes.add(palette);
}

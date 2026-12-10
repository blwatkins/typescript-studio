/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColorMap } from '@blwatkins/palette-models';
import { PaletteColor } from '@blwatkins/palette-schemas';

import { registerPaletteColor } from '../all-palette-colors';

/**
 * Map of RGB hex colors to pink {@link PaletteColor} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/colors/pink/index.html Brittni's TypeScript Studio - Pink Colors}
 *
 * @type {PaletteColorMap}
 */
export const pinkPaletteColors: PaletteColorMap = new PaletteColorMap();

/**
 * Registers `color` to {@link pinkPaletteColors}.
 *
 * @see {@link registerPaletteColor}
 * @see {@link PaletteColorMap.add}
 *
 * @param {PaletteColor} color
 *
 * @returns {void}
 *
 * @throws {SchemaTypeError} When `color` is not a well-formed {@link PaletteColor}.
 */
export function registerPinkPaletteColor(color: PaletteColor): void {
    registerPaletteColor(color);
    pinkPaletteColors.add(color);
}

/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColorMap } from '@blwatkins/palette-models';
import { PaletteColor } from '@blwatkins/palette-schemas';

/**
 * Map of RGB hex colors to all {@link PaletteColor} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/colors/index.html Brittni's TypeScript Studio - Colors}
 *
 * @type {PaletteColorMap}
 */
export const allPaletteColors: PaletteColorMap = new PaletteColorMap();

/**
 * Registers `color` to {@link allPaletteColors}.
 *
 * @see {@link PaletteColorMap.add}
 *
 * @param {PaletteColor} color
 *
 * @returns {void}
 *
 * @throws {SchemaTypeError} When `color` is not a well-formed {@link PaletteColor}.
 */
export function registerPaletteColor(color: PaletteColor): void {
    allPaletteColors.add(color);
    // TODO - Add to color names cache
}

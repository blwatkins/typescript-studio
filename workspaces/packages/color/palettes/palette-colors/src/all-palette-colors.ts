/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColorMap } from '@blwatkins/color-utils';
import { PaletteColorUtility, PaletteColor } from '@blwatkins/palette-schemas';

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
 * @see {@link PaletteColorUtility.assertPaletteColor}
 *
 * @param {PaletteColor} color
 *
 * @returns {void}
 *
 * @throws {SchemaTypeError} When `color` is not a well-formed {@link PaletteColor}.
 */
export function registerPaletteColor(color: PaletteColor): void {
    PaletteColorUtility.assertPaletteColor(color, 'color must be a well-formed PaletteColor.');
    allPaletteColors.set(color.hex.toUpperCase(), color);
    // TODO - Add to color names cache
}

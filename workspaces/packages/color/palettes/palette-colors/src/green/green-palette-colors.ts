/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColorMap } from '@blwatkins/palette-models';
import { PaletteColor } from '@blwatkins/palette-schemas';

import { registerPaletteColor } from '../all-palette-colors';

/**
 * Map of green {@link PaletteColor} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/colors/green/index.html Brittni's TypeScript Studio - Green Colors}
 *
 * @type {PaletteColorMap}
 */
export const greenPaletteColors: PaletteColorMap = new PaletteColorMap();

/**
 * Registers `color` to {@link greenPaletteColors}.
 *
 * @see {@link registerPaletteColor}
 * @see {@link PaletteColorMap.add}
 *
 * @param {PaletteColor} color
 *
 * @returns {void}
 *
 * @throws {SchemaTypeError} When `color` is not a well-formed {@link PaletteColor}.
 * @throws {ValueRangeError} When `color` already exists in {@link allPaletteColors}.
 */
export function registerGreenPaletteColor(color: PaletteColor): void {
    registerPaletteColor(color);
    greenPaletteColors.add(color);
}

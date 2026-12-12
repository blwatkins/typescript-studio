/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColorMap } from '@blwatkins/palette-models';
import { PaletteColor } from '@blwatkins/palette-schemas';

import { registerPaletteColor } from '../all-palette-colors';

/**
 * Map of gray {@link PaletteColor} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/colors/gray/index.html Brittni's TypeScript Studio - Gray Colors}
 *
 * @type {PaletteColorMap}
 */
export const grayPaletteColors: PaletteColorMap = new PaletteColorMap();

/**
 * Registers `color` to {@link grayPaletteColors}.
 *
 * @see {@link registerPaletteColor}
 *
 * @param {PaletteColor} color
 *
 * @returns {void}
 *
 * @throws {SchemaTypeError} When `color` is not a well-formed {@link PaletteColor}.
 * @throws {ValueRangeError} When `color` already exists in {@link allPaletteColors}.
 */
export function registerGrayPaletteColor(color: PaletteColor): void {
    registerPaletteColor(color);
    grayPaletteColors.add(color);
}

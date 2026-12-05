/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { HexColorRGB } from '@blwatkins/base-schemas';
import { PaletteColor } from '@blwatkins/palette-schemas';

import { registerPaletteColor } from '../all-palette-colors';

/**
 * Map of RGB hex colors to black {@link PaletteColor} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/colors/black/index.html Brittni's TypeScript Studio - Black Colors}
 *
 * @type {Map<HexColorRGB, PaletteColor>}
 */
export const blackPaletteColors: Map<HexColorRGB, PaletteColor> = new Map<HexColorRGB, PaletteColor>();

/**
 * Registers `color` to {@link blackPaletteColors}.
 *
 * @see {@link registerPaletteColor}
 *
 * @param {PaletteColor} color
 *
 * @returns {void}
 *
 * @throws {SchemaTypeError} When `color` is not a well-formed {@link PaletteColor}.
 */
export function registerBlackPaletteColor(color: PaletteColor): void {
    registerPaletteColor(color);
    blackPaletteColors.set(color.hex.toUpperCase(), color);
}

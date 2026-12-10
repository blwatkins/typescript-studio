/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColorMap } from '@blwatkins/palette-models';
import { PaletteColor } from '@blwatkins/palette-schemas';
import { ValueRangeError, throwError } from '@blwatkins/utils';

/**
 * Map of all {@link PaletteColor} objects.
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
    const success: boolean = allPaletteColors.add(color);

    if (!success) {
        throwError(ValueRangeError, `Failed to register PaletteColor: ${color.hex}. PaletteColor already exists in all colors map.`);
    }

    // TODO - Add to color names cache
}

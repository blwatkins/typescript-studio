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
 * @throws {ValueRangeError} When `color` already exists in {@link allPaletteColors}.
 */
export function registerPaletteColor(color: PaletteColor): void {
    const success: boolean = allPaletteColors.add(color);

    if (!success) {
        throwError(ValueRangeError, `color already exists in allPaletteColors: ${color.hex}.`);
    }

    // TODO - Add to color names cache
}

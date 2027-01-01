/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { PaletteMap } from '@blwatkins/palette-models';

import * as palettes from '../palettes';

/**
 * Map of all {@link Palette} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/palettes/all.html Brittni's TypeScript Studio - All Palettes}
 *
 * @type {PaletteMap}
 */
export const allPalettes: PaletteMap = PaletteMap.buildFrom(Object.values(palettes));

/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { PaletteMap } from '@blwatkins/palette-models';

import { alexCristachePalettes } from './alex-cristache';

/**
 * Map of curated {@link Palette} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/palettes/curated/index.html Brittni's TypeScript Studio - Curated Palettes}
 *
 * @type {PaletteMap}
 */
export const curatedPalettes: PaletteMap = PaletteMap.buildFrom([
    ...alexCristachePalettes.values()
]);

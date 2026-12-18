/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteMap } from '@blwatkins/palette-models';

import { miscellaneousPalettes } from './miscellaneous';

/**
 * Map of all {@link Palette} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/palettes/all.html Brittni's TypeScript Studio - All Palettes}
 *
 * @type {PaletteMap}
 * @category All Palettes
 */
export const allPalettes: PaletteMap = PaletteMap.buildFrom([
    ...miscellaneousPalettes.values()
]);

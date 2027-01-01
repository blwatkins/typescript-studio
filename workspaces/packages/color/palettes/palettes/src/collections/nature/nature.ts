/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { PaletteMap } from '@blwatkins/palette-models';

import { flowerPalettes } from './flower';
import { gemstonePalettes } from './gemstone';

/**
 * Map of nature {@link Palette} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/palettes/nature/index.html Brittni's TypeScript Studio - Nature Palettes}
 *
 * @type {PaletteMap}
 */
export const naturePalettes: PaletteMap = PaletteMap.buildFrom([
    ...flowerPalettes.values(),
    ...gemstonePalettes.values()
]);

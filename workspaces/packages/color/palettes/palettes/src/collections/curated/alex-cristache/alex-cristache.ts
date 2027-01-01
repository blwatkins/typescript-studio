/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { PaletteMap } from '@blwatkins/palette-models';

import { mindfulPalettes } from './mindful-palettes';

/**
 * Map of {@link Palette} objects curated by Alex Cristache.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/palettes/curated/alex-cristache/index.html Brittni's TypeScript Studio - Alex Cristache Palettes}
 * @see {@link https://alexcristache.gumroad.com/ Alex Cristache}
 *
 * @type {PaletteMap}
 */
export const alexCristachePalettes: PaletteMap = PaletteMap.buildFrom([
    ...mindfulPalettes.values()
]);

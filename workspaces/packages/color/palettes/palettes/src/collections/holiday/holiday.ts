/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { PaletteMap } from '@blwatkins/palette-models';

import { christmasPalettes } from './christmas';

/**
 * Map of holiday {@link Palette} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/palettes/holiday/index.html Brittni's TypeScript Studio - Holiday Palettes}
 *
 * @type {PaletteMap}
 */
export const holidayPalettes: PaletteMap = PaletteMap.buildFrom([
    ...christmasPalettes.values()
]);

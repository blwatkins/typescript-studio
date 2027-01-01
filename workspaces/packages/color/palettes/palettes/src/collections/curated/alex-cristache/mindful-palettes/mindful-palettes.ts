/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { PaletteMap } from '@blwatkins/palette-models';

import * as palettes from '../../../../palettes/a-m/g-m/j-m/m/mindful-palettes';

/**
 * Map of Mindful Palettes {@link Palette} objects, curated by Alex Cristache.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/palettes/curated/alex-cristache/mindful-palettes/index.html Brittni's TypeScript Studio - Mindful Palettes}
 * @see {@link https://alexcristache.gumroad.com/ Alex Cristache}
 * @see {@link https://www.patreon.com/collection/1841082 Patreon - Alex Cristache: Mindful Palettes}
 *
 * @type {PaletteMap}
 */
export const mindfulPalettes: PaletteMap = PaletteMap.buildFrom(Object.values(palettes));

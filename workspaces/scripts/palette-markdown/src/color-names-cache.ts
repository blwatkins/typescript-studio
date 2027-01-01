/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { colornames } from 'color-name-list';

import { ArrayColorNamesSource, ColorNamesCache, ColorNamesSource } from '@blwatkins/color-utils';
import { allPaletteColors } from '@blwatkins/palette-colors';

const source: ColorNamesSource = new ArrayColorNamesSource(colornames);

export const colorNamesCache = new ColorNamesCache(source);

for (const color of allPaletteColors.values()) {
    if (color.name) colorNamesCache.add(color);
}

/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { PaletteColorMap } from '@blwatkins/palette-models';

import * as colors from './colors';

/**
 * Map of blue {@link PaletteColor} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/colors/blue/index.html Brittni's TypeScript Studio - Blue Colors}
 *
 * @type {PaletteColorMap}
 */
export const bluePaletteColors: PaletteColorMap = PaletteColorMap.buildFrom(Object.values(colors));

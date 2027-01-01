/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { PaletteColorMap } from '@blwatkins/palette-models';

import * as colors from './colors';

/**
 * Map of lime {@link PaletteColor} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/colors/lime/index.html Brittni's TypeScript Studio - Lime Colors}
 *
 * @type {PaletteColorMap}
 */
export const limePaletteColors: PaletteColorMap = PaletteColorMap.buildFrom(Object.values(colors));

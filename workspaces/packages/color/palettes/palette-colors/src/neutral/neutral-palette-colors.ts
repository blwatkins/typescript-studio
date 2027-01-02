/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { PaletteColorMap } from '@blwatkins/palette-models';

import * as colors from './colors';

/**
 * Map of neutral {@link PaletteColor} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/colors/neutral/index.html Brittni's TypeScript Studio - Neutral Colors}
 *
 * @type {PaletteColorMap}
 */
export const neutralPaletteColors: PaletteColorMap = PaletteColorMap.buildFrom(Object.values(colors));

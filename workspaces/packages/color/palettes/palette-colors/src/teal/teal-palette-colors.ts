/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { PaletteColorMap } from '@blwatkins/palette-models';

import * as colors from './colors';

/**
 * Map of teal {@link PaletteColor} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/colors/teal/index.html Brittni's TypeScript Studio - Teal Colors}
 *
 * @type {PaletteColorMap}
 */
export const tealPaletteColors: PaletteColorMap = PaletteColorMap.buildFrom(Object.values(colors));

/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { PaletteColorMap } from '@blwatkins/palette-models';

import * as colors from './colors';

/**
 * Map of red {@link PaletteColor} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/colors/red/index.html Brittni's TypeScript Studio - Red Colors}
 *
 * @type {PaletteColorMap}
 */
export const redPaletteColors: PaletteColorMap = PaletteColorMap.buildFrom(Object.values(colors));

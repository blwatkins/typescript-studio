/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { PaletteColorMap } from '@blwatkins/palette-models';

import * as colors from './colors';

/**
 * Map of black {@link PaletteColor} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/colors/black/index.html Brittni's TypeScript Studio - Black Colors}
 *
 * @type {PaletteColorMap}
 */
export const blackPaletteColors: PaletteColorMap = PaletteColorMap.buildFrom(Object.values(colors));

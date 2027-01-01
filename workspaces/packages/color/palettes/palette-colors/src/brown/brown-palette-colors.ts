/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { PaletteColorMap } from '@blwatkins/palette-models';

import * as colors from './colors';

/**
 * Map of brown {@link PaletteColor} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/colors/brown/index.html Brittni's TypeScript Studio - Brown Colors}
 *
 * @type {PaletteColorMap}
 */
export const brownPaletteColors: PaletteColorMap = PaletteColorMap.buildFrom(Object.values(colors));

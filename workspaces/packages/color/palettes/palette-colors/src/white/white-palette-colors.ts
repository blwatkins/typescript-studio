/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { PaletteColorMap } from '@blwatkins/palette-models';

import * as colors from './colors';

/**
 * Map of white {@link PaletteColor} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/colors/white/index.html Brittni's TypeScript Studio - White Colors}
 *
 * @type {PaletteColorMap}
 */
export const whitePaletteColors: PaletteColorMap = PaletteColorMap.buildFrom(Object.values(colors));

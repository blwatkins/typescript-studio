/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { PaletteColorMap } from '@blwatkins/palette-models';

import * as colors from './colors';

/**
 * Map of indigo {@link PaletteColor} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/colors/indigo/index.html Brittni's TypeScript Studio - Indigo Colors}
 *
 * @type {PaletteColorMap}
 */
export const indigoPaletteColors: PaletteColorMap = PaletteColorMap.buildFrom(Object.values(colors));

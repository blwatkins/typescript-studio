/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { PaletteColorMap } from '@blwatkins/palette-models';

import * as colors from './colors';

/**
 * Map of magenta {@link PaletteColor} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/colors/magenta/index.html Brittni's TypeScript Studio - Magenta Colors}
 *
 * @type {PaletteColorMap}
 */
export const magentaPaletteColors: PaletteColorMap = PaletteColorMap.buildFrom(Object.values(colors));

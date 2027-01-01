/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { PaletteColorMap } from '@blwatkins/palette-models';

import * as colors from './colors';

/**
 * Map of cyan {@link PaletteColor} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/colors/cyan/index.html Brittni's TypeScript Studio - Cyan Colors}
 *
 * @type {PaletteColorMap}
 */
export const cyanPaletteColors: PaletteColorMap = PaletteColorMap.buildFrom(Object.values(colors));

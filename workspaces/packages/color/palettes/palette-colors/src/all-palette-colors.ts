/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColorMap } from '@blwatkins/palette-models';

import { blackPaletteColors } from './black';

/**
 * Map of all palette colors.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/colors/index.html Brittni's TypeScript Studio - Colors}
 *
 * @type {PaletteColorMap}
 */
export const allPaletteColors: PaletteColorMap = PaletteColorMap.buildFrom([
    ...blackPaletteColors.values()
]);

/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { PaletteColorMap } from '@blwatkins/palette-models';

import { blackPaletteColors } from './black';
import { bluePaletteColors } from './blue';
import { brownPaletteColors } from './brown';
import { cyanPaletteColors } from './cyan';
import { grayPaletteColors } from './gray';
import { greenPaletteColors } from './green';
import { indigoPaletteColors } from './indigo';
import { limePaletteColors } from './lime';
import { magentaPaletteColors } from './magenta';
import { neutralPaletteColors } from './neutral';
import { orangePaletteColors } from './orange';
import { pinkPaletteColors } from './pink';
import { purplePaletteColors } from './purple';
import { redPaletteColors } from './red';
import { tealPaletteColors } from './teal';
import { whitePaletteColors } from './white';
import { yellowPaletteColors } from './yellow';

/**
 * Map of all {@link PaletteColor} objects.
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/colors/index.html Brittni's TypeScript Studio - Colors}
 *
 * @type {PaletteColorMap}
 */
export const allPaletteColors: PaletteColorMap = PaletteColorMap.buildFrom([
    ...blackPaletteColors.values(),
    ...bluePaletteColors.values(),
    ...brownPaletteColors.values(),
    ...cyanPaletteColors.values(),
    ...grayPaletteColors.values(),
    ...greenPaletteColors.values(),
    ...indigoPaletteColors.values(),
    ...limePaletteColors.values(),
    ...magentaPaletteColors.values(),
    ...neutralPaletteColors.values(),
    ...orangePaletteColors.values(),
    ...pinkPaletteColors.values(),
    ...purplePaletteColors.values(),
    ...redPaletteColors.values(),
    ...tealPaletteColors.values(),
    ...whitePaletteColors.values(),
    ...yellowPaletteColors.values()
]);

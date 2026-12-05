/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColor } from '@blwatkins/palette-schemas';

import { allPaletteColors } from '../all-palette-colors';

import { blackPaletteColors } from './black-palette-colors';

/**
 * <div class="color-block" style="background: #000000;">
 *     <h2 class="color-block white-text">Black (#000000)</h2>
 * </div>
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/palette_colors/black/pc-000000.html Brittni's TypeScript Studio - Black (#000000)}
 *
 * @type {PaletteColor}
 */
export const pc_000000: PaletteColor = {
    hex: '#000000',
    name: 'Black',
    sources: [
        {
            title: 'Coolors - Black',
            url: 'https://coolors.co/000000'
        },
        {
            title: "Brittni's TypeScript Studio - Black (#000000)",
            url: 'https://blwatkins.github.io/typescript-studio/palette_colors/black/pc-000000.html'
        }
    ]
};

allPaletteColors.set(pc_000000.hex, pc_000000);
blackPaletteColors.set(pc_000000.hex, pc_000000);

// TODO - Add to color names cache

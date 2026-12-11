/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColor } from '@blwatkins/palette-schemas';

import { registerBlackPaletteColor } from './black-palette-colors';

/**
 * <div style="background: #000000; color: white; text-align: center; width: 100%; margin: 0; padding: 0.5em 0;">
 *     <h2>Black (#000000)</h2>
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

registerBlackPaletteColor(pc_000000);

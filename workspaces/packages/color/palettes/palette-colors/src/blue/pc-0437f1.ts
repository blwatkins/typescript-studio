/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColor } from '@blwatkins/palette-schemas';

import { registerBluePaletteColor } from './blue-palette-colors';

/**
 * <div style="background: #0437F1; color: white; text-align: center; width: 100%; margin: 0; padding: 0.5em 0;">
 *     <h2>Blue Bouquet (#0437F1)</h2>
 * </div>
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/palette_colors/blue/pc-0437f1.html Brittni's TypeScript Studio - Blue Bouquet (#0437F1)}
 *
 * @type {PaletteColor}
 */
export const pc_0437F1: PaletteColor = {
    hex: '#0437F1',
    name: 'Blue Bouquet',
    sources: [
        {
            title: 'Coolors - Bright Indigo',
            url: 'https://coolors.co/0437f1'
        },
        {
            title: "Brittni's TypeScript Studio - Blue Bouquet (#0437F1)",
            url: 'https://blwatkins.github.io/typescript-studio/palette_colors/blue/pc-0437f1.html'
        }
    ]
};

registerBluePaletteColor(pc_0437F1);

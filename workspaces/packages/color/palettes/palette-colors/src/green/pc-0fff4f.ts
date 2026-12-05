/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColor } from '@blwatkins/palette-schemas';

import { registerGreenPaletteColor } from './green-palette-colors';

/**
 * <div style="background: #0FFF4F; color: black; text-align: center; width: 100%; margin: 0; padding: 0.5em 0;">
 *     <h2>Cathode Green (#0FFF4F)</h2>
 * </div>
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/palette_colors/green/pc-0fff4f.html Brittni's TypeScript Studio - Cathode Green (#0FFF4F)}
 *
 * @type {PaletteColor}
 */
export const pc_0fff4f: PaletteColor = {
    hex: '#0FFF4F',
    name: 'Cathode Green',
    sources: [
        {
            title: 'Coolors - Electric Green',
            url: 'https://coolors.co/0fff4f'
        },
        {
            title: "Brittni's TypeScript Studio - Cathode Green (#0FFF4F)",
            url: 'https://blwatkins.github.io/typescript-studio/palette_colors/green/pc-0fff4f.html'
        }
    ]
};

registerGreenPaletteColor(pc_0fff4f);

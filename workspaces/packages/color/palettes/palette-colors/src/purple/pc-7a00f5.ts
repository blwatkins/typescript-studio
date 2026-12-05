/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColor } from '@blwatkins/palette-schemas';

import { registerPurplePaletteColor } from './purple-palette-colors';

/**
 * <div style="background: #7A00F5; color: white; text-align: center; width: 100%; margin: 0; padding: 0.5em 0;">
 *     <h2>Poison Purple (#7A00F5)</h2>
 * </div>
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/palette_colors/purple/pc-7a00f5.html Brittni's TypeScript Studio - Poison Purple (#7A00F5)}
 *
 * @type {PaletteColor}
 */
export const pc_7a00f5: PaletteColor = {
    hex: '#7A00F5',
    name: 'Poison Purple',
    sources: [
        {
            title: 'Coolors - Electric Indigo',
            url: 'https://coolors.co/7a00f5'
        },
        {
            title: "Brittni's TypeScript Studio - Poison Purple (#7A00F5)",
            url: 'https://blwatkins.github.io/typescript-studio/palette_colors/purple/pc-7a00f5.html'
        }
    ]
};

registerPurplePaletteColor(pc_7a00f5);

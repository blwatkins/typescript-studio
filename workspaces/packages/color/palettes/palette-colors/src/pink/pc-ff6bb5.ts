/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColor } from '@blwatkins/palette-schemas';

import { registerPinkPaletteColor } from './pink-palette-colors';

/**
 * <div style="background: #FF6BB5; color: black; text-align: center; width: 100%; margin: 0; padding: 0.5em 0;">
 *     <h2>Fěn Hóng Pink (#FF6BB5)</h2>
 * </div>
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/palette_colors/pink/pc-ff6bb5.html Brittni's TypeScript Studio - Fěn Hóng Pink (#FF6BB5)}
 *
 * @type {PaletteColor}
 */
export const pc_ff6bb5: PaletteColor = {
    hex: '#FF6BB5',
    name: 'F\u011Bn H\u00F3ng Pink',
    sources: [
        {
            title: 'Coolors - Hot Pink (Web)',
            url: 'https://coolors.co/ff6bb5'
        },
        {
            title: "Brittni's TypeScript Studio - F\u011Bn H\u00F3ng Pink (#FF6BB5)",
            url: 'https://blwatkins.github.io/typescript-studio/palette_colors/pink/pc-ff6bb5.html'
        }
    ]
};

registerPinkPaletteColor(pc_ff6bb5);

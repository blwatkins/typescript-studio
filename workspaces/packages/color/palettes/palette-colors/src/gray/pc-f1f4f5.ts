/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColor } from '@blwatkins/palette-schemas';

import { registerGrayPaletteColor } from './gray-palette-colors';


// TODO - check color
/**
 * <div style="background: #F1F4F5; color: black; text-align: center; width: 100%; margin: 0; padding: 0.5em 0;">
 *     <h2>Anti-Flash Gray (#F1F4F5)</h2>
 * </div>
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/palette_colors/gray/pc-f1f4f5.html Brittni's TypeScript Studio - Anti-Flash Gray (#F1F4F5)}
 *
 * @type {PaletteColor}
 */
export const pc_f1f4f5: PaletteColor = {
    hex: '#F1F4F5',
    name: 'Anti-Flash Gray',
    sources: [
        {
            title: 'Coolors - Platinum',
            url: 'https://coolors.co/f1f4f5'
        },
        {
            title: "Brittni's TypeScript Studio - Anti-Flash Gray (#F1F4F5)",
            url: 'https://blwatkins.github.io/typescript-studio/palette_colors/gray/pc-f1f4f5.html'
        }
    ]
};

registerGrayPaletteColor(pc_f1f4f5);

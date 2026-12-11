/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColor } from '@blwatkins/palette-schemas';

import { registerPinkPaletteColor } from './pink-palette-colors';

/**
 * <div style="background: #FC49A3; color: black; text-align: center; width: 100%; margin: 0; padding: 0.5em 0;">
 *     <h2>Barbie Pink (#FC49A3)</h2>
 * </div>
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/palette_colors/pink/pc-fc49a3.html Brittni's TypeScript Studio - Barbie Pink (#FC49A3)}
 *
 * @type {PaletteColor}
 */
export const pc_fc49a3: PaletteColor = {
    hex: '#FC49A3',
    name: 'Barbie Pink',
    sources: [
        {
            title: 'Coolors - Dragonfruit',
            url: 'https://coolors.co/fc49a3'
        },
        {
            title: "Brittni's TypeScript Studio - Barbie Pink (#FC49A3)",
            url: 'https://blwatkins.github.io/typescript-studio/palette_colors/pink/pc-fc49a3.html'
        }
    ]
};

registerPinkPaletteColor(pc_fc49a3);

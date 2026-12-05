/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColor } from '@blwatkins/palette-schemas';

import { registerBlackPaletteColor } from './black-palette-colors';

/**
 * <div style="background: #121212; color: white; text-align: center; width: 100%; margin: 0; padding: 0.5em 0;">
 *     <h2>Dark Tone Ink (#121212)</h2>
 * </div>
 *
 * @see {@link https://blwatkins.github.io/typescript-studio/palette_colors/black/pc-121212.html Brittni's TypeScript Studio - Dark Tone Ink (#121212)}
 *
 * @type {PaletteColor}
 */
export const pc_121212: PaletteColor = {
    hex: '#121212',
    name: 'Dark Tone Ink',
    sources: [
        {
            title: 'Coolors - Onyx',
            url: 'https://coolors.co/121212'
        },
        {
            title: "Brittni's TypeScript Studio - Dark Tone Ink (#121212)",
            url: 'https://blwatkins.github.io/typescript-studio/palette_colors/black/pc-121212.html'
        }
    ]
};

registerBlackPaletteColor(pc_121212);

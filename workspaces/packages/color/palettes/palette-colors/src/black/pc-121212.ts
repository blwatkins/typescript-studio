/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColor } from '@blwatkins/palette-schemas';

import { allPaletteColors } from '../all-palette-colors';

import { blackPaletteColors } from './black-palette-colors';

/**
 * <div class="color-block" style="background: #121212;">
 *     <h2 class="color-block white-text">Dark Tone Ink (#121212)</h2>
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

allPaletteColors.set(pc_121212.hex, pc_121212);
blackPaletteColors.set(pc_121212.hex, pc_121212);

// TODO - Add to color names cache

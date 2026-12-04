/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import chroma from 'chroma-js';

import { PaletteColor, PaletteColorUtility } from '@blwatkins/color-palette-schemas';
import { HexColorUtility, StaticInstanceError, throwError } from '@blwatkins/utils';

export type ChromaCompatible = string | PaletteColor;

/**
 * Static properties and methods for using `chroma-js`.
 *
 * This class is static and cannot be instantiated.
 *
 * @see {@link https://gka.github.io/chroma.js/ chroma.js}
 */
export class ChromaAdapter {
    /**
     * Private constructor.
     *
     * @throws {StaticInstanceError} When the class is instantiated.
     * {@link ChromaAdapter} is a static class and cannot be instantiated.
     *
     * @private
     */
    private constructor() {
        throw new StaticInstanceError('ChromaAdapter is a static class and cannot be instantiated.');
    }

    /**
     * @param {ChromaCompatible} color
     */
    public static luminance(color: ChromaCompatible): number {
        const chromaColor: chroma.Color = ChromaAdapter.#buildChroma(color);
        return chromaColor.luminance();
    }

    /**
     * @param {ChromaCompatible} color
     *
     * @private
     */
    static #buildChroma(color: ChromaCompatible): chroma.Color {
        if (HexColorUtility.isHexColorRGB(color)) {
            return chroma(color);
        } else if (PaletteColorUtility.isPaletteColor(color)) {
            return chroma(color.hex);
        }

        // TODO - New error type: UnsupportedTypeError
        throwError(TypeError, 'color type is not supported by this adapter.');
    }
}

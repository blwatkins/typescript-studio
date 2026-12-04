/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import chroma from 'chroma-js';

import { HexColorRGB } from '@blwatkins/base-schemas';
import { PaletteColor, PaletteColorUtility } from '@blwatkins/color-palette-schemas';
import { HexColorUtility, StaticInstanceError, UnsupportedTypeError, throwError } from '@blwatkins/utils';

export type ChromaCompatible = HexColorRGB | PaletteColor;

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
     * Gets the WCAG contrast ratio between two colors.
     *
     * @see {@link https://gka.github.io/chroma.js/#chroma-contrast chroma.js - chroma.contrast}
     *
     * @param {ChromaCompatible} colorA
     * @param {ChromaCompatible} colorB
     *
     * @returns {number}
     *
     * @throws {UnsupportedTypeError} When the type of `colorA` is not supported by {@link ChromaAdapter}.
     * @throws {UnsupportedTypeError} When the type of `colorB` is not supported by {@link ChromaAdapter}.
     *
     * @public
     */
    public static contrastRatio(colorA: ChromaCompatible, colorB: ChromaCompatible): number {
        return chroma.contrast(ChromaAdapter.#buildChromaInput(colorA), ChromaAdapter.#buildChromaInput(colorB));
    }

    /**
     * Gets the WCAG luminance of a color.
     *
     * @see {@link https://gka.github.io/chroma.js/#color-luminance chroma.js - color.luminance}
     *
     * @param {ChromaCompatible} color
     *
     * @returns {number} A luminance value between 0 and 1.
     *
     * @throws {UnsupportedTypeError} When the type of `color` is not supported by {@link ChromaAdapter}.
     *
     * @public
     */
    public static luminance(color: ChromaCompatible): number {
        const chromaColor: chroma.Color = ChromaAdapter.#buildChroma(color);
        return chromaColor.luminance();
    }

    /**
     * Builds a chroma.js color from `color`.
     *
     * @see {@link https://gka.github.io/chroma.js/#chroma chroma.js - chroma}
     *
     * @param {ChromaCompatible} color
     *
     * @returns {chroma.Color}
     *
     * @throws {UnsupportedTypeError} When the type of `color` is not supported by {@link ChromaAdapter}.
     *
     * @private
     */
    static #buildChroma(color: ChromaCompatible): chroma.Color {
        return chroma(ChromaAdapter.#buildChromaInput(color));
    }

    /**
     * Builds a well-formed input for chroma.js from `color`.
     *
     * @param {ChromaCompatible} color
     *
     * @returns {string}
     *
     * @throws {UnsupportedTypeError} When the type of `color` is not supported by {@link ChromaAdapter}.
     *
     * @private
     */
    static #buildChromaInput(color: ChromaCompatible): string {
        if (HexColorUtility.isHexColorRGB(color)) {
            return color;
        } else if (PaletteColorUtility.isPaletteColor(color)) {
            return color.hex;
        }

        return throwError(UnsupportedTypeError, 'color type is not supported by this adapter.');
    }
}

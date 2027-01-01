/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { URLSource, URLSourceUtility } from '@blwatkins/base-schemas';
import { ArrayUtility, BooleanUtility, NameUtility } from '@blwatkins/utils';

import { PaletteColor, PaletteColorUtility } from '../palette-color';

import { Palette } from './palette';
import { PaletteUtility } from './palette-utility';

/**
 * Builder for {@link Palette} objects.
 */
export class PaletteBuilder {
    /**
     * The name of the {@link Palette}.
     *
     * @type {string}
     * @private
     */
    #name: string = '';

    /**
     * The colors of the {@link Palette}.
     *
     * @type {PaletteColor[]}
     * @private
     */
    #colors: PaletteColor[] = [];

    /**
     * Is the {@link Palette} a gradient?
     *
     * @type {boolean}
     * @private
     */
    #isGradient: boolean = false;

    /**
     * The sources of the {@link Palette}.
     *
     * @type {URLSource[] | undefined}
     * @private
     */
    #sources: URLSource[] | undefined = undefined;

    /**
     * Builds a {@link Palette}.
     *
     * @see {@link PaletteBuilder.setName}
     * @see {@link PaletteBuilder.setColors}
     * @see {@link PaletteBuilder.setIsGradient}
     * @see {@link PaletteBuilder.setSources}
     * @see {@link PaletteBuilder.build}
     *
     * @param {string} name
     * @param {PaletteColor[]} colors
     * @param {boolean} isGradient
     * @param {URLSource[]} [sources]
     *
     * @returns {Palette}
     *
     * @throws {PrimitiveTypeError} When `name` is not a string.
     * @throws {StringFormatError} When `name` is not a well-formed name.
     * @throws {PrimitiveTypeError} When `colors` is not an array.
     * @throws {LengthRangeError} When `colors` does not contain at least two elements.
     * @throws {PrimitiveTypeError} When `colors` is not an array.
     * @throws {ArrayFormatError} When `colors` is not a dense array.
     * @throws {SchemaTypeError} When any element of `colors` is not a well-formed {@link PaletteColor}.
     * @throws {PrimitiveTypeError} When `isGradient` is not a boolean.
     * @throws {PrimitiveTypeError} When `sources` is not an array.
     * @throws {ArrayFormatError} When `sources` is not a dense array.
     * @throws {LengthRangeError} When `sources` is an empty array.
     * @throws {SchemaTypeError} When any element of `sources` is not a well-formed {@link URLSource}.
     * @throws {SchemaTypeError} When the built object is not a well-formed {@link Palette}.
     *
     * @public
     */
    public static buildFrom(name: string, colors: PaletteColor[], isGradient: boolean, sources?: URLSource[]): Palette {
        return new PaletteBuilder()
            .setName(name)
            .setColors(colors)
            .setIsGradient(isGradient)
            .setSources(sources)
            .build();
    }

    /**
     * Sets the colors of the {@link Palette}.
     *
     * @see {@link ArrayUtility.assertMinLength}
     * @see {@link PaletteColorUtility.copyPaletteColors}
     *
     * @param {PaletteColor[]} colors
     *
     * @returns {this}
     *
     * @throws {PrimitiveTypeError} When `colors` is not an array.
     * @throws {LengthRangeError} When `colors` does not contain at least two elements.
     * @throws {PrimitiveTypeError} When `colors` is not an array.
     * @throws {ArrayFormatError} When `colors` is not a dense array.
     * @throws {SchemaTypeError} When any element of `colors` is not a well-formed {@link PaletteColor}.
     *
     * @public
     */
    public setColors(colors: PaletteColor[]): this {
        ArrayUtility.assertMinLength(colors, 2);
        this.#colors = PaletteColorUtility.copyPaletteColors(colors);
        return this;
    }

    /**
     * Sets whether the {@link Palette} is a gradient.
     *
     * @see {@link BooleanUtility.assertBoolean}
     *
     * @param {boolean} isGradient
     *
     * @returns {this}
     *
     * @throws {PrimitiveTypeError} When `isGradient` is not a boolean.
     *
     * @public
     */
    public setIsGradient(isGradient: boolean): this {
        BooleanUtility.assertBoolean(isGradient);
        this.#isGradient = isGradient;
        return this;
    }

    /**
     * Sets the name of the {@link Palette}.
     *
     * @see {@link NameUtility.assertName}
     *
     * @param {string} name
     *
     * @returns {this}
     *
     * @throws {PrimitiveTypeError} When `name` is not a string.
     * @throws {StringFormatError} When `name` is not a well-formed name.
     *
     * @public
     */
    public setName(name: string): this {
        NameUtility.assertName(name);
        this.#name = name;
        return this;
    }

    /**
     * Sets the sources of the {@link Palette}.
     *
     * @see {@link URLSourceUtility.copyURLSources}
     *
     * @param {URLSource[] | undefined} sources
     *
     * @returns {this}
     *
     * @throws {PrimitiveTypeError} When `sources` is not an array.
     * @throws {ArrayFormatError} When `sources` is not a dense array.
     * @throws {LengthRangeError} When `sources` is an empty array.
     * @throws {SchemaTypeError} When any element of `sources` is not a well-formed {@link URLSource}.
     *
     * @public
     */
    public setSources(sources: URLSource[] | undefined): this {
        this.#sources = URLSourceUtility.copyURLSources(sources, true);
        return this;
    }

    /**
     * Builds the {@link Palette}.
     *
     * @see {@link PaletteColorUtility.copyPaletteColors}
     * @see {@link PaletteUtility.assertPalette}
     *
     * @returns {Palette}
     *
     * @throws {LengthRangeError} When the palette colors have not been set. See {@link PaletteBuilder.setColors}.
     * @throws {SchemaTypeError} When the built object is not a well-formed {@link Palette}.
     *
     * @public
     */
    public build(): Palette {
        const palette: Palette = {
            name: this.#name,
            colors: PaletteColorUtility.copyPaletteColors(this.#colors),
            isGradient: this.#isGradient,
            sources: URLSourceUtility.copyURLSources(this.#sources, true)
        };

        PaletteUtility.assertPalette(palette);
        return palette;
    }
}

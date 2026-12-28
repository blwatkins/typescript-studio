/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { URLSourceUtility, URLSource } from '@blwatkins/base-schemas';
import { HexColorUtility, NameUtility, StringUtility } from '@blwatkins/utils';

import { PaletteColor } from './palette-color';
import { PaletteColorUtility } from './palette-color-utility';

/**
 * Builder for {@link PaletteColor} objects.
 */
export class PaletteColorBuilder {
    /**
     * The hex color value of the {@link PaletteColor}.
     *
     * @type {string}
     * @private
     */
    #hex: string = '#000000';

    /**
     * The name of the {@link PaletteColor}.
     *
     * @type {string | undefined}
     * @private
     */
    #name: string | undefined = undefined;

    /**
     * The sources of the {@link PaletteColor}.
     *
     * @type {URLSource[] | undefined}
     * @private
     */
    #sources: URLSource[] | undefined = undefined;

    /**
     * Builds a {@link PaletteColor}.
     *
     * @see {@link PaletteColorBuilder.setHex}
     * @see {@link PaletteColorBuilder.setName}
     * @see {@link PaletteColorBuilder.setSources}
     *
     * @param {string} hex
     * @param {string} [name]
     * @param {URLSource[]} [sources]
     *
     * @returns {PaletteColor}
     *
     * @throws {PrimitiveTypeError} When `hex` is not a string.
     * @throws {StringFormatError} When `hex` is not a well-formed RGB hex color.
     * @throws {PrimitiveTypeError} When `name` is not a string or undefined.
     * @throws {StringFormatError} When `name` is not a well-formed name.
     * @throws {PrimitiveTypeError} When `sources` is not a dense array.
     * @throws {LengthRangeError} When `sources` is an empty array.
     * @throws {SchemaTypeError} When any element of `sources` is not a well-formed {@link URLSource}.
     *
     * @public
     */
    public static buildFrom(hex: string, name?: string, sources?: URLSource[]): PaletteColor {
        return new PaletteColorBuilder()
            .setHex(hex)
            .setName(name)
            .setSources(sources)
            .build();
    }

    /**
     * Sets the hex color value of the {@link PaletteColor}.
     *
     * @see {@link HexColorUtility.assertHexColorRGB}
     *
     * @param {string} hex
     *
     * @returns {this}
     *
     * @throws {PrimitiveTypeError} When `hex` is not a string.
     * @throws {StringFormatError} When `hex` is not a well-formed RGB hex color.
     *
     * @public
     */
    public setHex(hex: string): this {
        StringUtility.assertString(hex, 'hex must be a string.');
        HexColorUtility.assertHexColorRGB(hex, 'hex must be a well-formed RGB hex color.');
        this.#hex = hex;
        return this;
    }

    /**
     * Sets the name of the {@link PaletteColor}.
     *
     * @see {@link StringUtility.assertString}
     * @see {@link NameUtility.assertName}
     *
     * @param {string | undefined} name
     *
     * @returns {this}
     *
     * @throws {PrimitiveTypeError} When `name` is not a string or undefined.
     * @throws {StringFormatError} When `name` is not a well-formed name.
     *
     * @public
     */
    public setName(name: string | undefined): this {
        if (name !== undefined) {
            StringUtility.assertString(name, 'name must be a string.');
            NameUtility.assertName(name, 'name must be a well-formed name.');
        }

        this.#name = name;
        return this;
    }

    /**
     * Sets the sources of the {@link PaletteColor}.
     *
     * @see {@link URLSourceUtility.copyURLSources}
     *
     * @param {URLSource[] | undefined} sources
     *
     * @returns {this}
     *
     * @throws {PrimitiveTypeError} When `sources` is not a dense array.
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
     * Builds the {@link PaletteColor}.
     *
     * @returns {PaletteColor}
     *
     * @public
     */
    public build(): PaletteColor {
        const paletteColor: PaletteColor = {
            hex: this.#hex,
            name: this.#name,
            sources: URLSourceUtility.copyURLSources(this.#sources, true)
        };

        PaletteColorUtility.assertPaletteColor(paletteColor);
        return paletteColor;
    }
}

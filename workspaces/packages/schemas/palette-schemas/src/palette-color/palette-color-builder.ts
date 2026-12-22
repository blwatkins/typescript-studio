/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import {
    URLSourceUtility,
    HexColorRGB,
    Sluggable,
    URLSource
} from '@blwatkins/base-schemas';

import { HexColorUtility, SluggableUtility, StringUtility } from '@blwatkins/utils';

import { PaletteColor } from './palette-color';
import { PaletteColorUtility } from './palette-color-utility';

/**
 * Builder for {@link PaletteColor} objects.
 */
export class PaletteColorBuilder {
    /**
     * The hex color value of the {@link PaletteColor}.
     *
     * @type {HexColorRGB}
     * @private
     */
    #hex: HexColorRGB = '#000000';

    // TODO - change to Name
    /**
     * The name of the {@link PaletteColor}.
     *
     * @type {Sluggable | undefined}
     * @private
     */
    #name: Sluggable | undefined = undefined;

    /**
     * The sources of the {@link PaletteColor}.
     *
     * @type {URLSource[] | undefined}
     * @private
     */
    #sources: URLSource[] | undefined = undefined;

    // TODO - change to Name
    /**
     * Builds a {@link PaletteColor}.
     *
     * @see {@link PaletteColorBuilder.setHex}
     * @see {@link PaletteColorBuilder.setName}
     * @see {@link PaletteColorBuilder.setSources}
     *
     * @param {HexColorRGB} hex
     * @param {Sluggable} [name]
     * @param {URLSource[]} [sources]
     *
     * @returns {PaletteColor}
     *
     * @throws {StringFormatError} When `hex` is not a well-formed {@link HexColorRGB}.
     * @throws {PrimitiveTypeError} When `name` is not a string.
     * @throws {StringFormatError} When `name` is not sluggable.
     * @throws {PrimitiveTypeError} When `sources` is not a dense array.
     * @throws {LengthRangeError} When `sources` is an empty array.
     * @throws {SchemaTypeError} When any element of `sources` is not a well-formed {@link URLSource}.
     *
     * @public
     */
    public static buildFrom(hex: HexColorRGB, name?: Sluggable, sources?: URLSource[]): PaletteColor {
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
     * @param {HexColorRGB} hex
     *
     * @returns {this}
     *
     * @throws {StringFormatError} When `hex` is not a well-formed {@link HexColorRGB}.
     *
     * @public
     */
    public setHex(hex: HexColorRGB): this {
        HexColorUtility.assertHexColorRGB(hex, 'hex must be a well-formed HexColorRGB.');
        this.#hex = hex;
        return this;
    }

    // TODO - change to Name
    /**
     * Sets the name of the {@link PaletteColor}.
     *
     * @see {@link StringUtility.assertString}
     * @see {@link SluggableUtility.assertSluggable}
     *
     * @param {Sluggable | undefined} name
     *
     * @returns {this}
     *
     * @throws {PrimitiveTypeError} When `name` is not a string.
     * @throws {StringFormatError} When `name` is not sluggable.
     *
     * @public
     */
    public setName(name: Sluggable | undefined): this {
        if (name !== undefined) {
            StringUtility.assertString(name, 'name must be a string.');
            SluggableUtility.assertSluggable(name, 'name must be sluggable.');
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

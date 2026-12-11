/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import {
    SluggableUtility,
    URLSourceUtility,
    HexColorRGB,
    Sluggable,
    URLSource
} from '@blwatkins/base-schemas';

import { HexColorUtility } from '@blwatkins/utils';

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

    /**
     * Builds a {@link PaletteColor}.
     *
     * @see {@link PaletteColorBuilder.setHex}
     * @see {@link PaletteColorBuilder.setName}
     * @see {@link PaletteColorBuilder.setSources}
     * @see {@link PaletteColorBuilder.build}
     *
     * @param {HexColorRGB} hex
     * @param {Sluggable} [name]
     * @param {URLSource[]} [sources]
     *
     * @returns {PaletteColor}
     *
     * @throws {PrimitiveTypeError} When `hex` is not a well-formed {@link HexColorRGB}.
     * @throws {SchemaTypeError} When `name` is not a well-formed {@link Sluggable}.
     * @throws {PrimitiveTypeError} When `sources` is not a dense array.
     * @throws {LengthRangeError} When `sources` is an empty array.
     * @throws {SchemaTypeError} When any element of `sources` is not a well-formed {@link URLSource}.
     * @throws {SchemaTypeError} When the built object is not a well-formed {@link PaletteColor}.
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
     * @throws {PrimitiveTypeError} When `hex` is not a well-formed {@link HexColorRGB}.
     *
     * @public
     */
    public setHex(hex: HexColorRGB): this {
        HexColorUtility.assertHexColorRGB(hex, 'hex must be a well-formed HexColorRGB.');
        this.#hex = hex;
        return this;
    }

    /**
     * Sets the name of the {@link PaletteColor}.
     *
     * @see {@link SluggableUtility.assertSluggable}
     *
     * @param {Sluggable | undefined} name
     *
     * @returns {this}
     *
     * @throws {SchemaTypeError} When `name` is not a well-formed {@link Sluggable}.
     *
     * @public
     */
    public setName(name: Sluggable | undefined): this {
        if (name !== undefined) {
            SluggableUtility.assertSluggable(name, 'name must be a well-formed Sluggable.');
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
     * @see {@link PaletteColorUtility.assertPaletteColor}
     *
     * @returns {PaletteColor}
     *
     * @throws {SchemaTypeError} When the built object is not a well-formed {@link PaletteColor}.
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

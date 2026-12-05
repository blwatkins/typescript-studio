/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import {
    NameUtility,
    URLSourceUtility,
    HexColorRGB,
    Name,
    URLSource
} from '@blwatkins/base-schemas';

import { ArrayUtility, HexColorUtility } from '@blwatkins/utils';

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
     * @type {Name | undefined}
     * @private
     */
    #name: Name | undefined = undefined;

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
     * @param {Name} [name]
     * @param {URLSource[]} [sources]
     *
     * @returns {PaletteColor}
     *
     * @throws {PrimitiveTypeError} When `hex` is not a well-formed {@link HexColorRGB}.
     * @throws {SchemaTypeError} When `name` is not a well-formed {@link Name}.
     * @throws {PrimitiveTypeError} When `sources` is not a dense array.
     * @throws {LengthRangeError} When `sources` does not contain at least one element.
     * @throws {SchemaTypeError} When `sources` is not an array of well-formed {@link URLSource} objects.
     * @throws {SchemaTypeError} When the built object is not a well-formed {@link PaletteColor}.
     *
     * @public
     */
    public static buildFrom(hex: HexColorRGB, name?: Name, sources?: URLSource[]): PaletteColor {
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
     * @see {@link NameUtility.assertName}
     *
     * @param {Name | undefined} name
     *
     * @returns {this}
     *
     * @throws {SchemaTypeError} When `name` is not a well-formed {@link Name}.
     *
     * @public
     */
    public setName(name: Name | undefined): this {
        if (name !== undefined) {
            NameUtility.assertName(name, 'name must be a well-formed Name.');
        }

        this.#name = name;
        return this;
    }

    /**
     * Sets the sources of the {@link PaletteColor}.
     *
     * @see {@link ArrayUtility.assertDenseArray}
     * @see {@link ArrayUtility.assertMinLength}
     * @see {@link URLSourceUtility.assertURLSource}
     *
     * @param {URLSource[] | undefined} sources
     *
     * @returns {this}
     *
     * @throws {PrimitiveTypeError} When `sources` is not a dense array.
     * @throws {LengthRangeError} When `sources` does not contain at least one element.
     * @throws {SchemaTypeError} When `sources` is not an array of well-formed {@link URLSource} objects.
     *
     * @public
     */
    public setSources(sources: URLSource[] | undefined): this {
        if (sources !== undefined) {
            PaletteColorBuilder.#assertSources(sources);
        }

        this.#sources = PaletteColorBuilder.#copySources(sources);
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
            sources: PaletteColorBuilder.#copySources(this.#sources)
        };

        PaletteColorUtility.assertPaletteColor(paletteColor);
        return paletteColor;
    }

    /**
     * Asserts that `sources` is a dense, non-empty array of well-formed {@link URLSource} objects.
     *
     * @see {@link ArrayUtility.assertDenseArray}
     * @see {@link ArrayUtility.assertMinLength}
     * @see {@link URLSourceUtility.assertURLSource}
     *
     * @param {URLSource[]} sources
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `sources` is not a dense array.
     * @throws {LengthRangeError} When `sources` does not contain at least one element.
     * @throws {SchemaTypeError} When `sources` is not an array of well-formed {@link URLSource} objects.
     *
     * @private
     */
    static #assertSources(sources: URLSource[]): void {
        ArrayUtility.assertDenseArray(sources, 'sources must be a dense array.');
        ArrayUtility.assertMinLength(sources, 1, 'sources must have at least one element.');
        sources.forEach((source: URLSource) => {
            URLSourceUtility.assertURLSource(source, 'Every element of sources must be a well-formed URLSource.');
        });
    }

    /**
     * Copies `sources`.
     *
     * @param {URLSource[] | undefined} sources
     *
     * @returns {URLSource[] | undefined} If `sources` is defined, returns a shallow copy of `sources`.
     * Otherwise, returns `undefined`.
     *
     * @private
     */
    static #copySources(sources: URLSource[] | undefined): URLSource[] | undefined {
        if (sources) {
            return [...sources];
        }

        return undefined;
    }
}

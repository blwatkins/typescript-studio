/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { ArrayUtility, HexColorUtility } from '@blwatkins/utils';
import { NameUtility, URLSourceUtility, Name, URLSource } from '@blwatkins/base-schemas';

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
     * @see {@link PaletteColorBuilder.build}
     *
     * @param {string} hex
     * @param {Name} [name]
     * @param {URLSource[]} [sources]
     *
     * @returns {PaletteColor}
     *
     * @throws {PrimitiveTypeError} When `hex` is not a well-formed hex color (#RRGGBB).
     * @throws {SchemaTypeError} When `name` is not a well-formed {@link Name}.
     * @throws {PrimitiveTypeError} When `sources` is not a dense array.
     * @throws {SchemaTypeError} When `sources` is not an array of well-formed {@link URLSource} objects.
     *
     * @public
     */
    public static buildFrom(hex: string, name?: Name, sources?: URLSource[]): PaletteColor {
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
     * @throws {PrimitiveTypeError} When `hex` is not a well-formed hex color (#RRGGBB).
     *
     * @public
     */
    public setHex(hex: string): this {
        HexColorUtility.assertHexColorRGB(hex);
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
            NameUtility.assertName(name, 'Name must be a well-formed Name.');
        }

        this.#name = name;
        return this;
    }

    /**
     * Sets the sources of the {@link PaletteColor}.
     *
     * @see {@link ArrayUtility.assertDenseArray}
     * @see {@link URLSourceUtility.assertURLSource}
     *
     * @param {URLSource[] | undefined} sources
     *
     * @returns {this}
     *
     * @throws {PrimitiveTypeError} When `sources` is not a dense array.
     * @throws {SchemaTypeError} When `sources` is not an array of well-formed {@link URLSource} objects.
     *
     * @public
     */
    public setSources(sources: URLSource[] | undefined): this {
        if (sources !== undefined) {
            PaletteColorBuilder.#assertSources(sources);
        }

        this.#sources = sources;
        return this;
    }

    /**
     * Adds `sources` to the {@link PaletteColor}.
     *
     * @see {@link ArrayUtility.assertDenseArray}
     * @see {@link URLSourceUtility.assertURLSource}
     *
     * @param {URLSource[]} sources
     *
     * @returns {this}
     *
     * @throws {PrimitiveTypeError} When `sources` is not a dense array.
     * @throws {SchemaTypeError} When `sources` is not an array of well-formed {@link URLSource} objects.
     *
     * @public
     */
    public addSources(sources: URLSource[]): this {
        PaletteColorBuilder.#assertSources(sources);

        if (!this.#sources) {
            this.#sources = [];
        }

        this.#sources.push(...sources);
        return this;
    }

    /**
     * Adds `source` to the {@link PaletteColor}.
     *
     * @see {URLSourceUtility.assertURLSource}
     *
     * @param {URLSource} source
     *
     * @returns {this}
     *
     * @throws {SchemaTypeError} When `source` is not a well-formed {@link URLSource}.
     *
     * @public
     */
    public addSource(source: URLSource): this {
        URLSourceUtility.assertURLSource(source, 'source must be a well-formed URLSource.');

        if (!this.#sources) {
            this.#sources = [];
        }

        this.#sources.push(source);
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
            sources: this.#sources
        };

        PaletteColorUtility.assertPaletteColor(paletteColor);
        return paletteColor;
    }

    /**
     * Asserts that `sources` is a dense array of well-formed {@link URLSource} objects.
     *
     * @see {@link ArrayUtility.assertDenseArray}
     * @see {@link URLSourceUtility.assertURLSource}
     *
     * @param {URLSource[]} sources
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `sources` is not a dense array.
     * @throws {SchemaTypeError} When `sources` is not an array of well-formed {@link URLSource} objects.
     *
     * @private
     */
    static #assertSources(sources: URLSource[]): void {
        ArrayUtility.assertDenseArray(sources);
        sources.forEach((source: URLSource) => {
            URLSourceUtility.assertURLSource(source, 'Every element of sources must be a well-formed URLSource.');
        });
    }
}

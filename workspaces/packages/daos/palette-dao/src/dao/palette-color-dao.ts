/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { PaletteColor } from '@blwatkins/palette-schemas';

/**
 * A data access object for {@link PaletteColor} objects.
 *
 * @abstract
 */
export abstract class PaletteColorDAO {
    /**
     * Creates a new {@link PaletteColor} in the database.
     *
     * @param {PaletteColor} paletteColor
     *
     * @returns {Promise<string>} The slug of the newly created {@link PaletteColor}.
     *
     * @throws {SchemaTypeError} When `paletteColor` is not a well-formed {@link PaletteColor}.
     * @throws {DuplicateEntryError} When a {@link PaletteColor} with the same slug or name already exists.
     * @throws {DataAccessError} When an error occurs while saving `paletteColor`.
     *
     * @public
     * @abstract
     */
    public abstract create(paletteColor: PaletteColor): Promise<string>;

    /**
     * Gets a {@link PaletteColor} by its slug.
     *
     * @param {string} slug
     *
     * @returns {Promise<PaletteColor | undefined>}
     *
     * @throws {PrimitiveTypeError} When `slug` is not a string.
     * @throws {StringFormatError} When `slug` is not a well-formed RGB hex color slug.
     * @throws {DataAccessError} When an error occurs while getting the {@link PaletteColor}.
     *
     * @public
     * @abstract
     */
    public abstract getBySlug(slug: string): Promise<PaletteColor | undefined>;

    /**
     * Gets a {@link PaletteColor} by its hex color.
     *
     * @param {string} hex
     *
     * @returns {Promise<PaletteColor | undefined>}
     *
     * @throws {PrimitiveTypeError} When `hex` is not a string.
     * @throws {StringFormatError} When `hex` is not a well-formed RGB hex color string.
     * @throws {DataAccessError} When an error occurs while getting the {@link PaletteColor}.
     *
     * @public
     * @abstract
     */
    public abstract getByHex(hex: string): Promise<PaletteColor | undefined>;

    /**
     * Gets a {@link PaletteColor} by its name.
     *
     * @param {string} name
     *
     * @returns {Promise<PaletteColor | undefined>}
     *
     * @throws {PrimitiveTypeError} When `name` is not a string.
     * @throws {StringFormatError} When `name` is not a well-formed name.
     * @throws {DataAccessError} When an error occurs while getting the {@link PaletteColor}.
     *
     * @public
     * @abstract
     */
    public abstract getByName(name: string): Promise<PaletteColor | undefined>;

    /**
     * Updates a {@link PaletteColor} object.
     *
     * @param {string} slug
     * @param {PaletteColor} paletteColor
     *
     * @returns {Promise<boolean>}
     *
     * @throws {PrimitiveTypeError} When `slug` is not a string.
     * @throws {StringFormatError} When `slug` is not a well-formed RGB hex color slug.
     * @throws {SchemaTypeError} When `paletteColor` is not a well-formed {@link PaletteColor}.
     *
     * @public
     * @abstract
     */
    public abstract update(slug: string, paletteColor: PaletteColor): Promise<boolean>;

    /**
     * Deletes a {@link PaletteColor} object by its slug.
     *
     * @param {string} slug
     *
     * @returns {Promise<boolean>}
     *
     * @throws {PrimitiveTypeError} When `slug` is not a string.
     * @throws {StringFormatError} When `slug` is not a well-formed RGB hex color slug.
     *
     * @public
     * @abstract
     */
    public abstract deleteBySlug(slug: string): Promise<boolean>;

    /**
     * Deletes a {@link PaletteColor} object by its hex color.
     *
     * @param {string} hex
     *
     * @returns {Promise<boolean>}
     *
     * @throws {PrimitiveTypeError} When `hex` is not a string.
     * @throws {StringFormatError} When `hex` is not a well-formed RGB hex color string.
     *
     * @public
     * @abstract
     */
    public abstract deleteByHex(hex: string): Promise<boolean>;

    /**
     * Deletes a {@link PaletteColor} object by its name.
     *
     * @param {string} name
     *
     * @returns {Promise<boolean>}
     *
     * @throws {PrimitiveTypeError} When `name` is not a string.
     * @throws {StringFormatError} When `name` is not a well-formed name.
     *
     * @public
     * @abstract
     */
    public abstract deleteByName(name: string): Promise<boolean>;
}

/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { URLSource } from '@blwatkins/base-schemas';

/**
 * A data access object for {@link URLSource} objects.
 *
 * @abstract
 */
export abstract class URLSourceDAO {
    /**
     * Creates a new {@link URLSource} in the database.
     *
     * @param {URLSource} urlSource
     *
     * @returns {Promise<number>} The ID of the newly created {@link URLSource}.
     *
     * @throws {SchemaTypeError} When `urlSource` is not a well-formed {@link URLSource}.
     * @throws {DuplicateEntryError} When a {@link URLSource} with the same URL already exists.
     * @throws {EntryValidationError} When `urlSource` fails the database validation.
     * @throws {DataAccessError} When an error occurs while saving `urlSource`.
     *
     * @public
     * @abstract
     */
    public abstract create(urlSource: URLSource): Promise<number>;

    /**
     * Gets a {@link URLSource} by its ID.
     *
     * @param {number} id
     *
     * @returns {Promise<URLSource | undefined>}
     *
     * @throws {PrimitiveTypeError} When `id` is not a number.
     * @throws {ValueRangeError} When `id` is not in the range of valid IDs.
     * @throws {DataAccessError} When an error occurs while getting the {@link URLSource}.
     *
     * @public
     * @abstract
     */
    public abstract getByID(id: number): Promise<URLSource | undefined>;

    /**
     * Gets a {@link URLSource} by its URL.
     *
     * @param {string} url
     *
     * @returns {Promise<URLSource | undefined>}
     *
     * @throws {PrimitiveTypeError} When `url` is not a string.
     * @throws {StringFormatError} When `url` is not a well-formed URL.
     * @throws {DataAccessError} When an error occurs while getting the {@link URLSource}.
     *
     * @public
     * @abstract
     */
    public abstract getByURL(url: string): Promise<URLSource | undefined>;

    /**
     * Gets {@link URLSource} objects by their title.
     *
     * @param {string} title
     * @param {number} [limit]
     *
     * @returns {Promise<URLSource[]>}
     *
     * @throws {PrimitiveTypeError} When `title` is not a string.
     * @throws {StringFormatError} When `title` is not a well-formed title.
     * @throws {PrimitiveTypeError} When `limit` is not a number.
     * @throws {ValueRangeError} When `limit` is not a positive integer.
     *
     * @public
     * @abstract
     */
    public abstract getByTitle(title: string, limit?: number): Promise<URLSource[]>;

    /**
     * Updates a {@link URLSource} object.
     *
     * @param {number} id
     * @param {URLSource} urlSource
     *
     * @returns {Promise<boolean>}
     *
     * @throws {PrimitiveTypeError} When `id` is not a number.
     * @throws {ValueRangeError} When `id` is not in the range of valid IDs.
     * @throws {SchemaTypeError} When `urlSource` is not a well-formed {@link URLSource}.
     *
     * @public
     * @abstract
     */
    public abstract update(id: number, urlSource: URLSource): Promise<boolean>;

    /**
     * Deletes a {@link URLSource} object by its ID.
     *
     * @param {number} id
     *
     * @returns {Promise<boolean>}
     *
     * @throws {PrimitiveTypeError} When `id` is not a number.
     * @throws {ValueRangeError} When `id` is not in the range of valid IDs.
     *
     * @public
     * @abstract
     */
    public abstract deleteByID(id: number): Promise<boolean>;

    /**
     * Deletes a {@link URLSource} object by its URL.
     *
     * @param {string} url
     *
     * @returns {Promise<boolean>}
     *
     * @throws {PrimitiveTypeError} When `url` is not a string.
     * @throws {StringFormatError} When `url` is not a well-formed URL.
     *
     * @public
     * @abstract
     */
    public abstract deleteByURL(url: string): Promise<boolean>;
}

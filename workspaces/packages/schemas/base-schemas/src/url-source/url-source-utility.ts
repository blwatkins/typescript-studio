/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import {
    ArrayUtility,
    BooleanUtility,
    SchemaTypeError,
    StaticInstanceError,
    throwError
} from '@blwatkins/utils';

import { URLSource, urlSourceValidator } from './url-source';

// TODO - public isURLSources(input: unknown): input is URLSource[];
// TODO - public assertURLSources(input: unknown): asserts input is URLSource[];

/**
 * Static properties and methods for validating {@link URLSource} objects.
 *
 * This class is static and cannot be instantiated.
 */
export class URLSourceUtility {
    /**
     * Private constructor.
     *
     * @throws {StaticInstanceError} When the class is instantiated.
     * {@link URLSourceUtility} is a static class and cannot be instantiated.
     *
     * @private
     */
    private constructor() {
        throw new StaticInstanceError('URLSourceUtility is a static class and cannot be instantiated.');
    }

    /**
     * Is `input` a well-formed {@link URLSource}?
     *
     * @see {@link urlSourceValidator}
     *
     * @param {unknown} input
     *
     * @returns {input is URLSource}
     *
     * @public
     */
    public static isURLSource(input: unknown): input is URLSource {
        return urlSourceValidator.Check(input);
    }

    /**
     * Asserts that `input` is a well-formed {@link URLSource}.
     *
     * @see {@link URLSourceUtility.isURLSource}
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is URLSource}
     *
     * @throws {SchemaTypeError} When `input` is not a well-formed {@link URLSource}.
     *
     * @public
     */
    public static assertURLSource(input: unknown, message?: string): asserts input is URLSource {
        if (!URLSourceUtility.isURLSource(input)) {
            throwError(SchemaTypeError, 'Expected input to be a well-formed URLSource.', message);
        }
    }

    /**
     * Copies `sources`.
     *
     * @see {@link ArrayUtility.assertDenseArray}
     * @see {@link ArrayUtility.assertMinLength}
     * @see {@link URLSourceUtility.assertURLSource}
     *
     * @param {URLSource[]} sources
     *
     * @returns {URLSource[]} A shallow copy of `sources`.
     *
     * @throws {PrimitiveTypeError} When `sources` is not a dense array.
     * @throws {LengthRangeError} When `sources` is an empty array.
     * @throws {SchemaTypeError} When any element of `sources` is not a well-formed {@link URLSource}.
     *
     * @public
     */
    public static copyURLSources(sources: URLSource[]): URLSource[];
    /**
     * Copies `sources`.
     *
     * @see {@link BooleanUtility.assertBoolean}
     * @see {@link ArrayUtility.assertDenseArray}
     * @see {@link ArrayUtility.assertMinLength}
     * @see {@link URLSourceUtility.assertURLSource}
     *
     * @param {URLSource[] | undefined} sources
     * @param {boolean} optional When `optional` is `false`, `sources` must be a dense, non-empty array of well-formed {@link URLSource} objects.
     * When `optional` is `true`, `sources` may be `undefined`.
     *
     * @returns {URLSource[] | undefined} A shallow copy of `sources`, or `undefined` when `optional` is `true` and `sources` is `undefined`.
     *
     * @throws {PrimitiveTypeError} When `optional` is not a boolean.
     * @throws {PrimitiveTypeError} When `sources` is not a dense array.
     * @throws {LengthRangeError} When `sources` is an empty array.
     * @throws {SchemaTypeError} When any element of `sources` is not a well-formed {@link URLSource}.
     *
     * @public
     */
    public static copyURLSources(sources: URLSource[] | undefined, optional: boolean): URLSource[] | undefined;
    public static copyURLSources(sources: URLSource[] | undefined, optional: boolean = false): URLSource[] | undefined {
        BooleanUtility.assertBoolean(optional, 'optional must be a boolean.');

        if (!optional || sources !== undefined) {
            URLSourceUtility.#assertURLSources(sources);
            return [...sources];
        }

        return undefined;
    }

    /**
     * Asserts that `sources` is a dense, non-empty array of well-formed {@link URLSource} objects.
     *
     * @see {@link ArrayUtility.assertDenseArray}
     * @see {@link ArrayUtility.assertMinLength}
     * @see {@link URLSourceUtility.assertURLSource}
     *
     * @param {URLSource[] | undefined} sources
     *
     * @returns {asserts sources is URLSource[]}
     *
     * @throws {PrimitiveTypeError} When `sources` is not a dense array.
     * @throws {LengthRangeError} When `sources` is an empty array.
     * @throws {SchemaTypeError} When any element of `sources` is not a well-formed {@link URLSource}.
     *
     * @private
     */
    static #assertURLSources(sources: URLSource[] | undefined): asserts sources is URLSource[] {
        ArrayUtility.assertDenseArray(sources, 'sources must be a dense array.');
        ArrayUtility.assertMinLength(sources, 1, 'sources must contain at least one element.');
        sources.forEach((source: URLSource) => {
            URLSourceUtility.assertURLSource(source, 'Every element of sources must be a well-formed URLSource.');
        });
    }
}

/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { SchemaTypeError, StaticInstanceError, throwError } from '@blwatkins/utils';

import { URLSource, urlSourceValidator } from './url-source';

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
}

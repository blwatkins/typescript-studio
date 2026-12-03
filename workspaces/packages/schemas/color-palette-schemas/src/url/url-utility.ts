/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { SchemaTypeError, StaticInstanceError, throwError } from '@blwatkins/utils';

import { URL, urlValidator } from './url';

/**
 * Static methods and properties for validating {@link URL} objects.
 *
 * This class is static and cannot be instantiated.
 */
export class URLUtility {
    /**
     * Private constructor.
     *
     * @throws {StaticInstanceError} When the class is instantiated.
     * {@link URLUtility} is a static class and cannot be instantiated.
     *
     * @private
     */
    private constructor() {
        throw new StaticInstanceError('URLUtility is a static class and cannot be instantiated.');
    }

    /**
     * Is `input` a valid {@link URL} object?
     *
     * @param {unknown} input
     *
     * @returns {input is URL}
     *
     * @public
     */
    public static isURL(input: unknown): input is URL {
        return urlValidator.Check(input);
    }

    /**
     * Asserts that `input` is a valid {@link URL} object.
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is URL}
     *
     * @throws {SchemaTypeError} When `input` is not a valid {@link URL} object.
     *
     * @public
     */
    public static assertURL(input: unknown, message?: string): asserts input is URL {
        if (!URLUtility.isURL(input)) {
            throwError(SchemaTypeError, 'Expected input to be a valid URL object.', message);
        }
    }
}

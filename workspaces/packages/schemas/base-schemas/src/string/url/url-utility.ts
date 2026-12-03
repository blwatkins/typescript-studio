/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { SchemaTypeError, StaticInstanceError, throwError } from '@blwatkins/utils';

import { urlValidator } from './url';

/**
 * Static properties and methods for validating URL strings.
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
     * Is `input` a well-formed URL?
     *
     * @see {@link urlValidator}
     *
     * @param {unknown} input
     *
     * @returns {input is string}
     *
     * @public
     */
    public static isURL(input: unknown): input is string {
        return urlValidator.Check(input);
    }

    /**
     * Asserts that `input` is a well-formed URL.
     *
     * @see {@link URLUtility.isURL}
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is string}
     *
     * @throws {SchemaTypeError} When `input` is not a well-formed URL.
     *
     * @public
     */
    public static assertURL(input: unknown, message?: string): asserts input is string {
        if (!URLUtility.isURL(input)) {
            throwError(SchemaTypeError, 'Expected input to be a well-formed URL.', message);
        }
    }
}

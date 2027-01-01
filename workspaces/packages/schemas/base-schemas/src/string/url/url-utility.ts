/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { StaticInstanceError, StringFormatError, StringUtility, throwError } from '@blwatkins/utils';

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
     * @remarks A well-formed URL must fulfill the following requirements:
     * - Must be an absolute URL that {@link URL.canParse} can parse.
     * - Must use the `http` or `https` protocol.
     *
     * @see {@link StringUtility.assertString}
     * @see {@link urlValidator}
     *
     * @param {string} input
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     *
     * @public
     */
    public static isURL(input: string): boolean {
        StringUtility.assertString(input);
        return urlValidator.Check(input);
    }

    /**
     * Asserts that `input` is a well-formed URL.
     *
     * @see {@link URLUtility.isURL}
     *
     * @param {string} input
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {StringFormatError} When `input` is not a well-formed URL.
     *
     * @public
     */
    public static assertURL(input: string, message?: string): void {
        if (!URLUtility.isURL(input)) {
            throwError(StringFormatError, 'Expected a well-formed URL.', message);
        }
    }
}

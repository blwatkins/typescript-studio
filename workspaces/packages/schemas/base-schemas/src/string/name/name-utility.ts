/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { SchemaTypeError, StaticInstanceError, throwError } from '@blwatkins/utils';

import { Name, nameValidator } from './name';

/**
 * Static properties and methods for validating {@link Name} strings.
 *
 * This class is static and cannot be instantiated.
 */
export class NameUtility {
    /**
     * Private constructor.
     *
     * @throws {StaticInstanceError} When the class is instantiated.
     * {@link NameUtility} is a static class and cannot be instantiated.
     *
     * @private
     */
    private constructor() {
        throw new StaticInstanceError('NameUtility is a static class and cannot be instantiated.');
    }

    /**
     * Is `input` a well-formed {@link Name}?
     *
     * @see {@link nameValidator}
     *
     * @param {unknown} input
     *
     * @returns {input is Name}
     *
     * @public
     */
    public static isName(input: unknown): input is Name {
        return nameValidator.Check(input);
    }

    /**
     * Asserts that `input` is a well-formed {@link Name}.
     *
     * @see {@link NameUtility.isName}
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is Name}
     *
     * @throws {SchemaTypeError} When `input` is not a well-formed {@link Name}.
     *
     * @public
     */
    public static assertName(input: unknown, message?: string): asserts input is Name {
        if (!NameUtility.isName(input)) {
            throwError(SchemaTypeError, 'Expected input to be a well-formed Name.', message);
        }
    }
}

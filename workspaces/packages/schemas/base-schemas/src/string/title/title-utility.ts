/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { SchemaTypeError, StaticInstanceError, throwError } from '@blwatkins/utils';

import { Title, titleValidator } from './title';

/**
 * Static properties and methods for validating {@link Title} strings.
 *
 * This class is static and cannot be instantiated.
 */
export class TitleUtility {
    /**
     * Private constructor.
     *
     * @throws {StaticInstanceError} When the class is instantiated.
     * {@link TitleUtility} is a static class and cannot be instantiated.
     *
     * @private
     */
    private constructor() {
        throw new StaticInstanceError('TitleUtility is a static class and cannot be instantiated.');
    }

    /**
     * Is `input` a well-formed {@link Title}?
     *
     * @see {@link titleValidator}
     *
     * @param {unknown} input
     *
     * @returns {input is Title}
     *
     * @public
     */
    public static isTitle(input: unknown): input is Title {
        return titleValidator.Check(input);
    }

    /**
     * Asserts that `input` is a well-formed {@link Title}.
     *
     * @see {@link TitleUtility.isTitle}
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is Title}
     *
     * @throws {SchemaTypeError} When `input` is not a well-formed {@link Title}.
     *
     * @public
     */
    public static assertTitle(input: unknown, message?: string): asserts input is Title {
        if (!TitleUtility.isTitle(input)) {
            throwError(SchemaTypeError, 'Expected input to be a well-formed Title.', message);
        }
    }
}

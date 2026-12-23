/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { SchemaTypeError, StaticInstanceError, throwError } from '@blwatkins/utils';

import { Title, titleValidator } from './title';

/**
 * Static properties and methods for validating {@link Title} strings.
 *
 * This class is static and cannot be instantiated.
 *
 * @deprecated
 */
export class TitleUtilityDeprecated {
    /**
     * Private constructor.
     *
     * @throws {StaticInstanceError} When the class is instantiated.
     * {@link TitleUtilityDeprecated} is a static class and cannot be instantiated.
     *
     * @private
     */
    private constructor() {
        throw new StaticInstanceError('TitleUtilityDeprecated is a static class and cannot be instantiated.');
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
     * @deprecated
     *
     * @public
     */
    public static isTitle(input: unknown): input is Title {
        return titleValidator.Check(input);
    }

    /**
     * Asserts that `input` is a well-formed {@link Title}.
     *
     * @see {@link TitleUtilityDeprecated.isTitle}
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is Title}
     *
     * @throws {SchemaTypeError} When `input` is not a well-formed {@link Title}.
     *
     * @deprecated
     *
     * @public
     */
    public static assertTitle(input: unknown, message?: string): asserts input is Title {
        if (!TitleUtilityDeprecated.isTitle(input)) {
            throwError(SchemaTypeError, 'Expected input to be a well-formed Title.', message);
        }
    }
}

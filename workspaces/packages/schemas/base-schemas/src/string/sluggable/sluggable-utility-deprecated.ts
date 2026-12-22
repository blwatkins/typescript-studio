/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { SchemaTypeError, StaticInstanceError, throwError } from '@blwatkins/utils';

import { Sluggable, sluggableValidator } from './sluggable';

/**
 * Static properties and methods for validating {@link Sluggable} strings.
 *
 * This class is static and cannot be instantiated.
 *
 * @deprecated
 */
export class SluggableUtilityDeprecated {
    /**
     * Private constructor.
     *
     * @throws {StaticInstanceError} When the class is instantiated.
     * {@link SluggableUtilityDeprecated} is a static class and cannot be instantiated.
     *
     * @private
     */
    private constructor() {
        throw new StaticInstanceError('SluggableUtilityDeprecated is a static class and cannot be instantiated.');
    }

    /**
     * Is `input` a well-formed {@link Sluggable}?
     *
     * @see {@link sluggableValidator}
     *
     * @param {unknown} input
     *
     * @returns {input is Sluggable}
     *
     * @deprecated
     *
     * @public
     */
    public static isSluggable(input: unknown): input is Sluggable {
        return sluggableValidator.Check(input);
    }

    /**
     * Asserts that `input` is a well-formed {@link Sluggable}.
     *
     * @see {@link SluggableUtilityDeprecated.isSluggable}
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is Sluggable}
     *
     * @throws {SchemaTypeError} When `input` is not a well-formed {@link Sluggable}.
     *
     * @deprecated
     *
     * @public
     */
    public static assertSluggable(input: unknown, message?: string): asserts input is Sluggable {
        if (!SluggableUtilityDeprecated.isSluggable(input)) {
            throwError(SchemaTypeError, 'Expected input to be a well-formed Sluggable.', message);
        }
    }
}

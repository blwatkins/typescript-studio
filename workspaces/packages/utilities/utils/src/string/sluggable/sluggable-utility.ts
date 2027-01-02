/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { StaticInstanceError, StringFormatError, throwError } from '../../error';

import { SingleLineUtility } from '../single-line';

const regularExpressions = {
    slugCharacter: /[a-z0-9]/
};

/**
 * Static properties and methods for validating sluggable strings.
 *
 * This class is static and cannot be instantiated.
 */
export class SluggableUtility {
    /**
     * Private constructor.
     *
     * @throws {StaticInstanceError} When the class is instantiated.
     * {@link SluggableUtility} is a static class and cannot be instantiated.
     *
     * @private
     */
    private constructor() {
        throw new StaticInstanceError('SluggableUtility is a static class and cannot be instantiated.');
    }

    /**
     * Is `input` sluggable?
     *
     * @remarks A sluggable string must fulfill the following requirements:
     * - Must be a well-formed, single-line text string.
     * - Must contain at least one ASCII letter or digit after lowercasing and NFD normalization.
     *
     * @see {@link SingleLineUtility.isSingleLineText}
     *
     * @param {string} input
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     *
     * @public
     */
    public static isSluggable(input: string): boolean {
        return SingleLineUtility.isSingleLineText(input)
            && regularExpressions.slugCharacter.test(input.toLowerCase().normalize('NFD'));
    }

    /**
     * Asserts that `input` is sluggable.
     *
     * @see {@link SluggableUtility.isSluggable}
     *
     * @param {string} input
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {StringFormatError} When `input` is not sluggable.
     *
     * @public
     */
    public static assertSluggable(input: string, message?: string): void {
        if (!SluggableUtility.isSluggable(input)) {
            throwError(StringFormatError, 'Expected a sluggable string.', message);
        }
    }
}

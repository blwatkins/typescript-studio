/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { StaticInstanceError, StringFormatError, throwError } from '../../error';

import { SingleLineUtility } from '../single-line';

const regularExpressions = {
    slugCharacter: /[a-z0-9]/
};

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

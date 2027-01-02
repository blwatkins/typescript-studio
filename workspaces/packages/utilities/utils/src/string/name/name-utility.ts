/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { StaticInstanceError, StringFormatError, throwError } from '../../error';

import { SluggableUtility } from '../sluggable';
import { StringUtility } from '../string-utility';

/**
 * Static properties and methods for validating name strings.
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
     * Gets the maximum length of a well-formed name.
     *
     * @returns {number}
     *
     * @public
     */
    public static get maxLength(): 64 {
        return 64;
    }

    /**
     * Is `input` a well-formed name?
     *
     * @remarks A well-formed name must fulfill the following requirements:
     * - Must be a sluggable string.
     * - Must not exceed {@link NameUtility.maxLength} units, as measured by {@link String.length}.
     *
     * @see {@link SluggableUtility.isSluggable}
     * @see {@link StringUtility.hasMaxLength}
     *
     * @param {string} input
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     *
     * @public
     */
    public static isName(input: string): boolean {
        return SluggableUtility.isSluggable(input)
            && StringUtility.hasMaxLength(input, NameUtility.maxLength);
    }

    /**
     * Asserts that `input` is a well-formed name.
     *
     * @see {@link NameUtility.isName}
     *
     * @param {string} input
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {StringFormatError} When `input` is not a well-formed name.
     *
     * @public
     */
    public static assertName(input: string, message?: string): void {
        if (!NameUtility.isName(input)) {
            throwError(StringFormatError, 'Expected a well-formed name.', message);
        }
    }
}

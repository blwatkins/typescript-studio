/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { StaticInstanceError, StringFormatError, throwError } from '../../error';

import { SluggableUtility } from '../sluggable';
import { StringUtility } from '../string-utility';

/**
 * Static properties and methods for validating title strings.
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
     * Gets the maximum length of a well-formed title.
     *
     * @returns {number}
     *
     * @public
     */
    public static get maxLength(): 256 {
        return 256;
    }

    /**
     * Is `input` a well-formed title?
     *
     * @remarks A well-formed title must fulfill the following requirements:
     * - Must be a sluggable string.
     * - Must not exceed {@link TitleUtility.maxLength} units, as measured by {@link String.length}.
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
    public static isTitle(input: string): boolean {
        return SluggableUtility.isSluggable(input)
            && StringUtility.hasMaxLength(input, TitleUtility.maxLength);
    }

    /**
     * Asserts that `input` is a well-formed title.
     *
     * @see {@link TitleUtility.isTitle}
     *
     * @param {string} input
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {StringFormatError} When `input` is not a well-formed title.
     *
     * @public
     */
    public static assertTitle(input: string, message?: string): void {
        if (!TitleUtility.isTitle(input)) {
            throwError(StringFormatError, 'Expected a well-formed title.', message);
        }
    }
}

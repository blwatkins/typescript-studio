/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { StaticInstanceError, StringFormatError, throwError } from '../../error';

import { TextUtility } from '../text';

const regularExpressions = {
    singleLine: /^\S+(?:\u0020\S+)*$/,
    singleLineLowercase: /^[^\s\p{Lu}]+(?:\u0020[^\s\p{Lu}]+)*$/u,
    singleLineUppercase: /^[^\s\p{Ll}]+(?:\u0020[^\s\p{Ll}]+)*$/u
};

/**
 * Static properties and methods for validating single-line text strings.
 *
 * This class is static and cannot be instantiated.
 */
export class SingleLineUtility {
    /**
     * Private constructor.
     *
     * @throws {StaticInstanceError} When the class is instantiated.
     * {@link SingleLineUtility} is a static class and cannot be instantiated.
     *
     * @private
     */
    private constructor() {
        throw new StaticInstanceError('SingleLineUtility is a static class and cannot be instantiated.');
    }

    /**
     * Gets the regular expression for a well-formed, single-line string.
     *
     * @returns {RegExp}
     *
     * @public
     */
    public static get singleLine(): RegExp {
        return regularExpressions.singleLine;
    }

    /**
     * Gets the regular expression for a well-formed, single-line, lowercase string.
     *
     * @returns {RegExp}
     *
     * @public
     */
    public static get singleLineLowercase(): RegExp {
        return regularExpressions.singleLineLowercase;
    }

    /**
     * Gets the regular expression for a well-formed, single-line, uppercase string.
     *
     * @returns {RegExp}
     *
     * @public
     */
    public static get singleLineUppercase(): RegExp {
        return regularExpressions.singleLineUppercase;
    }

    /**
     * Is `input` a well-formed, single-line text string?
     *
     * @remarks A well-formed, single-line text string must fulfill the following requirements:
     * - Must be a well-formed text string.
     * - Must separate its non-whitespace characters with single spaces (U+0020).
     * - Must not contain tabs, line breaks, leading whitespace, trailing whitespace, or consecutive whitespace.
     *
     * @see {@link TextUtility.isText}
     * @see {@link SingleLineUtility.singleLine}
     *
     * @param {string} input
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     *
     * @public
     */
    public static isSingleLineText(input: string): boolean {
        return TextUtility.isText(input) && SingleLineUtility.singleLine.test(input);
    }

    /**
     * Asserts that `input` is a well-formed, single-line text string.
     *
     * @see {@link SingleLineUtility.isSingleLineText}
     *
     * @param {string} input
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {StringFormatError} When `input` is not a well-formed, single-line text string.
     *
     * @public
     */
    public static assertSingleLineText(input: string, message?: string): void {
        if (!SingleLineUtility.isSingleLineText(input)) {
            throwError(StringFormatError, 'Expected a well-formed, single-line text string.', message);
        }
    }

    /**
     * Is `input` a well-formed, single-line, lowercase text string?
     *
     * @remarks A well-formed, single-line text string must fulfill the following requirements:
     * - Must be a well-formed text string.
     * - Must separate its non-whitespace characters with single spaces (U+0020).
     * - Must not contain tabs, line breaks, leading whitespace, trailing whitespace, or consecutive whitespace.
     *
     * @see {@link TextUtility.isText}
     * @see {@link SingleLineUtility.singleLineLowercase}
     *
     * @param {string} input
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     *
     * @public
     */
    public static isSingleLineLowercaseText(input: string): boolean {
        return TextUtility.isText(input) && SingleLineUtility.singleLineLowercase.test(input);
    }

    /**
     * Asserts that `input` is a well-formed, single-line, lowercase text string.
     *
     * @see {@link SingleLineUtility.isSingleLineLowercaseText}
     *
     * @param {string} input
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {StringFormatError} When `input` is not a well-formed, single-line, lowercase text string.
     *
     * @public
     */
    public static assertSingleLineLowercaseText(input: string, message?: string): void {
        if (!SingleLineUtility.isSingleLineLowercaseText(input)) {
            throwError(StringFormatError, 'Expected a well-formed, single-line, lowercase text string.', message);
        }
    }

    /**
     * Is `input` a well-formed, single-line, uppercase text string?
     *
     * @remarks A well-formed, single-line text string must fulfill the following requirements:
     * - Must be a well-formed text string.
     * - Must separate its non-whitespace characters with single spaces (U+0020).
     * - Must not contain tabs, line breaks, leading whitespace, trailing whitespace, or consecutive whitespace.
     *
     * @see {@link TextUtility.isText}
     * @see {@link SingleLineUtility.singleLineUppercase}
     *
     * @param {string} input
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     *
     * @public
     */
    public static isSingleLineUppercaseText(input: string): boolean {
        return TextUtility.isText(input) && SingleLineUtility.singleLineUppercase.test(input);
    }

    /**
     * Asserts that `input` is a well-formed, single-line, uppercase text string.
     *
     * @see {@link SingleLineUtility.isSingleLineUppercaseText}
     *
     * @param {string} input
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {StringFormatError} When `input` is not a well-formed, single-line, uppercase text string.
     *
     * @public
     */
    public static assertSingleLineUppercaseText(input: string, message?: string): void {
        if (!SingleLineUtility.isSingleLineUppercaseText(input)) {
            throwError(StringFormatError, 'Expected a well-formed, single-line, uppercase text string.', message);
        }
    }
}

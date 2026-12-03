/*
 * Copyright (c) 2024-2026 Brittni Watkins. All rights reserved.
 */

import Format from 'typebox/format';

import { LengthRangeError, PrimitiveTypeError, StaticInstanceError, throwError } from '../error';
import { NumberUtility } from '../number';

/**
 * Regular expressions for validating strings.
 */
const regularExpressions = {
    singleLineLowercase: /^[^\s\p{Lu}]+(?:\u0020[^\s\p{Lu}]+)*$/u,
    singleLineUppercase: /^[^\s\p{Ll}]+(?:\u0020[^\s\p{Ll}]+)*$/u,
    singleLine: /^\S+(?:\u0020\S+)*$/,
    textCharacters: /^(?:[\t\n\r\u0020-\u007E\u00A1-\u00FF\u2022]|\p{RGI_Emoji})+$/v,
    rejectedTextCharacters: /[\u00A6\u00A8\u00AA\u00AC-\u00AD\u00AF\u00B2-\u00BA\u00BC-\u00BE\u00C6\u00D0\u00D7\u00D8\u00DE\u00DF\u00E6\u00F0\u00F8\u00FE]|\r(?!\n)/
};

/**
 * Static properties and methods for validating strings and string types.
 *
 * This class is static and cannot be instantiated.
 */
export class StringUtility {
    /**
     * Private constructor.
     *
     * @throws {StaticInstanceError} When the class is instantiated.
     * {@link StringUtility} is a static class and cannot be instantiated.
     *
     * @private
     */
    private constructor() {
        throw new StaticInstanceError('StringUtility is a static class and cannot be instantiated.');
    }

    /**
     * Is `input` a string?
     *
     * @param {unknown} input
     *
     * @returns {input is string}
     *
     * @public
     */
    public static isString(input: unknown): input is string {
        return typeof input === 'string';
    }

    /**
     * Asserts that `input` is a string.
     *
     * @see {@link StringUtility.isString}
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is string}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     *
     * @public
     */
    public static assertString(input: unknown, message?: string): asserts input is string {
        if (!StringUtility.isString(input)) {
            if (StringUtility.isSingleLineText(message)) {
                throw new PrimitiveTypeError(message);
            }

            throw new PrimitiveTypeError('Expected a string.');
        }
    }

    /**
     * Is `input` an empty string?
     *
     * @remarks Empty strings only contain whitespace characters.
     *
     * @see {@link StringUtility.isString}
     *
     * @param {unknown} input
     *
     * @returns {input is string}
     *
     * @public
     */
    public static isEmpty(input: unknown): input is string {
        return StringUtility.isString(input) && (input.trim().length === 0);
    }

    /**
     * Asserts that `input` is an empty string.
     *
     * @remarks Empty strings only contain whitespace characters.
     *
     * @see {@link StringUtility.isEmpty}
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is string}
     *
     * @throws {PrimitiveTypeError} When `input` is not an empty string.
     *
     * @public
     */
    public static assertEmpty(input: unknown, message?: string): asserts input is string {
        if (!StringUtility.isEmpty(input)) {
            if (StringUtility.isSingleLineText(message)) {
                throw new PrimitiveTypeError(message);
            }

            throw new PrimitiveTypeError('Expected an empty string.');
        }
    }

    /**
     * Is `input` a non-empty string?
     *
     * @remarks Non-empty strings must contain at least one non-whitespace character.
     *
     * @see {@link StringUtility.isString}
     *
     * @param {unknown} input
     *
     * @returns {input is string}
     *
     * @public
     */
    public static isNonEmpty(input: unknown): input is string {
        return StringUtility.isString(input) && (input.trim().length > 0);
    }

    /**
     * Asserts that `input` is a non-empty string.
     *
     * @remarks Non-empty strings must contain at least one non-whitespace character.
     *
     * @see {@link StringUtility.isNonEmpty}
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is string}
     *
     * @throws {PrimitiveTypeError} When `input` is not a non-empty string.
     *
     * @public
     */
    public static assertNonEmpty(input: unknown, message?: string): asserts input is string {
        if (!StringUtility.isNonEmpty(input)) {
            if (StringUtility.isSingleLineText(message)) {
                throw new PrimitiveTypeError(message);
            }

            throw new PrimitiveTypeError('Expected a non-empty string.');
        }
    }

    /**
     * Is `input` a well-formed text string?
     *
     * @remarks A well-formed text string must fulfill the following requirements:
     * - Must be a non-empty string.
     * - Must contain only tabs, line feeds, carriage returns, printable Basic Latin (U+0020 to U+007E), printable Latin-1 Supplement (U+00A1 to U+00FF), the bullet `•` (U+2022), or parts of emoji sequences recommended for general interchange (RGI).
     * - Must follow every carriage return with a line feed.
     * - Must not contain any of the following Latin-1 Supplement characters: the soft hyphen (U+00AD), or `¦ ¨ ª ¬ ¯ ² ³ ´ µ ¶ · ¸ ¹ º ¼ ½ ¾ × Æ Ð Ø Þ ß æ ð ø þ`.
     *
     * @see {@link StringUtility.isNonEmpty}
     *
     * @param {unknown} input
     *
     * @returns {input is string}
     *
     * @public
     */
    public static isText(input: unknown): input is string {
        return StringUtility.isNonEmpty(input)
            && regularExpressions.textCharacters.test(input)
            && !regularExpressions.rejectedTextCharacters.test(input);
    }

    /**
     * Asserts that `input` is a well-formed text string.
     *
     * @remarks A well-formed text string must fulfill the following requirements:
     * - Must be a non-empty string.
     * - Must contain only tabs, line feeds, carriage returns, printable Basic Latin (U+0020 to U+007E), printable Latin-1 Supplement (U+00A1 to U+00FF), the bullet `•` (U+2022), or parts of emoji sequences recommended for general interchange (RGI).
     * - Must follow every carriage return with a line feed.
     * - Must not contain any of the following Latin-1 Supplement characters: the soft hyphen (U+00AD), or `¦ ¨ ª ¬ ¯ ² ³ ´ µ ¶ · ¸ ¹ º ¼ ½ ¾ × Æ Ð Ø Þ ß æ ð ø þ`.
     *
     * @see {@link StringUtility.isText}
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is string}
     *
     * @throws {PrimitiveTypeError} When `input` is not a well-formed text string.
     *
     * @public
     */
    public static assertText(input: unknown, message?: string): asserts input is string {
        if (!StringUtility.isText(input)) {
            if (StringUtility.isSingleLineText(message)) {
                throw new PrimitiveTypeError(message);
            }

            throw new PrimitiveTypeError('Expected a well-formed text string.');
        }
    }

    /**
     * Is `input` a well-formed, single-line text string?
     *
     * @remarks A well-formed, single-line text string must fulfill the following requirements:
     * - Must be a well-formed text string.
     * - Must separate its non-whitespace characters with single spaces (U+0020).
     * - Must not contain tabs, line breaks, leading whitespace, trailing whitespace, or consecutive whitespace.
     *
     * @see {@link StringUtility.isText}
     *
     * @param {unknown} input
     *
     * @returns {input is string}
     *
     * @public
     */
    public static isSingleLineText(input: unknown): input is string {
        return StringUtility.isText(input) && regularExpressions.singleLine.test(input);
    }

    /**
     * Asserts that `input` is a well-formed, single-line text string.
     *
     * @remarks A well-formed, single-line text string must fulfill the following requirements:
     * - Must be a well-formed text string.
     * - Must separate its non-whitespace characters with single spaces (U+0020).
     * - Must not contain tabs, line breaks, leading whitespace, trailing whitespace, or consecutive whitespace.
     *
     * @see {@link StringUtility.isSingleLineText}
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is string}
     *
     * @throws {PrimitiveTypeError} When `input` is not a well-formed, single-line text string.
     *
     * @public
     */
    public static assertSingleLineText(input: unknown, message?: string): asserts input is string {
        if (!StringUtility.isSingleLineText(input)) {
            if (StringUtility.isSingleLineText(message)) {
                throw new PrimitiveTypeError(message);
            }

            throw new PrimitiveTypeError('Expected a well-formed, single-line text string.');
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
     * @see {@link StringUtility.isText}
     *
     * @param {unknown} input
     *
     * @returns {input is string}
     *
     * @public
     */
    public static isSingleLineLowercaseText(input: unknown): input is string {
        return StringUtility.isText(input) && regularExpressions.singleLineLowercase.test(input);
    }

    /**
     * Asserts that `input` is a well-formed, single-line, lowercase text string.
     *
     * @remarks A well-formed, single-line text string must fulfill the following requirements:
     * - Must be a well-formed text string.
     * - Must separate its non-whitespace characters with single spaces (U+0020).
     * - Must not contain tabs, line breaks, leading whitespace, trailing whitespace, or consecutive whitespace.
     *
     * @see {@link StringUtility.isSingleLineLowercaseText}
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is string}
     *
     * @throws {PrimitiveTypeError} When `input` is not a well-formed, single-line, lowercase text string.
     *
     * @public
     */
    public static assertSingleLineLowercaseText(input: unknown, message?: string): asserts input is string {
        if (!StringUtility.isSingleLineLowercaseText(input)) {
            if (StringUtility.isSingleLineText(message)) {
                throw new PrimitiveTypeError(message);
            }

            throw new PrimitiveTypeError('Expected a well-formed, single-line, lowercase text string.');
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
     * @see {@link StringUtility.isText}
     *
     * @param {unknown} input
     *
     * @returns {input is string}
     *
     * @public
     */
    public static isSingleLineUppercaseText(input: unknown): input is string {
        return StringUtility.isText(input) && regularExpressions.singleLineUppercase.test(input);
    }

    /**
     * Asserts that `input` is a well-formed, single-line, uppercase text string.
     *
     * @remarks A well-formed, single-line text string must fulfill the following requirements:
     * - Must be a well-formed text string.
     * - Must separate its non-whitespace characters with single spaces (U+0020).
     * - Must not contain tabs, line breaks, leading whitespace, trailing whitespace, or consecutive whitespace.
     *
     * @see {@link StringUtility.isSingleLineUppercaseText}
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is string}
     *
     * @throws {PrimitiveTypeError} When `input` is not a well-formed, single-line, uppercase text string.
     *
     * @public
     */
    public static assertSingleLineUppercaseText(input: unknown, message?: string): asserts input is string {
        if (!StringUtility.isSingleLineUppercaseText(input)) {
            if (StringUtility.isSingleLineText(message)) {
                throw new PrimitiveTypeError(message);
            }

            throw new PrimitiveTypeError('Expected a well-formed, single-line, uppercase text string.');
        }
    }

    /**
     * Does `input` have a length greater than or equal to `minLength`?
     *
     * @see {StringUtility.assertString}
     * @see {@link NumberUtility.assertPositiveInteger}
     *
     * @param {string} input
     * @param {number} minLength
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {PrimitiveTypeError} When `minLength` is not a positive integer or zero.
     *
     * @public
     */
    public static hasMinLength(input: string, minLength: number): boolean {
        StringUtility.assertString(input, 'input must be a string.');
        NumberUtility.assertPositiveInteger(minLength, true, 'minLength must be a positive integer or zero.');
        return input.length >= minLength;
    }

    /**
     * Asserts that `input` has a length greater than or equal to `minLength`.
     *
     * @see {StringUtility.hasMinLength}
     *
     * @param {string} input
     * @param {number} minLength
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {PrimitiveTypeError} When `minLength` is not a positive integer or zero.
     * @throws {LengthRangeError} When `input` does not have a length greater than or equal to `minLength`.
     *
     * @public
     */
    public static assertMinLength(input: string, minLength: number, message?: string): void {
        if (!StringUtility.hasMinLength(input, minLength)) {
            throwError(LengthRangeError, 'Expected input to meet minimum length requirements.', message);
        }
    }

    // TODO - hasMaxLength
    // TODO - hasLength
    // TODO - assertMaxLength
    // TODO - assertLength
    // TODO - trimString(string, length)
}

Format.Set('name', (value): boolean => {
    // TODO - hasMaxLength(value, 64);
    return StringUtility.isSingleLineText(value);
});

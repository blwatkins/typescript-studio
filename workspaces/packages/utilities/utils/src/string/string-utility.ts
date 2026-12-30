/*
 * Copyright (c) 2024-2026 Brittni Watkins. All rights reserved.
 */

import { LengthRangeError, PrimitiveTypeError, StaticInstanceError, StringFormatError, throwError } from '../error';
import { NumberUtility } from '../number';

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
            throwError(PrimitiveTypeError, 'Expected a string.', message);
        }
    }

    /**
     * Is `input` an empty string?
     *
     * @see {@link StringUtility.assertString}
     *
     * @param {string} input
     *
     * @returns {input is ''}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     *
     * @public
     */
    public static isEmpty(input: string): input is '' {
        StringUtility.assertString(input);
        return input === '';
    }

    /**
     * Asserts that `input` is an empty string.
     *
     * @see {@link StringUtility.isEmpty}
     *
     * @param {string} input
     * @param {string} [message]
     *
     * @returns {asserts input is ''}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {StringFormatError} When `input` is not an empty string.
     *
     * @public
     */
    public static assertEmpty(input: string, message?: string): asserts input is '' {
        if (!StringUtility.isEmpty(input)) {
            throwError(StringFormatError, 'Expected an empty string.', message);
        }
    }

    /**
     * Is `input` a string containing only whitespace?
     *
     * @see {@link StringUtility.assertString}
     *
     * @param {string} input
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     *
     * @public
     */
    public static isWhitespaceOnly(input: string): boolean {
        StringUtility.assertString(input);
        return input.trim().length === 0;
    }

    /**
     * Asserts that `input` is a string containing only whitespace.
     *
     * @see {@link StringUtility.isWhitespaceOnly}
     *
     * @param {string} input
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {StringFormatError} When `input` is not a string containing only whitespace.
     *
     * @public
     */
    public static assertWhitespaceOnly(input: string, message?: string): void {
        if (!StringUtility.isWhitespaceOnly(input)) {
            throwError(StringFormatError, 'Expected a string containing only whitespace.', message);
        }
    }

    /**
     * Does `input` have a length greater than or equal to `minLength`?
     *
     * @see {@link StringUtility.assertString}
     * @see {@link NumberUtility.assertPositiveInteger}
     *
     * @param {string} input
     * @param {number} minLength
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {PrimitiveTypeError} When `minLength` is not a number.
     * @throws {ValueRangeError} When `minLength` is not a positive integer or zero.
     *
     * @public
     */
    public static hasMinLength(input: string, minLength: number): boolean {
        StringUtility.assertString(input);
        NumberUtility.assertPositiveInteger(minLength, true);
        return input.length >= minLength;
    }

    /**
     * Asserts that `input` has a length greater than or equal to `minLength`.
     *
     * @see {@link StringUtility.hasMinLength}
     *
     * @param {string} input
     * @param {number} minLength
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {PrimitiveTypeError} When `minLength` is not a number.
     * @throws {ValueRangeError} When `minLength` is not a positive integer or zero.
     * @throws {LengthRangeError} When `input` does not have a length greater than or equal to `minLength`.
     *
     * @public
     */
    public static assertMinLength(input: string, minLength: number, message?: string): void {
        if (!StringUtility.hasMinLength(input, minLength)) {
            throwError(LengthRangeError, 'Expected a string that meets minimum length requirements.', message);
        }
    }

    /**
     * Does `input` have a length less than or equal to `maxLength`?
     *
     * @see {@link StringUtility.assertString}
     * @see {@link NumberUtility.assertPositiveInteger}
     *
     * @param {string} input
     * @param {number} maxLength
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {PrimitiveTypeError} When `maxLength` is not a number.
     * @throws {ValueRangeError} When `maxLength` is not a positive integer or zero.
     *
     * @public
     */
    public static hasMaxLength(input: string, maxLength: number): boolean {
        StringUtility.assertString(input);
        NumberUtility.assertPositiveInteger(maxLength, true);
        return input.length <= maxLength;
    }

    /**
     * Asserts that `input` has a length less than or equal to `maxLength`.
     *
     * @see {@link StringUtility.hasMaxLength}
     *
     * @param {string} input
     * @param {number} maxLength
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {PrimitiveTypeError} When `maxLength` is not a number.
     * @throws {ValueRangeError} When `maxLength` is not a positive integer or zero.
     * @throws {LengthRangeError} When `input` does not have a length less than or equal to `maxLength`.
     *
     * @public
     */
    public static assertMaxLength(input: string, maxLength: number, message?: string): void {
        if (!StringUtility.hasMaxLength(input, maxLength)) {
            throwError(LengthRangeError, 'Expected a string that meets maximum length requirements.', message);
        }
    }

    /**
     * Does `input` have a length equal to `length`?
     *
     * @see {@link StringUtility.assertString}
     * @see {@link NumberUtility.assertPositiveInteger}
     *
     * @param {string} input
     * @param {number} length
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {PrimitiveTypeError} When `length` is not a number.
     * @throws {ValueRangeError} When `length` is not a positive integer or zero.
     *
     * @public
     */
    public static hasLength(input: string, length: number): boolean {
        StringUtility.assertString(input);
        NumberUtility.assertPositiveInteger(length, true);
        return input.length === length;
    }

    /**
     * Asserts that `input` has a length equal to `length`.
     *
     * @see {@link StringUtility.hasLength}
     *
     * @param {string} input
     * @param {number} length
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {PrimitiveTypeError} When `length` is not a number.
     * @throws {ValueRangeError} When `length` is not a positive integer or zero.
     * @throws {LengthRangeError} When `input` does not have a length equal to `length`.
     *
     * @public
     */
    public static assertLength(input: string, length: number, message?: string): void {
        if (!StringUtility.hasLength(input, length)) {
            throwError(LengthRangeError, 'Expected a string that meets length requirements.', message);
        }
    }

    /**
     * Truncates `input` to at most `targetLength` units, as measured by {@link String.length}.
     *
     * @see {@link StringUtility.assertString}
     * @see {@link NumberUtility.assertPositiveInteger}
     *
     * @param {string} input
     * @param {number} targetLength
     *
     * @returns {string}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {PrimitiveTypeError} When `targetLength` is not a number.
     * @throws {ValueRangeError} When `targetLength` is not a positive integer or zero.
     *
     * @public
     */
    public static truncate(input: string, targetLength: number): string {
        StringUtility.assertString(input);
        NumberUtility.assertPositiveInteger(targetLength, true);
        return input.substring(0, targetLength);
    }
}

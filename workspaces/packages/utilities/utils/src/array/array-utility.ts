/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import {
    IndexRangeError,
    LengthRangeError,
    PrimitiveTypeError,
    StaticInstanceError,
    throwError
} from '../error';

import { NumberUtility } from '../number';

// TODO - update dense array checks to throw different error
/**
 * Static properties and methods for validating arrays and array types.
 *
 * This class is static and cannot be instantiated.
 */
export class ArrayUtility {
    /**
     * Private constructor.
     *
     * @throws {StaticInstanceError} When the class is instantiated.
     * {@link ArrayUtility} is a static class and cannot be instantiated.
     *
     * @private
     */
    private constructor() {
        throw new StaticInstanceError('ArrayUtility is a static class and cannot be instantiated.');
    }

    /**
     * Gets the maximum length of an array.
     *
     * @returns {number} (2^32) - 1
     *
     * @public
     */
    public static get MAX_LENGTH(): number {
        return Math.pow(2, 32) - 1;
    }

    /**
     * Is `input` an array?
     *
     * @remarks This method does not enforce size requirements, density requirements, or type checking for any array elements.
     *
     * @param {unknown} input
     *
     * @returns {input is unknown[]}
     *
     * @public
     */
    public static isArray(input: unknown): input is unknown[] {
        return Array.isArray(input);
    }

    /**
     * Asserts that `input` is an array.
     *
     * @remarks This method does not enforce size requirements, density requirements, or type checking for any array elements.
     *
     * @see {@link ArrayUtility.isArray}
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is unknown[]}
     *
     * @throws {PrimitiveTypeError} When `input` is not an array.
     *
     * @public
     */
    public static assertArray(input: unknown, message?: string): asserts input is unknown[] {
        if (!ArrayUtility.isArray(input)) {
            throwError(PrimitiveTypeError, 'Expected an array.', message);
        }
    }

    /**
     * Is `input` a dense array?
     *
     * @remarks A dense array has an element at every index.
     * An array with a hole at any index, such as `[1, , 3]` or `new Array(3)`, is a sparse array and is rejected.
     * An element that is explicitly `undefined` is not a hole, so `[undefined, 1]` is a dense array.
     * An empty array is a dense array.
     * This method does not enforce size requirements or type checking for any array elements.
     *
     * @param {unknown} input
     *
     * @returns {input is unknown[]}
     *
     * @public
     */
    public static isDenseArray(input: unknown): input is unknown[] {
        if (!ArrayUtility.isArray(input)) {
            return false;
        }

        for (let index: number = 0; index < input.length; index++) {
            if (!Object.hasOwn(input, index)) {
                return false;
            }
        }

        return true;
    }

    /**
     * Asserts that `input` is a dense array.
     *
     * @remarks A dense array has an element at every index.
     * An array with a hole at any index, such as `[1, , 3]` or `new Array(3)`, is a sparse array and is rejected.
     * An element that is explicitly `undefined` is not a hole, so `[undefined, 1]` is a dense array.
     * An empty array is a dense array.
     * This method does not enforce size requirements or type checking for any array elements.
     *
     * @see {@link ArrayUtility.isDenseArray}
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is unknown[]}
     *
     * @throws {PrimitiveTypeError} When `input` is not a dense array.
     *
     * @public
     */
    public static assertDenseArray(input: unknown, message?: string): asserts input is unknown[] {
        if (!ArrayUtility.isDenseArray(input)) {
            throwError(PrimitiveTypeError, 'Expected a dense array.', message);
        }
    }

    /**
     * Does `input` have a length greater than or equal to `minLength`?
     *
     * @see {@link ArrayUtility.assertArray}
     * @see {@link NumberUtility.assertPositiveInteger}
     *
     * @param {unknown[]} input
     * @param {number} minLength
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not an array.
     * @throws {PrimitiveTypeError} When `minLength` is not a positive integer or zero.
     *
     * @public
     */
    public static hasMinLength(input: unknown[], minLength: number): boolean {
        ArrayUtility.assertArray(input, 'input must be an array.');
        NumberUtility.assertPositiveInteger(minLength, true, 'minLength must be a positive integer or zero.');
        return input.length >= minLength;
    }

    /**
     * Asserts that `input` has a length greater than or equal to `minLength`.
     *
     * @see {@link ArrayUtility.hasMinLength}
     *
     * @param {unknown[]} input
     * @param {number} minLength
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not an array.
     * @throws {PrimitiveTypeError} When `minLength` is not a positive integer or zero.
     * @throws {LengthRangeError} When `input` does not have a length greater than or equal to `minLength`.
     *
     * @public
     */
    public static assertMinLength(input: unknown[], minLength: number, message?: string): void {
        if (!ArrayUtility.hasMinLength(input, minLength)) {
            throwError(LengthRangeError, 'Expected input to meet minimum length requirements.', message);
        }
    }

    /**
     * Does `input` have a length less than or equal to `maxLength`?
     *
     * @see {@link ArrayUtility.assertArray}
     * @see {@link NumberUtility.assertPositiveInteger}
     *
     * @param {unknown[]} input
     * @param {number} maxLength
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not an array.
     * @throws {PrimitiveTypeError} When `maxLength` is not a positive integer or zero.
     *
     * @public
     */
    public static hasMaxLength(input: unknown[], maxLength: number): boolean {
        ArrayUtility.assertArray(input, 'input must be an array.');
        NumberUtility.assertPositiveInteger(maxLength, true, 'maxLength must be a positive integer or zero.');
        return input.length <= maxLength;
    }

    /**
     * Asserts that `input` has a length less than or equal to `maxLength`.
     *
     * @see {@link ArrayUtility.hasMaxLength}
     *
     * @param {unknown[]} input
     * @param {number} maxLength
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not an array.
     * @throws {PrimitiveTypeError} When `maxLength` is not a positive integer or zero.
     * @throws {LengthRangeError} When `input` does not have a length less than or equal to `maxLength`.
     *
     * @public
     */
    public static assertMaxLength(input: unknown[], maxLength: number, message?: string): void {
        if (!ArrayUtility.hasMaxLength(input, maxLength)) {
            throwError(LengthRangeError, 'Expected input to meet maximum length requirements.', message);
        }
    }

    /**
     * Does `input` have a length equal to `length`?
     *
     * @see {@link ArrayUtility.assertArray}
     * @see {@link NumberUtility.assertPositiveInteger}
     *
     * @param {unknown[]} input
     * @param {number} length
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not an array.
     * @throws {PrimitiveTypeError} When `length` is not a positive integer or zero.
     *
     * @public
     */
    public static hasLength(input: unknown[], length: number): boolean {
        ArrayUtility.assertArray(input, 'input must be an array.');
        NumberUtility.assertPositiveInteger(length, true, 'length must be a positive integer or zero.');
        return input.length === length;
    }

    /**
     * Asserts that `input` has a length equal to `length`.
     *
     * @see {@link ArrayUtility.hasLength}
     *
     * @param {unknown[]} input
     * @param {number} length
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not an array.
     * @throws {PrimitiveTypeError} When `length` is not a positive integer or zero.
     * @throws {LengthRangeError} When `input` does not have a length equal to `length`.
     *
     * @public
     */
    public static assertLength(input: unknown[], length: number, message?: string): void {
        if (!ArrayUtility.hasLength(input, length)) {
            throwError(LengthRangeError, 'Expected input to meet length requirements.', message);
        }
    }

    /**
     * Is `index` an existing index of `array`?
     *
     * @see {@link NumberUtility.assertPositiveInteger}
     * @see {@link NumberUtility.assertLTE}
     * @see {@link ArrayUtility.assertArray}
     *
     * @param {number} index
     * @param {unknown[]} array
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `index` is not a positive integer or zero.
     * @throws {ValueRangeError} When `index` is greater than {@link ArrayUtility.MAX_LENGTH}.
     * @throws {PrimitiveTypeError} When `array` is not an array.
     *
     * @public
     */
    public static isIndex(index: number, array: unknown[]): boolean {
        NumberUtility.assertPositiveInteger(index, true, 'index must be a positive integer or zero.');
        NumberUtility.assertLTE(index, ArrayUtility.MAX_LENGTH, 'index must be less than or equal to ArrayUtility.MAX_LENGTH.');
        ArrayUtility.assertArray(array, 'array must be an array.');
        return index < array.length && Object.hasOwn(array, index);
    }

    /**
     * Asserts that `index` is an existing index of `array`.
     *
     * @see {@link ArrayUtility.isIndex}
     *
     * @param {number} index
     * @param {unknown[]} array
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `index` is not a positive integer or zero.
     * @throws {ValueRangeError} When `index` is greater than {@link ArrayUtility.MAX_LENGTH}.
     * @throws {PrimitiveTypeError} When `array` is not an array.
     * @throws {IndexRangeError} When `index` is not an existing index of `array`.
     *
     * @public
     */
    public static assertIndex(index: number, array: unknown[], message?: string): void {
        if (!ArrayUtility.isIndex(index, array)) {
            throwError(IndexRangeError, 'Expected index to be an existing index of array.', message);
        }
    }

    /**
     * Truncates `input` to at most `targetLength` elements.
     *
     * @see {@link ArrayUtility.assertArray}
     * @see {@link NumberUtility.assertPositiveInteger}
     * @see {@link NumberUtility.assertLTE}
     *
     * @param {unknown[]} input
     * @param {number} targetLength
     *
     * @returns {unknown[]}
     *
     * @throws {PrimitiveTypeError} When `input` is not an array.
     * @throws {PrimitiveTypeError} When `targetLength` is not a positive integer or zero.
     * @throws {ValueRangeError} When `targetLength` is greater than {@link ArrayUtility.MAX_LENGTH}.
     *
     * @public
     */
    public static truncate(input: unknown[], targetLength: number): unknown[] {
        ArrayUtility.assertArray(input, 'input must be an array.');
        NumberUtility.assertPositiveInteger(targetLength, true, 'targetLength must be a positive integer or zero.');
        NumberUtility.assertLTE(targetLength, ArrayUtility.MAX_LENGTH, 'targetLength must be less than or equal to ArrayUtility.MAX_LENGTH.');
        return input.slice(0, targetLength);
    }
}

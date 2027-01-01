/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { BooleanUtility } from '../boolean';
import { PrimitiveTypeError, StaticInstanceError, throwError, ValueRangeError } from '../error';

/**
 * Static properties and methods for validating numbers and number types.
 *
 * This class is static and cannot be instantiated.
 */
export class NumberUtility {
    /**
     * Private constructor.
     *
     * @throws {StaticInstanceError} When the class is instantiated.
     * {@link NumberUtility} is a static class and cannot be instantiated.
     *
     * @private
     */
    private constructor() {
        throw new StaticInstanceError('NumberUtility is a static class and cannot be instantiated.');
    }

    /**
     * Is `input` a number?
     *
     * @param {unknown} input
     *
     * @returns {input is number}
     *
     * @public
     */
    public static isNumber(input: unknown): input is number {
        return typeof input === 'number';
    }

    /**
     * Asserts that `input` is a number.
     *
     * @see {@link NumberUtility.isNumber}
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is number}
     *
     * @throws {PrimitiveTypeError} When `input` is not a number.
     *
     * @public
     */
    public static assertNumber(input: unknown, message?: string): asserts input is number {
        if (!NumberUtility.isNumber(input)) {
            throwError(PrimitiveTypeError, 'Expected a number.', message);
        }
    }

    /**
     * Is `input` a finite number?
     *
     * @see {@link NumberUtility.assertNumber}
     *
     * @param {number} input
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a number.
     *
     * @public
     */
    public static isFinite(input: number): boolean {
        NumberUtility.assertNumber(input);
        return Number.isFinite(input);
    }

    /**
     * Asserts that `input` is a finite number.
     *
     * @see {@link NumberUtility.isFinite}
     *
     * @param {number} input
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not a number.
     * @throws {ValueRangeError} When `input` is not a finite number.
     *
     * @public
     */
    public static assertFinite(input: number, message?: string): void {
        if (!NumberUtility.isFinite(input)) {
            throwError(ValueRangeError, 'Expected a finite number.', message);
        }
    }

    /**
     * Is `input` a number within the safe integer range?
     *
     * @remarks To be within the safe integer range, a value must be a finite number in the range [{@link Number.MIN_SAFE_INTEGER}, {@link Number.MAX_SAFE_INTEGER}].
     *
     * @see {@link NumberUtility.isFinite}
     *
     * @param {number} input
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a number.
     *
     * @public
     */
    public static isSafe(input: number): boolean {
        if (NumberUtility.isFinite(input)) {
            return (input >= Number.MIN_SAFE_INTEGER) && (input <= Number.MAX_SAFE_INTEGER);
        }

        return false;
    }

    /**
     * Asserts that `input` is a number within the safe integer range.
     *
     * @see {@link NumberUtility.isSafe}
     *
     * @param {number} input
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not a number.
     * @throws {ValueRangeError} When `input` is not in the range [{@link Number.MIN_SAFE_INTEGER}, {@link Number.MAX_SAFE_INTEGER}].
     *
     * @public
     */
    public static assertSafe(input: number, message?: string): void {
        if (!NumberUtility.isSafe(input)) {
            throwError(ValueRangeError, 'Expected a finite number in the range [MIN_SAFE_INTEGER, MAX_SAFE_INTEGER].', message);
        }
    }

    /**
     * Is `input` an integer within the safe integer range?
     *
     * @see {@link NumberUtility.isSafe}
     *
     * @param {number} input
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a number.
     *
     * @public
     */
    public static isSafeInteger(input: number): boolean {
        return NumberUtility.isSafe(input) && Number.isInteger(input);
    }

    /**
     * Asserts that `input` is an integer within the safe integer range.
     *
     * @see {@link NumberUtility.isSafeInteger}
     *
     * @param {number} input
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not a number.
     * @throws {ValueRangeError} When `input` is not an integer in the range [{@link Number.MIN_SAFE_INTEGER}, {@link Number.MAX_SAFE_INTEGER}].
     *
     * @public
     */
    public static assertSafeInteger(input: number, message?: string): void {
        if (!NumberUtility.isSafeInteger(input)) {
            throwError(ValueRangeError, 'Expected an integer in the range [MIN_SAFE_INTEGER, MAX_SAFE_INTEGER].', message);
        }
    }

    /**
     * Is `input` a positive number within the safe integer range?
     *
     * @see {@link BooleanUtility.assertBoolean}
     * @see {@link NumberUtility.isSafe}
     *
     * @param {number} input
     * @param {boolean} [zeroInclusive] - `true` if zero (0) should return `true`; `false` if zero (0) should return `false`.
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `zeroInclusive` is not a boolean.
     * @throws {PrimitiveTypeError} When `input` is not a number.
     *
     * @public
     */
    public static isPositive(input: number, zeroInclusive: boolean = false): boolean {
        BooleanUtility.assertBoolean(zeroInclusive);

        if (NumberUtility.isSafe(input)) {
            if (zeroInclusive) {
                return input >= 0;
            }

            return input > 0;
        }

        return false;
    }

    /**
     * Asserts that `input` is a positive number within the safe integer range.
     *
     * @see {@link NumberUtility.isPositive}
     *
     * @param {number} input
     * @param {boolean} [zeroInclusive] - `true` if zero (0) should return `true`; `false` if zero (0) should return `false`.
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `zeroInclusive` is not a boolean.
     * @throws {PrimitiveTypeError} When `input` is not a number.
     * @throws {ValueRangeError} When `input` is not a positive number less than or equal to {@link Number.MAX_SAFE_INTEGER} or zero when `zeroInclusive` is `true`.
     *
     * @public
     */
    public static assertPositive(input: number, zeroInclusive: boolean = false, message?: string): void {
        if (!NumberUtility.isPositive(input, zeroInclusive)) {
            let rangeCharacter: '[' | '(' = '(';
            if (zeroInclusive) rangeCharacter = '[';
            throwError(ValueRangeError, `Expected a number in the range ${rangeCharacter}0, MAX_SAFE_INTEGER].`, message);
        }
    }

    /**
     * Is `input` a positive integer within the safe integer range?
     *
     * @see {@link NumberUtility.isPositive}
     *
     * @param {number} input
     * @param {boolean} [zeroInclusive] - `true` if zero (0) should return `true`; `false` if zero (0) should return `false`.
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `zeroInclusive` is not a boolean.
     * @throws {PrimitiveTypeError} When `input` is not a number.
     *
     * @public
     */
    public static isPositiveInteger(input: number, zeroInclusive: boolean = false): boolean {
        return NumberUtility.isPositive(input, zeroInclusive) && Number.isInteger(input);
    }

    /**
     * Asserts that `input` is a positive integer within the safe integer range.
     *
     * @see {@link NumberUtility.isPositiveInteger}
     *
     * @param {number} input
     * @param {boolean} [zeroInclusive] - `true` if zero (0) should return `true`; `false` if zero (0) should return `false`.
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `zeroInclusive` is not a boolean.
     * @throws {PrimitiveTypeError} When `input` is not a number.
     * @throws {ValueRangeError} When `input` is not a positive integer less than or equal to {@link Number.MAX_SAFE_INTEGER} or zero when `zeroInclusive` is `true`.
     *
     * @public
     */
    public static assertPositiveInteger(input: number, zeroInclusive: boolean = false, message?: string): void {
        if (!NumberUtility.isPositiveInteger(input, zeroInclusive)) {
            let rangeCharacter: '[' | '(' = '(';
            if (zeroInclusive) rangeCharacter = '[';
            throwError(ValueRangeError, `Expected an integer in the range ${rangeCharacter}0, MAX_SAFE_INTEGER].`, message);
        }
    }

    /**
     * Is `a` greater than `b`?
     *
     * @see {@link NumberUtility.assertSafe}
     *
     * @param {number} a - The value that must be the greater of the two.
     * @param {number} b - The value that must be the lesser of the two.
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `a` is not a number.
     * @throws {ValueRangeError} When `a` is not in the range [{@link Number.MIN_SAFE_INTEGER}, {@link Number.MAX_SAFE_INTEGER}].
     * @throws {PrimitiveTypeError} When `b` is not a number.
     * @throws {ValueRangeError} When `b` is not in the range [{@link Number.MIN_SAFE_INTEGER}, {@link Number.MAX_SAFE_INTEGER}].
     *
     * @public
     */
    public static isGT(a: number, b: number): boolean {
        NumberUtility.assertSafe(a);
        NumberUtility.assertSafe(b);
        return a > b;
    }

    /**
     * Asserts that `a` is greater than `b`.
     *
     * @see {@link NumberUtility.isGT}
     *
     * @param {number} a - The value that must be the greater of the two.
     * @param {number} b - The value that must be the lesser of the two.
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `a` is not a number.
     * @throws {ValueRangeError} When `a` is not in the range [{@link Number.MIN_SAFE_INTEGER}, {@link Number.MAX_SAFE_INTEGER}].
     * @throws {PrimitiveTypeError} When `b` is not a number.
     * @throws {ValueRangeError} When `b` is not in the range [{@link Number.MIN_SAFE_INTEGER}, {@link Number.MAX_SAFE_INTEGER}].
     * @throws {ValueRangeError} When `a` is not greater than `b`.
     *
     * @public
     */
    public static assertGT(a: number, b: number, message?: string): void {
        if (!NumberUtility.isGT(a, b)) {
            throwError(ValueRangeError, 'Expected the first number to be greater than the second number.', message);
        }
    }

    /**
     * Is `a` greater than or equal to `b`?
     *
     * @see {@link NumberUtility.assertSafe}
     *
     * @param {number} a - The value that must be the greater of the two.
     * @param {number} b - The value that must be the lesser of the two.
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `a` is not a number.
     * @throws {ValueRangeError} When `a` is not in the range [{@link Number.MIN_SAFE_INTEGER}, {@link Number.MAX_SAFE_INTEGER}].
     * @throws {PrimitiveTypeError} When `b` is not a number.
     * @throws {ValueRangeError} When `b` is not in the range [{@link Number.MIN_SAFE_INTEGER}, {@link Number.MAX_SAFE_INTEGER}].
     *
     * @public
     */
    public static isGTE(a: number, b: number): boolean {
        NumberUtility.assertSafe(a);
        NumberUtility.assertSafe(b);
        return a >= b;
    }

    /**
     * Asserts that `a` is greater than or equal to `b`.
     *
     * @see {@link NumberUtility.isGTE}
     *
     * @param {number} a - The value that must be the greater of the two.
     * @param {number} b - The value that must be the lesser of the two.
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `a` is not a number.
     * @throws {ValueRangeError} When `a` is not in the range [{@link Number.MIN_SAFE_INTEGER}, {@link Number.MAX_SAFE_INTEGER}].
     * @throws {PrimitiveTypeError} When `b` is not a number.
     * @throws {ValueRangeError} When `b` is not in the range [{@link Number.MIN_SAFE_INTEGER}, {@link Number.MAX_SAFE_INTEGER}].
     * @throws {ValueRangeError} When `a` is not greater than or equal to `b`.
     *
     * @public
     */
    public static assertGTE(a: number, b: number, message?: string): void {
        if (!NumberUtility.isGTE(a, b)) {
            throwError(ValueRangeError, 'Expected the first number to be greater than or equal to the second number.', message);
        }
    }

    /**
     * Is `a` less than `b`?
     *
     * @see {@link NumberUtility.assertSafe}
     *
     * @param {number} a - The value that must be the lesser of the two.
     * @param {number} b - The value that must be the greater of the two.
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `a` is not a number.
     * @throws {ValueRangeError} When `a` is not in the range [{@link Number.MIN_SAFE_INTEGER}, {@link Number.MAX_SAFE_INTEGER}].
     * @throws {PrimitiveTypeError} When `b` is not a number.
     * @throws {ValueRangeError} When `b` is not in the range [{@link Number.MIN_SAFE_INTEGER}, {@link Number.MAX_SAFE_INTEGER}].
     *
     * @public
     */
    public static isLT(a: number, b: number): boolean {
        NumberUtility.assertSafe(a);
        NumberUtility.assertSafe(b);
        return a < b;
    }

    /**
     * Asserts that `a` is less than `b`.
     *
     * @see {@link NumberUtility.isLT}
     *
     * @param {number} a - The value that must be the lesser of the two.
     * @param {number} b - The value that must be the greater of the two.
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `a` is not a number.
     * @throws {ValueRangeError} When `a` is not in the range [{@link Number.MIN_SAFE_INTEGER}, {@link Number.MAX_SAFE_INTEGER}].
     * @throws {PrimitiveTypeError} When `b` is not a number.
     * @throws {ValueRangeError} When `b` is not in the range [{@link Number.MIN_SAFE_INTEGER}, {@link Number.MAX_SAFE_INTEGER}].
     * @throws {ValueRangeError} When `a` is not less than `b`.
     *
     * @public
     */
    public static assertLT(a: number, b: number, message?: string): void {
        if (!NumberUtility.isLT(a, b)) {
            throwError(ValueRangeError, 'Expected the first number to be less than the second number.', message);
        }
    }

    /**
     * Is `a` less than or equal to `b`?
     *
     * @see {@link NumberUtility.assertSafe}
     *
     * @param {number} a - The value that must be the lesser of the two.
     * @param {number} b - The value that must be the greater of the two.
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `a` is not a number.
     * @throws {ValueRangeError} When `a` is not in the range [{@link Number.MIN_SAFE_INTEGER}, {@link Number.MAX_SAFE_INTEGER}].
     * @throws {PrimitiveTypeError} When `b` is not a number.
     * @throws {ValueRangeError} When `b` is not in the range [{@link Number.MIN_SAFE_INTEGER}, {@link Number.MAX_SAFE_INTEGER}].
     *
     * @public
     */
    public static isLTE(a: number, b: number): boolean {
        NumberUtility.assertSafe(a);
        NumberUtility.assertSafe(b);
        return a <= b;
    }

    /**
     * Asserts that `a` is less than or equal to `b`.
     *
     * @see {@link NumberUtility.isLTE}
     *
     * @param {number} a - The value that must be the lesser of the two.
     * @param {number} b - The value that must be the greater of the two.
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `a` is not a number.
     * @throws {ValueRangeError} When `a` is not in the range [{@link Number.MIN_SAFE_INTEGER}, {@link Number.MAX_SAFE_INTEGER}].
     * @throws {PrimitiveTypeError} When `b` is not a number.
     * @throws {ValueRangeError} When `b` is not in the range [{@link Number.MIN_SAFE_INTEGER}, {@link Number.MAX_SAFE_INTEGER}].
     * @throws {ValueRangeError} When `a` is not less than or equal to `b`.
     *
     * @public
     */
    public static assertLTE(a: number, b: number, message?: string): void {
        if (!NumberUtility.isLTE(a, b)) {
            throwError(ValueRangeError, 'Expected the first number to be less than or equal to the second number.', message);
        }
    }
}

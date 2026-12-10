/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Slug } from '@blwatkins/base-schemas';
import { UnsupportedTypeError, ValueRangeError, throwError } from '@blwatkins/utils';

/**
 * A map of {@link Slug} strings to {@link ValueType} values.
 *
 * @template SlugType
 * @template ValueType
 */
export abstract class SlugMap<SlugType extends Slug, ValueType> extends Map<SlugType, ValueType> {
    /**
     * Is `input` an accepted input for {@link SlugMap}?
     *
     * @param {unknown} input
     *
     * @returns {input is string}
     *
     * @protected
     */
    protected abstract isAcceptedInput(input: unknown): input is string;

    /**
     * Builds a key from `input`.
     *
     * @param {string | ValueType} input
     *
     * @returns {SlugType}
     *
     * @protected
     */
    protected abstract buildKey(input: string | ValueType): SlugType;

    /**
     * Asserts that `input` is a well-formed {@link ValueType}.
     *
     * @param {unknown} input
     *
     * @returns {asserts input is ValueType}
     *
     * @throws {Error} When `input` is not a well-formed {@link ValueType}.
     *
     * @protected
     */
    protected abstract assertValueType(input: unknown): asserts input is ValueType;

    /**
     * Deletes the value associated with the key built from `input`, if it exists.
     *
     * @param {string} input
     *
     * @returns {boolean}
     *
     * @public
     * @override
     */
    public override delete(input: string): boolean {
        if (!this.isAcceptedInput(input)) {
            return false;
        }

        return super.delete(this.buildKey(input));
    }

    /**
     * Gets the value associated with the key built from `input`, if it exists.
     *
     * @param {string} input
     *
     * @returns {ValueType | undefined}
     *
     * @public
     * @override
     */
    public override get(input: string): ValueType | undefined {
        if (!this.isAcceptedInput(input)) {
            return undefined;
        }

        return super.get(this.buildKey(input));
    }

    /**
     * Is there a value associated with the key built from `input`?
     *
     * @param {string} input
     *
     * @returns {boolean}
     *
     * @public
     * @override
     */
    public override has(input: string): boolean {
        if (!this.isAcceptedInput(input)) {
            return false;
        }

        return super.has(this.buildKey(input));
    }

    /**
     * Sets the value associated with the key built from `input`.
     *
     * @see {@link SlugMap.assertValueType}
     *
     * @param {string} input
     * @param {ValueType} value
     *
     * @returns {this}
     *
     * @throws {Error} When `value` is not a well-formed {@link ValueType}.
     *
     * @public
     * @override
     */
    public override set(input: string, value: ValueType): this {
        if (!this.isAcceptedInput(input)) {
            throwError(UnsupportedTypeError, 'input must be well-formed.');
        }

        this.assertValueType(value);

        const key: SlugType = this.buildKey(input);
        const valueKey: SlugType = this.buildKey(value);

        if (key !== valueKey) {
            throwError(ValueRangeError, 'Keys built from input and value must match.');
        }

        return super.set(key, value);
    }
}

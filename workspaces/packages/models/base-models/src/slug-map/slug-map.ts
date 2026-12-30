/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import {
    ArrayUtility,
    FunctionUtility,
    SlugUtility,
    UnsupportedTypeError,
    ValueRangeError,
    throwError
} from '@blwatkins/utils';

/**
 * A map of slug strings to {@link ValueType} values.
 *
 * @template ValueType
 *
 * @abstract
 */
export abstract class SlugMap<ValueType> extends Map<string, ValueType> {
    /**
     * Asserts that `value` is a well-formed {@link ValueType}.
     *
     * @param {unknown} value
     *
     * @returns {asserts value is ValueType}
     *
     * @throws {Error} When `value` is not a well-formed {@link ValueType}.
     *
     * @protected
     * @abstract
     */
    protected abstract assertValue(value: unknown): asserts value is ValueType;

    /**
     * Builds a key from `input`.
     *
     * @remarks Never throws for an input that {@link SlugMap.isAcceptedInput} accepts.
     *
     * @param {string} input
     *
     * @returns {string}
     *
     * @protected
     * @abstract
     */
    protected abstract buildKey(input: string): string;

    /**
     * Builds a key from `value`.
     *
     * @param {ValueType} value
     *
     * @returns {string}
     *
     * @protected
     * @abstract
     */
    protected abstract buildValueKey(value: ValueType): string;

    /**
     * Is `input` an accepted input for {@link SlugMap}?
     *
     * @remarks Returns `true` only when {@link SlugMap.buildKey} can build a key from `input`.
     *
     * @param {string} input
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     *
     * @protected
     * @abstract
     */
    protected abstract isAcceptedInput(input: string): boolean;

    /**
     * Builds a {@link SlugMap} from `elements`.
     *
     * @see {@link FunctionUtility.assertFunction}
     * @see {@link ArrayUtility.assertDenseArray}
     * @see {@link SlugMap.add}
     *
     * @template MType
     * @template SType
     * @template VType
     *
     * @param {VType[]} elements
     * @param {new () => MType} MapType
     *
     * @returns {MType}
     *
     * @throws {PrimitiveTypeError} When `MapType` is not a function.
     * @throws {PrimitiveTypeError} When `elements` is not an array.
     * @throws {ArrayFormatError} When `elements` is not a dense array.
     * @throws {Error} When any element of `elements` is not a well-formed {@link VType}.
     * @throws {ValueRangeError} When two elements of `elements` build the same key.
     *
     * @protected
     */
    protected static build<MType extends SlugMap<VType>, VType>(elements: VType[], MapType: new () => MType): MType {
        FunctionUtility.assertFunction(MapType, 'MapType must be a function.');
        ArrayUtility.assertDenseArray(elements, 'elements must be a dense array.');
        const map: MType = new MapType();

        for (const element of elements) {
            const success: boolean = map.add(element);

            if (!success) {
                throwError(ValueRangeError, 'elements must not contain duplicate keys.');
            }
        }

        return map;
    }

    /**
     * Deletes the value associated with the key built from `input`, if it exists.
     *
     * @see {@link SlugMap.isAcceptedInput}
     *
     * @param {string} input
     *
     * @returns {boolean} `true` if the value exists and was deleted, `false` otherwise.
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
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
     * @see {@link SlugMap.isAcceptedInput}
     *
     * @param {string} input
     *
     * @returns {ValueType | undefined}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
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
     * @see {@link SlugMap.isAcceptedInput}
     *
     * @param {string} input
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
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
     * @see {@link SlugMap.isAcceptedInput}
     * @see {@link SlugMap.assertValue}
     * @see {@link SlugMap.buildKey}
     * @see {@link SlugMap.buildValueKey}
     * @see {@link SlugUtility.assertSlug}
     *
     * @param {string} input
     * @param {ValueType} value
     *
     * @returns {this}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {UnsupportedTypeError} When `input` is not an accepted input.
     * @throws {Error} When `value` is not a well-formed {@link ValueType}.
     * @throws {StringFormatError} When `input` does not build a well-formed slug.
     * @throws {StringFormatError} When `value` does not build a well-formed slug.
     * @throws {ValueRangeError} When the keys built from `input` and `value` do not match.
     *
     * @public
     * @override
     */
    public override set(input: string, value: ValueType): this {
        if (!this.isAcceptedInput(input)) {
            throwError(UnsupportedTypeError, 'input must be an accepted input.');
        }

        this.assertValue(value);
        const key: string = this.buildKey(input);
        const valueKey: string = this.buildValueKey(value);
        SlugUtility.assertSlug(key);
        SlugUtility.assertSlug(valueKey);

        if (key !== valueKey) {
            throwError(ValueRangeError, 'input and value must build matching keys.');
        }

        return super.set(key, value);
    }

    /**
     * Adds `value` to the map, only if the key built from `value` does not exist in the map.
     *
     * @see {@link SlugMap.assertValue}
     * @see {@link SlugMap.setIfAbsent}
     *
     * @param {ValueType} value
     *
     * @returns {boolean} `true` if the value was added, `false` otherwise.
     *
     * @throws {Error} When `value` is not a well-formed {@link ValueType}.
     * @throws {StringFormatError} When `value` does not build a well-formed slug.
     *
     * @public
     */
    public add(value: ValueType): boolean {
        this.assertValue(value);
        return this.setIfAbsent(this.buildValueKey(value), value);
    }

    /**
     * Sets the value associated with the key built from `input` only if the key does not exist in the map.
     *
     * @see {@link SlugMap.set}
     *
     * @param {string} input
     * @param {ValueType} value
     *
     * @returns {boolean} `true` if the value was added, `false` otherwise.
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {UnsupportedTypeError} When `input` is not an accepted input.
     * @throws {Error} When `value` is not a well-formed {@link ValueType}.
     * @throws {StringFormatError} When `input` does not build a well-formed slug.
     * @throws {StringFormatError} When `value` does not build a well-formed slug.
     * @throws {ValueRangeError} When the keys built from `input` and `value` do not match.
     *
     * @public
     */
    public setIfAbsent(input: string, value: ValueType): boolean {
        if (this.has(input)) {
            return false;
        }

        this.set(input, value);
        return true;
    }
}

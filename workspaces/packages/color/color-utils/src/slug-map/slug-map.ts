/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Slug } from '@blwatkins/base-schemas';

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
     * @param {string} input
     *
     * @returns {SlugType}
     *
     * @protected
     */
    protected abstract buildKey(input: string): SlugType;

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
}

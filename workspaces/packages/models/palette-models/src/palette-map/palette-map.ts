/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { NameUtility, SlugUtility, Slug } from '@blwatkins/base-schemas';
import { Palette, PaletteUtility } from '@blwatkins/palette-schemas';
import { UnsupportedTypeError, ValueRangeError, throwError } from '@blwatkins/utils';

/**
 * Accepted key types for {@link PaletteMap}.
 * A {@link Name} or a {@link Slug}.
 */
export type PaletteMapInput = string;

/**
 * Map of {@link Slug} strings to {@link Palette} objects.
 */
export class PaletteMap extends Map<Slug, Palette> {
    /**
     * Adds or replaces the {@link Palette} stored for `input`.
     *
     * @see {@link PaletteUtility.assertPalette}
     *
     * @param {PaletteMapInput} input
     * @param {Palette} value
     *
     * @returns {this}
     *
     * @throws {UnsupportedTypeError} When `input` is not a well-formed {@link PaletteMapInput}.
     * @throws {SchemaTypeError} When `value` is not a well-formed {@link Palette}.
     * @throws {ValueRangeError} When `input` and `value.name` do not produce equivalent {@link Slug} strings.
     *
     * @public
     * @override
     */
    public override set(input: PaletteMapInput, value: Palette): this {
        if (!PaletteMap.#isAcceptedInput(input)) {
            throwError(UnsupportedTypeError, 'input must be a well-formed PaletteMapInput.');
        }

        PaletteUtility.assertPalette(value, 'value must be a well-formed Palette.');

        const key: Slug = PaletteMap.#buildKey(input);
        const valueSlug: Slug = SlugUtility.buildSlug(value.name);

        if (key !== valueSlug) {
            throwError(ValueRangeError, 'input and value.name must produce equivalent Slug strings.');
        }

        return super.set(key, value);
    }

    /**
     * Is `input` an accepted input for {@link PaletteMap}?
     *
     * @see {@link SlugUtility.isSlug}
     * @see {@link NameUtility.isName}
     *
     * @param {unknown} input
     *
     * @returns {input is PaletteMapInput}
     *
     * @private
     */
    static #isAcceptedInput(input: unknown): input is PaletteMapInput {
        return SlugUtility.isSlug(input) || NameUtility.isName(input);
    }

    /**
     * Builds a key from `input`.
     *
     * @see {@link NameUtility.assertName}
     *
     * @param {PaletteMapInput} input
     *
     * @returns {Slug}
     *
     * @throws {PrimitiveTypeError} When `input` is not a well-formed {@link Name} or a well-formed {@link Slug}.
     *
     * @private
     */
    static #buildKey(input: PaletteMapInput): Slug {
        if (SlugUtility.isSlug(input)) {
            return input;
        }

        NameUtility.assertName(input, 'input must be a well-formed Name.');
        return SlugUtility.buildSlug(input);
    }
}

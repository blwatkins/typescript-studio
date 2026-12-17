/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { SlugMap } from '@blwatkins/base-models';
import { SlugUtility, SluggableUtility, Slug } from '@blwatkins/base-schemas';
import { PaletteUtility, Palette } from '@blwatkins/palette-schemas';

/**
 * Map of {@link Slug} strings to {@link Palette} objects.
 */
export class PaletteMap extends SlugMap<Slug, Palette> {
    /**
     * Asserts that `value` is a well-formed {@link Palette}.
     *
     * @see {@link PaletteUtility.assertPalette}
     *
     * @param {unknown} value
     *
     * @returns {asserts value is Palette}
     *
     * @throws {SchemaTypeError} When `value` is not a well-formed {@link Palette}.
     *
     * @protected
     * @override
     */
    protected override assertValue(value: unknown): asserts value is Palette {
        PaletteUtility.assertPalette(value, 'value must be a well-formed Palette.');
    }

    /**
     * Builds a key from `input`.
     *
     * @see {@link SluggableUtility.assertSluggable}
     *
     * @param {string} input
     *
     * @returns {Slug}
     *
     * @throws {SchemaTypeError} When `input` is not a well-formed {@link Sluggable} or a well-formed {@link Slug}.
     *
     * @protected
     * @override
     */
    protected override buildKey(input: string): Slug {
        if (SlugUtility.isSlug(input)) {
            return input;
        }

        SluggableUtility.assertSluggable(input, 'input must be a well-formed Sluggable.');
        return SlugUtility.buildSlug(input);
    }

    /**
     * Builds a key from `value`.
     *
     * @param {Palette} value
     *
     * @returns {Slug}
     *
     * @protected
     * @override
     */
    protected override buildValueKey(value: Palette): Slug {
        return SlugUtility.buildSlug(value.name);
    }

    /**
     * Is `input` an accepted input for {@link PaletteMap}?
     *
     * @remarks Returns `true` only when {@link PaletteMap.buildKey} can build a key from `input`.
     *
     * @see {@link SluggableUtility.isSluggable}
     *
     * @param {unknown} input
     *
     * @returns {input is string}
     *
     * @protected
     * @override
     */
    protected override isAcceptedInput(input: unknown): input is string {
        return SluggableUtility.isSluggable(input);
    }

    /**
     * Builds a {@link PaletteMap} from `elements`.
     *
     * @see {@link SlugMap.build}
     *
     * @param {Palette[]} elements
     *
     * @returns {PaletteMap}
     *
     * @throws {PrimitiveTypeError} When `elements` is not a dense array.
     * @throws {SchemaTypeError} When any element of `elements` is not a well-formed {@link Palette}.
     * @throws {ValueRangeError} When two elements of `elements` build the same key.
     *
     * @public
     */
    public static buildFrom(elements: Palette[]): PaletteMap {
        return SlugMap.build(elements, PaletteMap);
    }
}

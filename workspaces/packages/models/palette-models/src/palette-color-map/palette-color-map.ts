/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { SlugMap } from '@blwatkins/base-models';
import { PaletteColorUtility, PaletteColor } from '@blwatkins/palette-schemas';
import { HexColorUtility, SlugUtility, StringUtility } from '@blwatkins/utils';

/**
 * Map of RGB color slug strings to {@link PaletteColor} objects.
 */
export class PaletteColorMap extends SlugMap<PaletteColor> {
    /**
     * Asserts that `value` is a well-formed {@link PaletteColor}.
     *
     * @see {@link PaletteColorUtility.assertPaletteColor}
     *
     * @param {unknown} value
     *
     * @returns {asserts value is PaletteColor}
     *
     * @throws {SchemaTypeError} When `value` is not a well-formed {@link PaletteColor}.
     *
     * @protected
     * @override
     */
    protected override assertValue(value: unknown): asserts value is PaletteColor {
        PaletteColorUtility.assertPaletteColor(value, 'value must be a well-formed PaletteColor.');
    }

    /**
     * Builds a key from `input`.
     *
     * @see {@link StringUtility.assertString}
     * @see {@link HexColorUtility.assertHexColorRGB}
     *
     * @param {string} input
     *
     * @returns {string}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {StringFormatError} When `input` is not a well-formed RGB hex color or a well-formed RGB color slug.
     *
     * @protected
     * @override
     */
    protected override buildKey(input: string): string {
        StringUtility.assertString(input, 'input must be a string.');

        if (HexColorUtility.isRGBSlug(input)) {
            return input;
        }

        HexColorUtility.assertHexColorRGB(input, 'input must be a well-formed RGB hex color.');
        return SlugUtility.toSlug(input);
    }

    /**
     * Builds a key from `value`.
     *
     * @see {@link PaletteColorUtility.assertPaletteColor}
     *
     * @param {PaletteColor} value
     *
     * @returns {string}
     *
     * @throws {SchemaTypeError} When `value` is not a well-formed {@link PaletteColor}.
     *
     * @protected
     * @override
     */
    protected override buildValueKey(value: PaletteColor): string {
        PaletteColorUtility.assertPaletteColor(value);
        return SlugUtility.toSlug(value.hex);
    }

    /**
     * Is `input` an accepted input for {@link PaletteColorMap}?
     *
     * @remarks Returns `true` only when {@link PaletteColorMap.buildKey} can build a key from `input`.
     *
     * @see {@link StringUtility.assertString}
     * @see {@link HexColorUtility.isHexColorRGB}
     * @see {@link HexColorUtility.isRGBSlug}
     *
     * @param {string} input
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     *
     * @protected
     * @override
     */
    protected override isAcceptedInput(input: string): boolean {
        StringUtility.assertString(input);
        return HexColorUtility.isHexColorRGB(input) || HexColorUtility.isRGBSlug(input);
    }

    /**
     * Builds a {@link PaletteColorMap} from `elements`.
     *
     * @see {@link SlugMap.build}
     *
     * @param {PaletteColor[]} elements
     *
     * @returns {PaletteColorMap}
     *
     * @throws {PrimitiveTypeError} When `elements` is not a dense array.
     * @throws {SchemaTypeError} When any element of `elements` is not a well-formed {@link PaletteColor}.
     * @throws {ValueRangeError} When two elements of `elements` build the same key.
     *
     * @public
     */
    public static buildFrom(elements: PaletteColor[]): PaletteColorMap {
        return SlugMap.build(elements, PaletteColorMap);
    }
}

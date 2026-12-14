/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { SlugMap } from '@blwatkins/base-models';
import { PaletteColorUtility, PaletteColor, PaletteColorSlug } from '@blwatkins/palette-schemas';
import { HexColorUtility } from '@blwatkins/utils';

/**
 * Map of {@link PaletteColorSlug} strings to {@link PaletteColor} objects.
 */
export class PaletteColorMap extends SlugMap<PaletteColorSlug, PaletteColor> {
    /**
     * Adds `value` to this {@link PaletteColorMap}.
     *
     * @see {@link PaletteColorMap.assertValue}
     *
     * @param {PaletteColor} value
     *
     * @returns {boolean} `true` if the value was added, `false` otherwise.
     *
     * @throws {SchemaTypeError} When `value` is not a well-formed {@link PaletteColor}.
     *
     * @public
     * @override
     */
    public override add(value: PaletteColor): boolean {
        this.assertValue(value);
        return this.setIfAbsent(value.hex, value);
    }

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
     * @see {@link HexColorUtility.assertHexColorRGB}
     *
     * @param {string} input
     *
     * @returns {PaletteColorSlug}
     *
     * @throws {PrimitiveTypeError} When `input` is not a well-formed {@link HexColorRGB} or a well-formed {@link PaletteColorSlug}.
     *
     * @protected
     * @override
     */
    protected override buildKey(input: string): PaletteColorSlug {
        if (PaletteColorUtility.isPaletteColorSlug(input)) {
            return input;
        }

        HexColorUtility.assertHexColorRGB(input, 'input must be a well-formed HexColorRGB.');
        return PaletteColorUtility.buildSlug(input);
    }

    /**
     * Builds a key from `value`.
     *
     * @param {PaletteColor} value
     *
     * @returns {PaletteColorSlug}
     *
     * @protected
     * @override
     */
    protected override buildValueKey(value: PaletteColor): PaletteColorSlug {
        return PaletteColorUtility.buildSlug(value.hex);
    }

    /**
     * Is `input` an accepted input for {@link PaletteColorMap}?
     *
     * @remarks Returns `true` only when {@link PaletteColorMap.buildKey} can build a key from `input`.
     *
     * @see {@link HexColorUtility.isHexColorRGB}
     * @see {@link PaletteColorUtility.isPaletteColorSlug}
     *
     * @param {unknown} input
     *
     * @returns {input is string}
     *
     * @protected
     * @override
     */
    protected override isAcceptedInput(input: unknown): input is string {
        return HexColorUtility.isHexColorRGB(input) || PaletteColorUtility.isPaletteColorSlug(input);
    }

    /**
     * Builds a {@link PaletteColorMap} from `elements`.
     *
     * @see {@link SlugMap.build}
     * @see {@link PaletteColorMap.add}
     *
     * @param {Iterable<PaletteColor>} elements
     *
     * @returns {PaletteColorMap}
     *
     * @throws {SchemaTypeError} When any element of `elements` is not a well-formed {@link PaletteColor}.
     * @throws {ValueRangeError} When two elements of `elements` build the same key.
     */
    public static buildFrom(elements: Iterable<PaletteColor>): PaletteColorMap {
        return SlugMap.build(elements, PaletteColorMap);
    }
}

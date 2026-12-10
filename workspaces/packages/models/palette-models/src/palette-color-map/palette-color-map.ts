/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColorUtility, PaletteColor, PaletteColorSlug } from '@blwatkins/palette-schemas';
import { HexColorUtility, UnsupportedTypeError, ValueRangeError, throwError } from '@blwatkins/utils';

/**
 * Accepted key inputs for {@link PaletteColorMap}.
 * A {@link HexColorRGB} or a {@link PaletteColorSlug}.
 */
export type PaletteColorMapInput = string;

/**
 * Map of {@link PaletteColorSlug} strings to {@link PaletteColor} objects.
 */
export class PaletteColorMap extends Map<PaletteColorSlug, PaletteColor> {
    /**
     * Removes the {@link PaletteColor} stored for `input`, if it exists.
     *
     * @param {PaletteColorMapInput} input
     *
     * @returns {boolean}
     *
     * @public
     * @override
     */
    public override delete(input: PaletteColorMapInput): boolean {
        if (!PaletteColorMap.#isAcceptedInput(input)) {
            return false;
        }

        return super.delete(PaletteColorMap.#buildKey(input));
    }

    /**
     * Gets the {@link PaletteColor} stored for `input`, if it exists.
     *
     * @param {PaletteColorMapInput} input
     *
     * @returns {PaletteColor | undefined} The {@link PaletteColor} stored for `input`, or `undefined` if it does not exist.
     *
     * @public
     * @override
     */
    public override get(input: PaletteColorMapInput): PaletteColor | undefined {
        if (!PaletteColorMap.#isAcceptedInput(input)) {
            return undefined;
        }

        return super.get(PaletteColorMap.#buildKey(input));
    }

    /**
     * Is there a {@link PaletteColor} stored for `input`?
     *
     * @param {PaletteColorMapInput} input
     *
     * @returns {boolean}
     *
     * @public
     * @override
     */
    public override has(input: PaletteColorMapInput): boolean {
        if (!PaletteColorMap.#isAcceptedInput(input)) {
            return false;
        }

        return super.has(PaletteColorMap.#buildKey(input));
    }

    /**
     * Adds or replaces the {@link PaletteColor} stored for `input`.
     *
     * @see {@link PaletteColorUtility.assertPaletteColor}
     *
     * @param {PaletteColorMapInput} input
     * @param {PaletteColor} value
     *
     * @returns {this}
     *
     * @throws {UnsupportedTypeError} When `input` is not a well-formed {@link PaletteColorMapInput}.
     * @throws {SchemaTypeError} When `value` is not a well-formed {@link PaletteColor}.
     * @throws {ValueRangeError} When `input` and `value.hex` do not produce equivalent {@link Slug} strings.
     *
     * @public
     * @override
     */
    public override set(input: PaletteColorMapInput, value: PaletteColor): this {
        if (!PaletteColorMap.#isAcceptedInput(input)) {
            throwError(UnsupportedTypeError, 'input must be a well-formed PaletteColorMapInput.');
        }

        PaletteColorUtility.assertPaletteColor(value, 'value must be a well-formed PaletteColor.');

        const key: PaletteColorSlug = PaletteColorMap.#buildKey(input);
        const valueSlug: PaletteColorSlug = PaletteColorUtility.buildSlug(value.hex);

        if (key !== valueSlug) {
            throwError(ValueRangeError, 'input and value.hex must produce equivalent Slug strings.');
        }

        return super.set(key, value);
    }

    /**
     * Adds or replaces `color`, stored under its {@link PaletteColorSlug}.
     *
     * @see {@link PaletteColorUtility.assertPaletteColor}
     *
     * @param {PaletteColor} color
     *
     * @returns {this}
     *
     * @throws {SchemaTypeError} When `color` is not a well-formed {@link PaletteColor}.
     *
     * @public
     */
    public add(color: PaletteColor): this {
        PaletteColorUtility.assertPaletteColor(color, 'color must be a well-formed PaletteColor.');
        return this.set(color.hex, color);
    }

    /**
     * Is `input` an accepted input for {@link PaletteColorMap}?
     *
     * @see {@link HexColorUtility.isHexColorRGB}
     * @see {@link PaletteColorUtility.isPaletteColorSlug}
     *
     * @param {unknown} input
     *
     * @returns {input is PaletteColorMapInput}
     *
     * @private
     */
    static #isAcceptedInput(input: unknown): input is PaletteColorMapInput {
        return HexColorUtility.isHexColorRGB(input) || PaletteColorUtility.isPaletteColorSlug(input);
    }

    /**
     * Builds a key from `input`.
     *
     * @see {@link HexColorUtility.assertHexColorRGB}
     *
     * @param {PaletteColorMapInput} input
     *
     * @returns {PaletteColorSlug}
     *
     * @throws {PrimitiveTypeError} When `input` is not a well-formed {@link HexColorRGB} or a well-formed {@link PaletteColorSlug}.
     *
     * @private
     */
    static #buildKey(input: PaletteColorMapInput): PaletteColorSlug {
        if (PaletteColorUtility.isPaletteColorSlug(input)) {
            return input;
        }

        HexColorUtility.assertHexColorRGB(input, 'input must be a well-formed HexColorRGB.');
        return PaletteColorUtility.buildSlug(input);
    }
}

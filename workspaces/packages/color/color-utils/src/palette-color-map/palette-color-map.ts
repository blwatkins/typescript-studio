/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColorUtility, PaletteColor, PaletteColorSlug } from '@blwatkins/palette-schemas';
import { HexColorUtility, UnsupportedTypeError, ValueRangeError, throwError } from '@blwatkins/utils';

/**
 * Accepted key types for {@link PaletteColorMap}.
 * A {@link HexColorRGB} or a {@link PaletteColorSlug}.
 *
 * @type {string}
 */
export type PaletteColorMapKey = string;

/**
 * Map of {@link PaletteColorSlug} strings to {@link PaletteColor} objects.
 */
export class PaletteColorMap extends Map<PaletteColorSlug, PaletteColor> {
    /**
     * Removes the {@link PaletteColor} stored for `key`, if it exists.
     *
     * @param {PaletteColorMapKey} key
     *
     * @returns {boolean}
     *
     * @public
     * @override
     */
    public override delete(key: PaletteColorMapKey): boolean {
        if (!PaletteColorMap.#isAcceptedKey(key)) {
            return false;
        }

        return super.delete(PaletteColorMap.#buildKeySlug(key));
    }

    /**
     * Gets the {@link PaletteColor} stored for `key`, if it exists.
     *
     * @param {PaletteColorMapKey} key
     *
     * @returns {PaletteColor | undefined} The {@link PaletteColor} stored for `key`, or `undefined` if it does not exist.
     *
     * @public
     * @override
     */
    public override get(key: PaletteColorMapKey): PaletteColor | undefined {
        if (!PaletteColorMap.#isAcceptedKey(key)) {
            return undefined;
        }

        return super.get(PaletteColorMap.#buildKeySlug(key));
    }

    /**
     * Is there a {@link PaletteColor} stored for `key`?
     *
     * @param {PaletteColorMapKey} key
     *
     * @returns {boolean}
     *
     * @public
     * @override
     */
    public override has(key: PaletteColorMapKey): boolean {
        if (!PaletteColorMap.#isAcceptedKey(key)) {
            return false;
        }

        return super.has(PaletteColorMap.#buildKeySlug(key));
    }

    /**
     * Adds or replaces the {@link PaletteColor} stored for `key`.
     *
     * @see {@link PaletteColorUtility.assertPaletteColor}
     *
     * @param {PaletteColorMapKey} key
     * @param {PaletteColor} value
     *
     * @returns {this}
     *
     * @throws {UnsupportedTypeError} When `key` is not a well-formed {@link PaletteColorMapKey}.
     * @throws {SchemaTypeError} When `value` is not a well-formed {@link PaletteColor}.
     * @throws {ValueRangeError} When the slug of `key` does not match the slug of `value`.
     *
     * @public
     * @override
     */
    public override set(key: PaletteColorMapKey, value: PaletteColor): this {
        if (!PaletteColorMap.#isAcceptedKey(key)) {
            throwError(UnsupportedTypeError, 'key must be a well-formed PaletteColorMapKey.');
        }

        PaletteColorUtility.assertPaletteColor(value, 'value must be a well-formed PaletteColor.');

        const keySlug: PaletteColorSlug = PaletteColorMap.#buildKeySlug(key);
        const valueSlug: PaletteColorSlug = PaletteColorUtility.buildSlug(value);

        if (keySlug !== valueSlug) {
            throwError(ValueRangeError, 'key slug and value slug must match.');
        }

        return super.set(keySlug, value);
    }

    /**
     * Adds or replaces `color`, stored under the slug of its `hex`.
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
     * Is `input` an accepted key for {@link PaletteColorMap}?
     *
     * @see {@link HexColorUtility.isHexColorRGB}
     * @see {@link PaletteColorUtility.isPaletteColorSlug}
     *
     * @param {unknown} input
     *
     * @returns {input is PaletteColorMapKey}
     *
     * @private
     */
    static #isAcceptedKey(input: unknown): input is PaletteColorMapKey {
        return HexColorUtility.isHexColorRGB(input) || PaletteColorUtility.isPaletteColorSlug(input);
    }

    /**
     * Builds the slug from `input`.
     *
     * @see {@link HexColorUtility.assertHexColorRGB}
     *
     * @param {PaletteColorMapKey} input
     *
     * @returns {PaletteColorSlug}
     *
     * @throws {PrimitiveTypeError} When `input` is not a well-formed {@link HexColorRGB} or a well-formed {@link PaletteColorSlug}.
     *
     * @private
     */
    static #buildKeySlug(input: PaletteColorMapKey): PaletteColorSlug {
        if (PaletteColorUtility.isPaletteColorSlug(input)) {
            return input;
        } else {
            HexColorUtility.assertHexColorRGB(input, 'input must be a well-formed HexColorRGB.');
            return PaletteColorUtility.buildSlug(input);
        }
    }
}

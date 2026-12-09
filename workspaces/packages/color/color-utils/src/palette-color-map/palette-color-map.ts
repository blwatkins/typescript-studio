/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { HexColorRGB } from '@blwatkins/base-schemas';
import { PaletteColorUtility, PaletteColor, PaletteColorSlug } from '@blwatkins/palette-schemas';
import { HexColorUtility, ValueRangeError, UnsupportedTypeError, throwError } from '@blwatkins/utils';

/**
 * Accepted key types for {@link PaletteColorMap}.
 */
export type PaletteColorMapKey = HexColorRGB | PaletteColorSlug;

/**
 * Map of RGB hex colors to {@link PaletteColor} objects.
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
     * @see {@link PaletteColorUtility.buildSlug}
     *
     * @param {PaletteColorMapKey} key
     * @param {PaletteColor} value
     *
     * @returns {this}
     *
     * @throws {UnsupportedTypeError} When `key` is not a well-formed {@link HexColorRGB} or {@link PaletteColorSlug}.
     * @throws {SchemaTypeError} When `value` is not a well-formed {@link PaletteColor}.
     * @throws {ValueRangeError} When the slug of `key` does not match the slug of `value`.
     *
     * @public
     * @override
     */
    public override set(key: PaletteColorMapKey, value: PaletteColor): this {
        if (!PaletteColorMap.#isAcceptedKey(key)) {
            throwError(UnsupportedTypeError, 'key must be a well-formed HexColorRGB or PaletteColorSlug.');
        }

        const keySlug: string = PaletteColorMap.#buildKeySlug(key)
        const valueSlug: string = PaletteColorUtility.buildSlug(value);

        if (keySlug !== valueSlug) {
            throwError(ValueRangeError, 'key slug and value slug must match.');
        }

        return super.set(keySlug, value);
    }

    /**
     * Adds or replaces `color`, stored under its own `hex`.
     *
     * @see {@link PaletteColorUtility.assertPaletteColor}
     * @see {@link PaletteColorMap.set}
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
     * @param {PaletteColorMapKey} input
     *
     * @returns {PaletteColorSlug}
     *
     * @throws {SchemaTypeError} When `input` is not a well-formed {@link HexColorRGB} or a well-formed {@link PaletteColorSlug}.
     * @throws {SchemaTypeError} When the built slug is not a well-formed {@link PaletteColorSlug}.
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

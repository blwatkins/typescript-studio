/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColorUtility, PaletteColor } from '@blwatkins/palette-schemas';
import { HexColorUtility, ValueRangeError, throwError } from '@blwatkins/utils';

/**
 * Map of RGB hex colors to {@link PaletteColor} objects.
 *
 * @remarks Keys are stored in uppercase, so a lookup matches a hex color in either casing.
 * A key that is not a well-formed RGB hex color is never present in the map.
 */
export class PaletteColorMap extends Map<string, PaletteColor> {
    /**
     * Removes the {@link PaletteColor} stored for the hex color `key`.
     *
     * @param {string} key - The RGB hex color to remove, in either casing.
     *
     * @returns {boolean} `true` when an entry for `key` existed and was removed, or `false` when `key` is not a well-formed RGB hex color or the map has no entry for it.
     *
     * @public
     * @override
     */
    public override delete(key: string): boolean {
        if (!HexColorUtility.isHexColorRGB(key)) {
            return false;
        }

        return super.delete(key.toUpperCase());
    }

    /**
     * Gets the {@link PaletteColor} stored for the hex color `key`.
     *
     * @param {string} key - The RGB hex color to look up, in either casing.
     *
     * @returns {PaletteColor | undefined} The {@link PaletteColor} stored for `key`, or `undefined` when `key` is not a well-formed RGB hex color or the map has no entry for it.
     *
     * @public
     * @override
     */
    public override get(key: string): PaletteColor | undefined {
        if (!HexColorUtility.isHexColorRGB(key)) {
            return undefined;
        }

        return super.get(key.toUpperCase());
    }

    /**
     * Is a {@link PaletteColor} stored for the hex color `key`?
     *
     * @param {string} key - The RGB hex color to look up, in either casing.
     *
     * @returns {boolean} `true` when the map has an entry for `key`, or `false` when `key` is not a well-formed RGB hex color or the map has no entry for it.
     *
     * @public
     * @override
     */
    public override has(key: string): boolean {
        if (!HexColorUtility.isHexColorRGB(key)) {
            return false;
        }

        return super.has(key.toUpperCase());
    }

    /**
     * Adds or replaces the {@link PaletteColor} stored for the hex color `key`.
     *
     * @remarks `key` is stored in uppercase. {@link PaletteColorMap.add} sets the key from the color itself.
     *
     * @see {@link HexColorUtility.assertHexColorRGB}
     * @see {@link PaletteColorUtility.assertPaletteColor}
     *
     * @param {string} key - The RGB hex color to store `value` under, in either casing.
     * @param {PaletteColor} value - The palette color to store. Its `hex` must match `key`, ignoring case.
     *
     * @returns {this}
     *
     * @throws {PrimitiveTypeError} When `key` is not a well-formed RGB hex color.
     * @throws {SchemaTypeError} When `value` is not a well-formed {@link PaletteColor}.
     * @throws {ValueRangeError} When `key` does not match the `hex` of `value`.
     *
     * @public
     * @override
     */
    public override set(key: string, value: PaletteColor): this {
        HexColorUtility.assertHexColorRGB(key, 'key must be a well-formed RGB hex color.');
        PaletteColorUtility.assertPaletteColor(value, 'value must be a well-formed PaletteColor.');

        if (key.toUpperCase() !== value.hex.toUpperCase()) {
            throwError(ValueRangeError, 'key must match value hex color.');
        }

        return super.set(key.toUpperCase(), value);
    }

    /**
     * Adds or replaces `color`, stored under its own `hex`.
     *
     * @see {@link PaletteColorUtility.assertPaletteColor}
     * @see {@link PaletteColorMap.set}
     *
     * @param {PaletteColor} color - The palette color to store.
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
}

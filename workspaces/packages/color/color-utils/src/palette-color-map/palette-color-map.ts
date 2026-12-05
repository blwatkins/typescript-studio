/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { HexColorRGB } from '@blwatkins/base-schemas';
import { PaletteColorUtility, PaletteColor } from '@blwatkins/palette-schemas';
import { HexColorUtility, ValueRangeError, throwError } from '@blwatkins/utils';

/**
 * Map of RGB hex colors to {@link PaletteColor} objects.
 */
export class PaletteColorMap extends Map<HexColorRGB, PaletteColor> {
    /**
     * Removes the {@link PaletteColor} stored for `key`, if it exists.
     *
     * @param {string} key
     *
     * @returns {boolean}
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
     * Gets the {@link PaletteColor} stored for `key`, if it exists.
     *
     * @param {string} key
     *
     * @returns {PaletteColor | undefined} The {@link PaletteColor} stored for `key`, or `undefined` if it does not exist.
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
     * Is there a {@link PaletteColor} stored for `key`?
     *
     * @param {string} key
     *
     * @returns {boolean}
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
     * Adds or replaces the {@link PaletteColor} stored for `key`.
     *
     * @see {@link HexColorUtility.assertHexColorRGB}
     * @see {@link PaletteColorUtility.assertPaletteColor}
     *
     * @param {HexColorRGB} key
     * @param {PaletteColor} value
     *
     * @returns {this}
     *
     * @throws {PrimitiveTypeError} When `key` is not a well-formed RGB hex color.
     * @throws {SchemaTypeError} When `value` is not a well-formed {@link PaletteColor}.
     * @throws {ValueRangeError} When `key` does not match the `hex` of `value`.
     * This comparison is not case-sensitive.
     *
     * @public
     * @override
     */
    public override set(key: HexColorRGB, value: PaletteColor): this {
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
}

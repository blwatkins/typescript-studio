/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { HexColorUtility, NameUtility, StringUtility } from '@blwatkins/utils';

/**
 * A source of color names.
 *
 * @abstract
 */
export abstract class ColorNamesSource {
    /**
     * Protected constructor.
     *
     * @protected
     */
    protected constructor() {
        /* empty */
    }

    /**
     * Gets the name of `color`.
     *
     * @see {@link StringUtility.assertString}
     * @see {@link HexColorUtility.assertHexColorRGB}
     * @see {@link NameUtility.assertName}
     *
     * @param {string} color
     *
     * @returns {string}
     *
     * @throws {PrimitiveTypeError} When `color` is not a string.
     * @throws {StringFormatError} When `color` is not a well-formed hex color.
     * @throws {PrimitiveTypeError} When the name found for `color` is not a string.
     * @throws {StringFormatError} When the name found for `color` is not a well-formed name.
     *
     * @public
     */
    public getName(color: string): string {
        StringUtility.assertString(color, 'color must be a string.');
        HexColorUtility.assertHexColor(color, 'color must be a well-formed hex color.');
        const name: string = this.getNameFromHex(HexColorUtility.stripAlpha(color));
        StringUtility.assertString(name);
        NameUtility.assertName(name);
        return name;
    }

    /**
     * Gets the name of `color`.
     *
     * @param {string} color
     *
     * @returns {string}
     *
     * @protected
     * @abstract
     */
    protected abstract getNameFromHex(color: string): string;
}

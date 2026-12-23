/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { HexColorRGB } from '@blwatkins/base-schemas';
import { HexColorUtility, NameUtility } from '@blwatkins/utils';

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
     * @see {@link HexColorUtility.assertHexColorRGB}
     * @see {@link NameUtility.assertName}
     *
     * @param {HexColorRGB} color
     *
     * @returns {string}
     *
     * @throws {StringFormatError} When `color` is not a well-formed {@link HexColorRGB}.
     * @throws {PrimitiveTypeError} When the name found for `color` is not a string.
     * @throws {StringFormatError} When the name found for `color` is not a well-formed name.
     *
     * @public
     */
    public getName(color: HexColorRGB): string {
        HexColorUtility.assertHexColorRGB(color);
        const name: string = this.getNameFromHex(color);
        NameUtility.assertName(name);
        return name;
    }

    /**
     * Gets the name of `color`.
     *
     * @param {HexColorRGB} color
     *
     * @returns {string}
     *
     * @protected
     * @abstract
     */
    protected abstract getNameFromHex(color: HexColorRGB): string;
}

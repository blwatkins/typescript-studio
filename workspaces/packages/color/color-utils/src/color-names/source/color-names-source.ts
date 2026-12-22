/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { NameUtility, HexColorRGB, Name } from '@blwatkins/base-schemas';
import { HexColorUtility } from '@blwatkins/utils';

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
     * @returns {Name}
     *
     * @throws {StringFormatError} When `color` is not a well-formed {@link HexColorRGB}.
     * @throws {SchemaTypeError} When the name found for `color` is not a well-formed {@link Name}.
     *
     * @public
     */
    public getName(color: HexColorRGB): Name {
        HexColorUtility.assertHexColorRGB(color);
        const name: Name = this.getNameFromHex(color);
        NameUtility.assertName(name);
        return name;
    }

    /**
     * Gets the name of `color`.
     *
     * @param {HexColorRGB} color
     *
     * @returns {Name}
     *
     * @protected
     * @abstract
     */
    protected abstract getNameFromHex(color: HexColorRGB): Name;
}

/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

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
     * @see {@link HexColorUtility.assertHexColor}
     *
     * @param {string} color
     *
     * @returns {string}
     *
     * @throws {PrimitiveTypeError} When `color` is not a well-formed hex color string.
     *
     * @public
     */
    public getName(color: string): string {
        HexColorUtility.assertHexColor(color);
        return this.getNameFromHex(color);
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

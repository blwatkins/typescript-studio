/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { HexColorUtility, NameUtility, StringUtility, UnsupportedOperationError } from '@blwatkins/utils';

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
     * @see {@link HexColorUtility.assertHexColor}
     * @see {@link NameUtility.assertName}
     *
     * @param {string} color
     *
     * @returns {Promise<string>}
     *
     * @throws {PrimitiveTypeError} When `color` is not a string.
     * @throws {StringFormatError} When `color` is not a well-formed hex color.
     * @throws {PrimitiveTypeError} When the name found for `color` is not a string.
     * @throws {StringFormatError} When the name found for `color` is not a well-formed name.
     *
     * @public
     *
     * @async
     */
    public async getName(color: string): Promise<string> {
        ColorNamesSource.#assertWellFormedColor(color);
        const name: string = await this.getNameFromHex(HexColorUtility.stripAlpha(color));
        ColorNamesSource.#assertWellFormedName(name);
        return name;
    }

    public getNameSync(color: string): string {
        ColorNamesSource.#assertWellFormedColor(color);
        const name: string = this.getNameFromHexSync(color);
        ColorNamesSource.#assertWellFormedName(name);
        return name;
    }

    /**
     * Gets the name of `color`.
     *
     * @param {string} color
     *
     * @returns {Promise<string>}
     *
     * @protected
     * @abstract
     */
    protected abstract getNameFromHex(color: string): Promise<string>;

    protected getNameFromHexSync(_color: string): string {
        throw new UnsupportedOperationError();
    }

    static #assertWellFormedColor(color: string): void {
        StringUtility.assertString(color, 'color must be a string.');
        HexColorUtility.assertHexColor(color, 'color must be a well-formed hex color.');
    }

    static #assertWellFormedName(name: string): void {
        StringUtility.assertString(name, 'name must be a string.');
        NameUtility.assertName(name, 'name must be a well-formed name.');
    }
}

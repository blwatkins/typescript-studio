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
     * @param {string} color
     *
     * @returns {Promise<string>}
     *
     * @protected
     * @abstract
     */
    protected abstract getNameFromHex(color: string): Promise<string>;

    /**
     * Is {@link ColorNamesSource.getNameFromHexSync} supported?
     *
     * @returns {boolean}
     *
     * @public
     */
    public get isSyncSupported(): boolean {
        return false;
    }

    /**
     * Gets the name of `color`.
     *
     * @see {@link StringUtility.assertString}
     * @see {@link HexColorUtility.assertHexColor}
     * @see {@link ColorNamesSource.getNameFromHex}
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

    /**
     * Gets the name of `color`.
     *
     * @see {@link ColorNamesSource.isSyncSupported}
     * @see {@link StringUtility.assertString}
     * @see {@link HexColorUtility.assertHexColor}
     * @see {@link ColorNamesSource.getNameFromHexSync}
     * @see {@link NameUtility.assertName}
     *
     * @param {string} color
     *
     * @returns {string}
     *
     * @throws {UnsupportedOperationError} When a synchronous lookup is not supported by this instance.
     * @throws {PrimitiveTypeError} When `color` is not a string.
     * @throws {StringFormatError} When `color` is not a well-formed hex color.
     * @throws {PrimitiveTypeError} When the name found for `color` is not a string.
     * @throws {StringFormatError} When the name found for `color` is not a well-formed name.
     *
     * @public
     */
    public getNameSync(color: string): string {
        if (!this.isSyncSupported) {
            throw new UnsupportedOperationError();
        }

        ColorNamesSource.#assertWellFormedColor(color);
        const name: string = this.getNameFromHexSync(HexColorUtility.stripAlpha(color));
        ColorNamesSource.#assertWellFormedName(name);
        return name;
    }

    /**
     * Gets the name of `color`.
     *
     * @param {string} _color
     *
     * @returns {never}
     *
     * @throws {UnsupportedOperationError} When a synchronous lookup is not supported by this instance.
     *
     * @protected
     */
    protected getNameFromHexSync(_color: string): string {
        throw new UnsupportedOperationError();
    }

    /**
     * Asserts that `color` is a well-formed hex color.
     *
     * @see {@link StringUtility.assertString}
     * @see {@link HexColorUtility.assertHexColor}
     *
     * @param {string} color
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `color` is not a string.
     * @throws {StringFormatError} When `color` is not a well-formed hex color.
     *
     * @private
     */
    static #assertWellFormedColor(color: string): void {
        StringUtility.assertString(color, 'color must be a string.');
        HexColorUtility.assertHexColor(color, 'color must be a well-formed hex color.');
    }

    /**
     * Asserts that `name` is a well-formed name.
     *
     * @see {@link StringUtility.assertString}
     * @see {@link NameUtility.assertName}
     *
     * @param {string} name
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `name` is not a string.
     * @throws {StringFormatError} When `name` is not a well-formed name.
     *
     * @private
     */
    static #assertWellFormedName(name: string): void {
        StringUtility.assertString(name, 'name must be a string.');
        NameUtility.assertName(name, 'name must be a well-formed name.');
    }
}

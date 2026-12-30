/*
 * Copyright (c) 2024-2026 Brittni Watkins. All rights reserved.
 */

import nearestColor from 'nearest-color';

import {
    ArrayUtility,
    HexColorUtility,
    NameUtility,
    ObjectUtility,
    SingleLineUtility,
    StringUtility
} from '@blwatkins/utils';

import { ColorNamesSource } from '../color-names-source';

/**
 * A color match found by the `nearest-color` package.
 */
interface NearestColorMatch {
    /**
     * The name of the matched color.
     *
     * @type {string}
     */
    name: string;

    /**
     * The hex color string of the matched color.
     *
     * @type {string}
     */
    value: string;

    /**
     * The red, green, and blue channel values of the matched color.
     *
     * @type {{ r: number; g: number; b: number; }}
     */
    rgb: { r: number; g: number; b: number; };

    /**
     * The distance between the matched color and the color it was matched to.
     *
     * @type {number}
     */
    distance: number;
}

/**
 * A {@link ColorNamesSource} that names a color after the nearest color in an array of color names.
 */
export class ArrayColorNamesSource extends ColorNamesSource {
    /**
     * Finds the nearest color in the array of color names, or `null` when the source uses the default colors of the `nearest-color` package.
     *
     * @type {((hex: string) => NearestColorMatch | null) | null}
     * @readonly
     * @private
     */
    readonly #nearestColor: ((hex: string) => NearestColorMatch | null) | null = null;

    /**
     * Public constructor.
     *
     * @see {@link ArrayUtility.assertArray}
     * @see {@link ArrayUtility.assertMinLength}
     *
     * @param {{ name: string; hex: string; }[]} [colorNames] - The color names to match against. When omitted, the source uses the default colors of the `nearest-color` package.
     *
     * @throws {PrimitiveTypeError} When `colorNames` is not an array.
     * @throws {LengthRangeError} When `colorNames` has no well-formed color name elements.
     *
     * @public
     */
    public constructor(colorNames?: { name: string; hex: string; }[]) {
        super();

        if (colorNames !== undefined) {
            ArrayUtility.assertArray(colorNames, 'colorNames must be an array.');
            const wellFormedColorNames: { name: string; hex: string; }[] = colorNames.map((colorName: { name: string; hex: string; }): { name: string; hex: string; } => {
                const empty = {
                    name: '',
                    hex: ''
                };

                if (!ObjectUtility.isObject(colorName)) {
                    console.error('Error loading color names source - color name is not an object.');
                    return empty;
                }

                const sanitizedName: string | undefined = ArrayColorNamesSource.#sanitizeName(colorName.name);

                if (!StringUtility.isString(sanitizedName)) {
                    console.error('Error loading color names source - color name is not a well-formed name.');
                    return empty;
                }

                if (!NameUtility.isName(sanitizedName)) {
                    console.error(`Error loading color names source - color name '${colorName.name}' is not a well-formed name.`);
                    return empty;
                }

                if (!StringUtility.isString(colorName.hex) || !HexColorUtility.isHexColorRGB(colorName.hex)) {
                    console.error('Error loading color names source - color name hex is not a well-formed RGB hex color.');
                    return empty;
                }

                return {
                    name: sanitizedName,
                    hex: colorName.hex
                };
            }).filter((colorName: { name: string; hex: string; }): boolean => {
                return colorName.name !== '' && colorName.hex !== '';
            });

            ArrayUtility.assertMinLength(wellFormedColorNames, 1, 'colorNames must have at least 1 entry with a well-formed name and hex color.');
            const colors = wellFormedColorNames.reduce((o, { name, hex }) => Object.assign(o, { [name]: hex }), {});
            this.#nearestColor = nearestColor.from(colors);
        }
    }

    /**
     * @override
     *
     * @inheritDoc
     */
    public override get isSyncSupported(): boolean {
        return true;
    }

    /**
     * Gets the name of the color nearest to `color`.
     *
     * @see {@link ArrayColorNamesSource.getNameFromHexSync}
     *
     * @param {string} color
     *
     * @returns {Promise<string>}
     *
     * @throws {PrimitiveTypeError} When a name is not found or the name found for `color` is not a string.
     * @throws {StringFormatError} When the name found for `color` is not a well-formed name.
     *
     * @protected
     * @override
     *
     * @async
     */
    protected override async getNameFromHex(color: string): Promise<string> {
        return Promise.resolve(this.getNameFromHexSync(color));
    }

    /**
     * Gets the name of the color nearest to `color`.
     *
     * @see {@link StringUtility.assertString}
     * @see {@link NameUtility.assertName}
     *
     * @param {string} color
     *
     * @returns {string}
     *
     * @throws {PrimitiveTypeError} When a name is not found or the name found for `color` is not a string.
     * @throws {StringFormatError} When the name found for `color` is not a well-formed name.
     *
     * @protected
     * @override
     */
    protected override getNameFromHexSync(color: string): string {
        const colorName: string | undefined = this.#getNearestColorName(color);
        StringUtility.assertString(colorName);
        NameUtility.assertName(colorName);
        return colorName;
    }

    /**
     * Sanitizes `colorName`.
     *
     * @param {string} colorName
     *
     * @returns {string | undefined} `colorName` with each U+2019 replaced by an apostrophe, or `undefined` when `colorName` is not a single-line string.
     *
     * @private
     */
    static #sanitizeName(colorName: string): string | undefined {
        if (!StringUtility.isString(colorName)) {
            return undefined;
        }

        if (NameUtility.isName(colorName)) {
            return colorName;
        }

        if (SingleLineUtility.singleLine.test(colorName)) {
            return colorName.replaceAll('\u{2019}', "'");
        }

        return undefined;
    }

    /**
     * Gets the name of the color nearest to `color`, if one is found.
     *
     * @param {string} color
     *
     * @returns {string | undefined}
     *
     * @private
     */
    #getNearestColorName(color: string): string | undefined {
        let colorMatch: NearestColorMatch | string | null;
        let colorName: string | undefined;

        try {
            if (this.#nearestColor) {
                colorMatch = this.#nearestColor(color);
            } else {
                colorMatch = nearestColor(color);
            }
        } catch {
            colorMatch = null;
        }

        if (colorMatch) {
            if (typeof colorMatch === 'string') {
                colorName = colorMatch;
            } else {
                colorName = colorMatch.name;
            }
        }

        return colorName;
    }
}

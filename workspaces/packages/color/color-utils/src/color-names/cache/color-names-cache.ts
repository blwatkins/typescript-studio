/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColor, PaletteColorUtility } from '@blwatkins/palette-schemas';

import {
    HexColorUtility,
    NameUtility,
    SlugUtility,
    StringUtility,
    ValueRangeError
} from '@blwatkins/utils';

import { ColorNamesSource } from '../source';

/**
 * A cache of color names.
 */
export class ColorNamesCache {
    readonly #colorNames: Map<string, string> = new Map<string, string>();
    readonly #colorNamesSource: ColorNamesSource | undefined;
    readonly #lookups: Map<string, Promise<string | undefined>> = new Map<string, Promise<string | undefined>>();
    readonly #misses: Set<string> = new Set<string>();

    /**
     * Public constructor.
     *
     * @param {ColorNamesSource} [colorNamesSource]
     *
     * @public
     */
    public constructor(colorNamesSource?: ColorNamesSource) {
        if (!(colorNamesSource instanceof ColorNamesSource)) {
            this.#colorNamesSource = undefined;
        } else {
            this.#colorNamesSource = colorNamesSource;
        }
    }

    /**
     * Gets the name of `color`.
     *
     * @see {@link HexColorUtility.assertHexColor}
     *
     * @param {string} color
     *
     * @returns {Promise<string | undefined>}
     *
     * @throws {PrimitiveTypeError} When `color` is not a string.
     * @throws {StringFormatError} When `color` is not a well-formed hex color.
     *
     * @public
     */
    public async getName(color: string): Promise<string | undefined> {
        HexColorUtility.assertHexColor(color, 'color must be a well-formed hex color.');
        const colorRGB: string = HexColorUtility.stripAlpha(color);
        const colorSlug: string = SlugUtility.toSlug(colorRGB);

        if (this.#colorNames.has(colorSlug)) {
            return this.#colorNames.get(colorSlug);
        }

        if (this.#misses.has(colorSlug)) {
            return undefined;
        }

        return await this.#fetchName(colorRGB);
    }

    /**
     * Gets the name of `color`.
     *
     * @see {@link HexColorUtility.assertHexColor}
     *
     * @param {string} color
     *
     * @returns {string | undefined}
     *
     * @throws {PrimitiveTypeError} When `color` is not a string.
     * @throws {StringFormatError} When `color` is not a well-formed hex color.
     *
     * @public
     */
    public getNameSync(color: string): string | undefined {
        HexColorUtility.assertHexColor(color, 'color must be a well-formed hex color.');
        const colorRGB: string = HexColorUtility.stripAlpha(color);
        const colorSlug: string = SlugUtility.toSlug(colorRGB);

        if (this.#colorNames.has(colorSlug)) {
            return this.#colorNames.get(colorSlug);
        }

        if (this.#misses.has(colorSlug)) {
            return undefined;
        }

        return this.#fetchNameSync(colorRGB);
    }

    /**
     * Adds `color` to the cache with `color.name`.
     *
     * @param {PaletteColor} color
     *
     * @returns {void}
     *
     * @throws {ValueRangeError} When `color.name` is undefined.
     *
     * @public
     */
    public add(color: PaletteColor): void;
    /**
     * Adds `color` to the cache with `name`.
     *
     * @see {@link HexColorUtility.assertHexColorRGB}
     * @see {@link StringUtility.assertString}
     * @see {@link NameUtility.assertName}
     *
     * @param {string} color
     * @param {string} name
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `color` is not a string.
     * @throws {StringFormatError} When `color` is not a well-formed rgb hex color.
     * @throws {PrimitiveTypeError} When `name` is not a string.
     * @throws {StringFormatError} When `name` is not a well-formed name.
     *
     * @public
     */
    public add(color: string, name: string): void;
    public add(color: PaletteColor | string, name?: string): void {
        if (PaletteColorUtility.isPaletteColor(color)) {
            if (color.name === undefined) {
                throw new ValueRangeError('color.name is undefined.');
            }

            const colorSlug: string = SlugUtility.toSlug(color.hex);
            this.#colorNames.set(colorSlug, color.name);
        } else {
            HexColorUtility.assertHexColorRGB(color, 'color must be a well-formed rgb hex color.');
            StringUtility.assertString(name, 'name must be a string.');
            NameUtility.assertName(name, 'name must be a well-formed name.');
            const colorSlug: string = SlugUtility.toSlug(color);
            this.#colorNames.set(colorSlug, name);
        }
    }

    /**
     * Fetches and caches the name of `colorRGB`.
     * Callers that request the same color while a lookup is in flight share that lookup.
     *
     * @see {@link SlugUtility.toSlug}
     *
     * @param {string} colorRGB
     *
     * @returns {Promise<string | undefined>}
     *
     * @throws {PrimitiveTypeError} When `colorRGB` is not a string.
     * @throws {StringFormatError} When `colorRGB` is not sluggable.
     *
     * @private
     */
    async #fetchName(colorRGB: string): Promise<string | undefined> {
        if (!this.#colorNamesSource) {
            return undefined;
        }

        const colorSlug: string = SlugUtility.toSlug(colorRGB);
        const pendingLookup: Promise<string | undefined> | undefined = this.#lookups.get(colorSlug);

        if (pendingLookup) {
            return pendingLookup;
        }

        const lookup: Promise<string | undefined> = this.#lookUpName(this.#colorNamesSource, colorRGB, colorSlug);
        this.#lookups.set(colorSlug, lookup);
        return lookup;
    }

    /**
     * Looks up the name of `colorRGB` in `colorNamesSource` and caches the result.
     * A failed lookup is cached as a miss, so `colorRGB` is not looked up again.
     *
     * @param {ColorNamesSource} colorNamesSource
     * @param {string} colorRGB
     * @param {string} colorSlug
     *
     * @returns {Promise<string | undefined>} The name of `colorRGB`, or `undefined` when the lookup fails.
     *
     * @private
     */
    async #lookUpName(colorNamesSource: ColorNamesSource, colorRGB: string, colorSlug: string): Promise<string | undefined> {
        let name: string | undefined;

        try {
            name = await colorNamesSource.getName(colorRGB);
            this.add(colorRGB, name);
        } catch {
            name = undefined;
            this.#misses.add(colorSlug);
        } finally {
            this.#lookups.delete(colorSlug);
        }

        return name;
    }

    /**
     * Fetches and caches the name of `colorRGB`.
     *
     * @see {@link SlugUtility.toSlug}
     *
     * @param {string} colorRGB
     *
     * @returns {string | undefined}
     *
     * @throws {PrimitiveTypeError} When `colorRGB` is not a string.
     * @throws {StringFormatError} When `colorRGB` is not sluggable.
     *
     * @private
     */
    #fetchNameSync(colorRGB: string): string | undefined {
        if (!this.#colorNamesSource) {
            return undefined;
        }

        if (!this.#colorNamesSource.isSyncSupported) {
            const colorSlug: string = SlugUtility.toSlug(colorRGB);

            if (!this.#lookups.has(colorSlug)) {
                this.#fetchName(colorRGB)
                    .catch((error: unknown): void => {
                        if (error instanceof Error) {
                            console.error(error);
                        } else {
                            console.error('An unknown error occurred during color name lookup.');
                        }
                    });
            }

            return undefined;
        }

        let name: string | undefined;

        try {
            name = this.#colorNamesSource.getNameSync(colorRGB);
            this.add(colorRGB, name);
        } catch {
            name = undefined;
            this.#misses.add(SlugUtility.toSlug(colorRGB));
        }

        return name;
    }
}

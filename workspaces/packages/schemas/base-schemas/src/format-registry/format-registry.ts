/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { TString, Type } from 'typebox';
import { Format } from 'typebox/format';

import { FunctionUtility, SlugUtility, StaticInstanceError, StringUtility } from '@blwatkins/utils';

/**
 * Static properties and methods for registering TypeBox string formats.
 *
 * This class is static and cannot be instantiated.
 */
export class FormatRegistry {
    /**
     * Private constructor.
     *
     * @throws {StaticInstanceError} When the class is instantiated.
     * {@link FormatRegistry} is a static class and cannot be instantiated.
     *
     * @private
     */
    private constructor() {
        throw new StaticInstanceError('FormatRegistry is a static class and cannot be instantiated.');
    }

    /**
     * The prefix added to every registered format name.
     *
     * @returns {string}
     *
     * @private
     */
    static get #prefix(): string {
        return 'blwatkins';
    }

    /**
     * Registers a TypeBox string format.
     *
     * The registered format name is `formatSlug` with a `blwatkins:` prefix,
     * so the `format` of the returned schema is `blwatkins:<formatSlug>`.
     *
     * @see {@link StringUtility.assertString}
     * @see {@link SlugUtility.assertSlug}
     * @see {@link FunctionUtility.assertFunction}
     *
     * @param {string} formatSlug
     * @param {(value: string) => boolean} formatValidator
     *
     * @returns {TString}
     *
     * @throws {PrimitiveTypeError} When `formatSlug` is not a string.
     * @throws {StringFormatError} When `formatSlug` is not a well-formed slug.
     * @throws {PrimitiveTypeError} When `formatValidator` is not a function.
     *
     * @public
     */
    public static register(formatSlug: string, formatValidator: (value: string) => boolean): TString {
        StringUtility.assertString(formatSlug, 'formatSlug must be a string.');
        SlugUtility.assertSlug(formatSlug, 'formatSlug must be a well-formed slug.');
        FunctionUtility.assertFunction(formatValidator, 'formatValidator must be a function.');
        const format: string = `${FormatRegistry.#prefix}:${formatSlug}`;
        Format.Set(format, formatValidator);
        return Type.String({ format });
    }
}

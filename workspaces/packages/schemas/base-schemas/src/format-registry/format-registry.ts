/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { TString, Type } from 'typebox';
import { Format } from 'typebox/format';

import { FunctionUtility, SluggableUtility, StaticInstanceError, StringUtility } from '@blwatkins/utils';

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
     * Registers a TypeBox string format.
     *
     * @see {@link StringUtility.assertString}
     * @see {@link SluggableUtility.assertSluggable}
     * @see {@link FunctionUtility.assertFunction}
     *
     * @param {string} formatSlug
     * @param {(value: string) => boolean} formatValidator
     *
     * @returns {TString}
     *
     * @throws {PrimitiveTypeError} When `formatSlug` is not a string.
     * @throws {StringFormatError} When `formatSlug` is not sluggable.
     * @throws {PrimitiveTypeError} When `formatValidator` is not a function.
     *
     * @public
     */
    public static register(formatSlug: string, formatValidator: (value: string) => boolean): TString {
        StringUtility.assertString(formatSlug, 'formatSlug must be a string.');
        // TODO - formatSlug must be a slug
        SluggableUtility.assertSluggable(formatSlug, 'formatSlug must be sluggable.');
        FunctionUtility.assertFunction(formatValidator, 'formatValidator must be a function.');
        Format.Set(formatSlug, formatValidator);
        return Type.String({ format: formatSlug });
    }
}

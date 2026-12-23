/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { SchemaTypeError, StaticInstanceError, throwError } from '@blwatkins/utils';

import { NameUtility } from '../name';

import { Slug, slugValidator } from './slug';

/**
 * Global regular expression for whitespace.
 *
 * @deprecated
 */
const spacesGlobal: RegExp = /\s+/g;

/**
 * Global regular expression for characters not allowed in a slug.
 *
 * @deprecated
 */
const invalidSlugCharacterGlobal: RegExp = /[^a-z0-9-]/g;

/**
 * Global regular expression for consecutive hyphens.
 *
 * @deprecated
 */
const hyphensGlobal: RegExp = /-{2,}/g;

/**
 * Global regular expression for a leading or trailing hyphen.
 *
 * @deprecated
 */
const edgeHyphensGlobal: RegExp = /^-|-$/g;

/**
 * Static properties and methods for validating and building {@link Slug} strings.
 *
 * This class is static and cannot be instantiated.
 *
 * @deprecated
 */
export class SlugUtilityDeprecated {
    /**
     * Private constructor.
     *
     * @throws {StaticInstanceError} When the class is instantiated.
     * {@link SlugUtilityDeprecated} is a static class and cannot be instantiated.
     *
     * @private
     */
    private constructor() {
        throw new StaticInstanceError('SlugUtilityDeprecated is a static class and cannot be instantiated.');
    }

    /**
     * Is `input` a well-formed {@link Slug}?
     *
     * @see {@link slugValidator}
     *
     * @param {unknown} input
     *
     * @returns {input is Slug}
     *
     * @deprecated
     *
     * @public
     */
    public static isSlug(input: unknown): input is Slug {
        return slugValidator.Check(input);
    }

    /**
     * Asserts that `input` is a well-formed {@link Slug}.
     *
     * @see {@link SlugUtilityDeprecated.isSlug}
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is Slug}
     *
     * @throws {SchemaTypeError} When `input` is not a well-formed {@link Slug}.
     *
     * @deprecated
     *
     * @public
     */
    public static assertSlug(input: unknown, message?: string): asserts input is Slug {
        if (!SlugUtilityDeprecated.isSlug(input)) {
            throwError(SchemaTypeError, 'Expected input to be a well-formed Slug.', message);
        }
    }

    /**
     * Builds a {@link Slug} from `input`.
     *
     * @see {@link NameUtility.assertName}
     * @see {@link SlugUtilityDeprecated.assertSlug}
     *
     * @param {string} input
     *
     * @returns {Slug}
     *
     * @throws {SchemaTypeError} When `input` is not a well-formed {@link Name}.
     * @throws {SchemaTypeError} When the built slug is not a well-formed {@link Slug}.
     *
     * @deprecated
     *
     * @public
     */
    public static buildSlug(input: string): Slug {
        NameUtility.assertName(input);
        const slug: Slug = input.toLowerCase()
            .normalize('NFD')
            .replaceAll(spacesGlobal, '-')
            .replaceAll(invalidSlugCharacterGlobal, '')
            .replaceAll(hyphensGlobal, '-')
            .replaceAll(edgeHyphensGlobal, '');
        SlugUtilityDeprecated.assertSlug(slug);
        return slug;
    }
}

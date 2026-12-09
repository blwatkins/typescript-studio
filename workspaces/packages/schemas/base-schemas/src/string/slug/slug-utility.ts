/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { SchemaTypeError, StaticInstanceError, throwError } from '@blwatkins/utils';

import { NameUtility } from '../name';

import { Slug, invalidSlugCharacter, slugValidator } from './slug';

/**
 * Global regular expression for whitespace.
 */
const spacesGlobal = /\s+/g;

/**
 * Global regular expression for invalid slug characters.
 */
const invalidSlugCharacterGlobal: RegExp = new RegExp(invalidSlugCharacter, 'g');

/**
 * Static properties and methods for validating and building {@link Slug} strings.
 *
 * This class is static and cannot be instantiated.
 */
export class SlugUtility {
    /**
     * Private constructor.
     *
     * @throws {StaticInstanceError} When the class is instantiated.
     * {@link SlugUtility} is a static class and cannot be instantiated.
     *
     * @private
     */
    private constructor() {
        throw new StaticInstanceError('SlugUtility is a static class and cannot be instantiated.');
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
     * @public
     */
    public static isSlug(input: unknown): input is Slug {
        return slugValidator.Check(input);
    }

    /**
     * Asserts that `input` is a well-formed {@link Slug}.
     *
     * @see {@link SlugUtility.isSlug}
     *
     * @param {unknown} input
     * @param {string} [message]
     *
     * @returns {asserts input is Slug}
     *
     * @throws {SchemaTypeError} When `input` is not a well-formed {@link Slug}.
     *
     * @public
     */
    public static assertSlug(input: unknown, message?: string): asserts input is Slug {
        if (!SlugUtility.isSlug(input)) {
            throwError(SchemaTypeError, 'Expected input to be a well-formed Slug.', message);
        }
    }

    /**
     * Builds a {@link Slug} from `input`.
     *
     * @see {@link NameUtility.assertName}
     * @see {@link SlugUtility.assertSlug}
     *
     * @param {string} input
     *
     * @returns {Slug}
     *
     * @throws {SchemaTypeError} When the input is not a well-formed Name.
     * @throws {SchemaTypeError} When the built slug is not a well-formed {@link Slug}.
     *
     * @public
     */
    public static buildSlug(input: string): Slug {
        NameUtility.assertName(input, `Expected input to be a well-formed Name.`);
        const slug: Slug = input.toLowerCase().normalize('NFD').replaceAll(spacesGlobal, '-').replaceAll(invalidSlugCharacterGlobal, '');
        SlugUtility.assertSlug(slug);
        return slug;
    }
}

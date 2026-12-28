/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { StaticInstanceError, StringFormatError, throwError } from '../../error';

import { SluggableUtility } from '../sluggable';
import { StringUtility } from '../string-utility';

const regularExpressions = {
    slug: /^[a-z0-9]+(?:-[a-z0-9]+)*$/
};

const globalExpressions = {
    edgeHyphens: /^-|-$/g,
    hyphens: /-{2,}/g,
    invalidSlugCharacter: /[^a-z0-9-]/g,
    spaces: /\s+/g
};

/**
 * Static properties and methods for validating and building slug strings.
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
     * Gets the regular expression for a well-formed slug.
     *
     * @returns {RegExp}
     *
     * @public
     */
    public static get slug(): RegExp {
        return regularExpressions.slug;
    }

    /**
     * Is `input` a well-formed slug?
     *
     * @remarks A well-formed slug must fulfill the following requirements:
     * - Must only contain lowercase letters, numbers, and hyphens.
     * - Must not start or end with a hyphen.
     * - Must not contain consecutive hyphens.
     *
     * @see {@link StringUtility.assertString}
     * @see {@link SlugUtility.slug}
     *
     * @param {string} input
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     *
     * @public
     */
    public static isSlug(input: string): boolean {
        StringUtility.assertString(input);
        return SlugUtility.slug.test(input);
    }

    /**
     * Asserts that `input` is a well-formed slug.
     *
     * @see {@link SlugUtility.isSlug}
     *
     * @param {string} input
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {StringFormatError} When `input` is not a well-formed slug.
     *
     * @public
     */
    public static assertSlug(input: string, message?: string): void {
        if (!SlugUtility.isSlug(input)) {
            throwError(StringFormatError, 'Expected a well-formed slug.', message);
        }
    }

    /**
     * Converts a sluggable string to a slug.
     *
     * @see {@link SluggableUtility.assertSluggable}
     *
     * @param {string} input
     *
     * @returns {string}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {StringFormatError} When `input` is not sluggable.
     *
     * @public
     */
    public static toSlug(input: string): string {
        SluggableUtility.assertSluggable(input, 'input must be sluggable.');
        return input.toLowerCase()
            .normalize('NFD')
            .replaceAll(globalExpressions.spaces, '-')
            .replaceAll(globalExpressions.invalidSlugCharacter, '')
            .replaceAll(globalExpressions.hyphens, '-')
            .replaceAll(globalExpressions.edgeHyphens, '');
    }
}

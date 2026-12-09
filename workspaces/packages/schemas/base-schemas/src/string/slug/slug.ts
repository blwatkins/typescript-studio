/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import Format from 'typebox/format';

import { Static, Type } from 'typebox';
import { Compile } from 'typebox/compile';

import { nameSchema } from '../name';

/**
 * Regular expression for invalid slug characters.
 */
export const invalidSlugCharacter: RegExp = /[^a-z0-9-]/;

/**
 * Global regular expression for invalid slug characters.
 */
export const invalidSlugCharacterGlobal: RegExp = new RegExp(invalidSlugCharacter, 'g');

Format.Set('slug', (value): boolean => {
    return !invalidSlugCharacter.test(value);
});

/**
 * TypeBox schema for a {@link Slug}.
 *
 * @remarks A well-formed {@link Slug} must fulfill the following requirements:
 * - Must be a valid Name.
 * - Must only contain lowercase letters, numbers, and hyphens.
 *
 * @see {@link nameSchema}
 */
export const slugSchema = Type.Intersect([
    nameSchema,
    Type.String({
        format: 'slug'
    })
]);

/**
 * TypeBox validator for a {@link Slug}.
 *
 * @see {@link slugSchema}
 */
export const slugValidator = Compile(slugSchema);

/**
 * Type alias for a slug.
 *
 * @see {@link slugSchema}
 */
export type Slug = Static<typeof slugSchema>;

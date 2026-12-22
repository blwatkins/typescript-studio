/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import Format from 'typebox/format';

import { Static, Type } from 'typebox';
import { Compile } from 'typebox/compile';

import { nameSchema } from '../name';
import { SlugUtility } from '../slug';

Format.Set('sluggable', (value): boolean => {
    try {
        SlugUtility.buildSlug(value);
    } catch {
        return false;
    }

    return true;
});

/**
 * TypeBox schema for a {@link Sluggable}.
 *
 * @remarks A well-formed {@link Sluggable} must fulfill the following requirements:
 * - Must be a well-formed {@link Name}.
 * - Must convert to a well-formed {@link Slug}.
 *
 * @see {@link nameSchema}
 * @see {@link SlugUtility.buildSlug}
 */
export const sluggableSchema = Type.Intersect([
    nameSchema,
    Type.String({
        format: 'sluggable'
    })
]);

/**
 * TypeBox validator for a {@link Sluggable}.
 *
 * @see {@link sluggableSchema}
 */
export const sluggableValidator = Compile(sluggableSchema);

/**
 * Type alias for a sluggable string.
 *
 * @see {@link sluggableSchema}
 *
 * @deprecated
 */
export type Sluggable = Static<typeof sluggableSchema>;

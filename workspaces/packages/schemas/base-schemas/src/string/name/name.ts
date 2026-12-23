/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Static, Type } from 'typebox';
import { Compile } from 'typebox/compile';

import { singleLineTextSchema } from '../single-line-text';

/**
 * The maximum length of a {@link Name}.
 *
 * @deprecated
 *
 * @type {number}
 */
export const nameMaxLength: 64 = 64 as const;

/**
 * TypeBox schema for a {@link Name}.
 *
 * @remarks A well-formed {@link Name} must fulfill the following requirements:
 * - Must be a well-formed, single-line text string.
 * - Must not exceed {@link nameMaxLength} characters.
 *
 * @see {@link singleLineTextSchema}
 */
export const nameSchema = Type.Intersect([
    singleLineTextSchema,
    Type.String({
        maxLength: nameMaxLength
    })
]);

/**
 * TypeBox validator for a {@link Name}.
 *
 * @see {@link nameSchema}
 *
 * @deprecated
 */
export const nameValidator = Compile(nameSchema);

/**
 * Type alias for a name.
 *
 * @see {@link nameSchema}
 *
 * @deprecated
 */
export type Name = Static<typeof nameSchema>;

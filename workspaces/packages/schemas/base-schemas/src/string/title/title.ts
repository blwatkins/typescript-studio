/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Static, Type } from 'typebox';
import { Compile } from 'typebox/compile';

import { singleLineTextSchema } from '../single-line-text';

/**
 * The maximum length of a {@link Title}.
 *
 * @deprecated
 *
 * @type {number}
 */
export const titleMaxLength: 256 = 256 as const;

/**
 * TypeBox schema for a {@link Title}.
 *
 * @remarks A well-formed {@link Title} must fulfill the following requirements:
 * - Must be a well-formed, single-line text string.
 * - Must not exceed {@link titleMaxLength} characters.
 *
 * @see {@link singleLineTextSchema}
 */
export const titleSchema = Type.Intersect([
    singleLineTextSchema,
    Type.String({
        maxLength: titleMaxLength
    })
]);

/**
 * TypeBox validator for a {@link Title}.
 *
 * @see {@link titleSchema}
 *
 * @deprecated
 */
export const titleValidator = Compile(titleSchema);

/**
 * Type alias for a title.
 *
 * @see {@link titleSchema}
 *
 * @deprecated
 */
export type Title = Static<typeof titleSchema>;

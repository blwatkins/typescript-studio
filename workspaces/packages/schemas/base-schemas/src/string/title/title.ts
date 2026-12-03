/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import Format from 'typebox/format';

import { Static, Type } from 'typebox';
import { Compile } from 'typebox/compile';

import { StringUtility } from '@blwatkins/utils';

Format.Set('title', (value): boolean => {
    return StringUtility.isSingleLineText(value);
});

/**
 * The maximum length of a {@link Title}.
 *
 * @type {number}
 */
export const titleMaxLength: 256 = 256 as const;

/**
 * TypeBox schema for a {@link Title}.
 *
 * A well-formed {@link Title} must fulfill the following requirements:
 * - Must be a well-formed single-line text string. See {@link StringUtility.isSingleLineText}.
 * - Must not exceed {@link titleMaxLength} characters.
 */
export const titleSchema = Type.String({
    format: 'title',
    maxLength: titleMaxLength
});

/**
 * TypeBox validator for a {@link Title}.
 *
 * @see {@link titleSchema}
 */
export const titleValidator = Compile(titleSchema);

/**
 * Type alias for a title.
 *
 * A well-formed {@link Title} must fulfill the following requirements:
 * - Must be a well-formed single-line text string. See {@link StringUtility.isSingleLineText}.
 * - Must not exceed {@link titleMaxLength} characters.
 *
 * @see {@link titleSchema}
 */
export type Title = Static<typeof titleSchema>;

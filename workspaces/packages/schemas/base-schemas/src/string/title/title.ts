/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import Format from 'typebox/format';

import { Static, Type } from 'typebox';

import { StringUtility } from '@blwatkins/utils';

Format.Set('title', (value): boolean => {
    return StringUtility.isSingleLineText(value);
});

/**
 * The maximum length of a {@link Title}.
 *
 * @type {number}
 */
export const maxLength: 256 = 256 as const;

/**
 * TypeBox schema for a {@link Title}.
 *
 * A valid title must fulfill the following requirements:
 * - Must be a single line of text. See {@link StringUtility.isSingleLineText}.
 * - Must not exceed {@link maxLength} characters.
 */
export const titleSchema = Type.String({
    format: 'title',
    maxLength
});

/**
 * Interface for a title.
 *
 * @see {@link titleSchema}
 *
 * A valid title must fulfill the following requirements:
 * - Must be a single line of text. See {@link StringUtility.isSingleLineText}.
 * - Must not exceed {@link maxLength} characters.
 */
export type Title = Static<typeof titleSchema>;

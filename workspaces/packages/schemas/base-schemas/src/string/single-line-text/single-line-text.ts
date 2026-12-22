/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Static } from 'typebox';

import { SingleLineUtility, StringUtility } from '@blwatkins/utils';

import { FormatRegistry } from '../../format-registry';

/**
 * TypeBox schema for a {@link SingleLineText} string.
 *
 * @see {@link StringUtility.isString}
 * @see {@link SingleLineUtility.isSingleLineText}
 */
export const singleLineTextSchema = FormatRegistry.register('single-line-text', (value): boolean => {
    return StringUtility.isString(value) && SingleLineUtility.isSingleLineText(value);
});

/**
 * Type alias for a well-formed, single-line text string.
 *
 * @see {@link singleLineTextSchema}
 */
export type SingleLineText = Static<typeof singleLineTextSchema>;

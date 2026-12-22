/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import Format from 'typebox/format';

import { Type } from 'typebox';

import { SingleLineUtility, StringUtility } from '@blwatkins/utils';

Format.Set('single-line-text', (value): boolean => {
    return StringUtility.isString(value) && SingleLineUtility.isSingleLineText(value);
});

/**
 * TypeBox schema for a well-formed, single-line text string.
 *
 * @see {@link StringUtility.isString}
 * @see {@link SingleLineUtility.isSingleLineText}
 */
export const singleLineTextSchema = Type.String({
    format: 'single-line-text'
});

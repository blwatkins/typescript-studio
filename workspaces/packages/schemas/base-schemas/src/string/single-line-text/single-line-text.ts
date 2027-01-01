/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { TString } from 'typebox';

import { SingleLineUtility, StringUtility } from '@blwatkins/utils';

import { FormatRegistry } from '../../format-registry';

/**
 * TypeBox schema for a well-formed, single-line text string.
 *
 * @see {@link StringUtility.isString}
 * @see {@link SingleLineUtility.isSingleLineText}
 *
 * @type {TString}
 */
export const singleLineTextSchema: TString = FormatRegistry.register('single-line-text', (value: string): boolean => {
    return StringUtility.isString(value) && SingleLineUtility.isSingleLineText(value);
});

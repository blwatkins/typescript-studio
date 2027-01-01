/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { TString } from 'typebox';

import { NameUtility, StringUtility } from '@blwatkins/utils';

import { FormatRegistry } from '../../format-registry';

/**
 * TypeBox schema for a well-formed name.
 *
 * @see {@link StringUtility.isString}
 * @see {@link NameUtility.isName}
 *
 * @type {TString}
 */
export const nameSchema: TString = FormatRegistry.register('name', (value: string): boolean => {
    return StringUtility.isString(value) && NameUtility.isName(value);
});

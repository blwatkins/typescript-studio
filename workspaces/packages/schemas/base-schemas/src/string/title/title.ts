/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { TString } from 'typebox';

import { StringUtility, TitleUtility } from '@blwatkins/utils';

import { FormatRegistry } from '../../format-registry';

/**
 * TypeBox schema for a well-formed title.
 *
 * @see {@link StringUtility.isString}
 * @see {@link TitleUtility.isTitle}
 *
 * @type {TString}
 */
export const titleSchema: TString = FormatRegistry.register('title', (value: string): boolean => {
    return StringUtility.isString(value) && TitleUtility.isTitle(value);
});

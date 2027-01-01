/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { TString } from 'typebox';

import { SlugUtility, StringUtility } from '@blwatkins/utils';

import { FormatRegistry } from '../../format-registry';

/**
 * TypeBox schema for a well-formed slug.
 *
 * @see {@link StringUtility.isString}
 * @see {@link SlugUtility.isSlug}
 *
 * @type {TString}
 */
export const slugSchema: TString = FormatRegistry.register('slug', (value: string): boolean => {
    return StringUtility.isString(value) && SlugUtility.isSlug(value);
});

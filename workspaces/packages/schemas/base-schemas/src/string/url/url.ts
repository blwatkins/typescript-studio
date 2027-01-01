/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import Format from 'typebox/format';

import { TString } from 'typebox';
import { Compile } from 'typebox/compile';

import { StringUtility } from '@blwatkins/utils';

import { FormatRegistry } from '../../format-registry';

/**
 * TypeBox schema for a well-formed URL.
 *
 * @see {@link StringUtility.isString}
 *
 * @type {TString}
 */
export const urlSchema: TString = FormatRegistry.register('url', (value: string): boolean => {
    return StringUtility.isString(value)
        && Format.IsUrl(value)
        && URL.canParse(value)
        && ['http:', 'https:'].includes((new URL(value)).protocol);
});

/**
 * TypeBox validator for a URL string.
 *
 * @see {@link urlSchema}
 */
export const urlValidator = Compile(urlSchema);

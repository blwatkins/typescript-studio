/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import Format from 'typebox/format';

import { TString } from 'typebox';
import { Compile } from 'typebox/compile';

import { StringUtility } from '@blwatkins/utils';

import { FormatRegistry } from '../../format-registry';

/**
 * TypeBox schema for a well-formed URL.
 *
 * @remarks A well-formed URL must fulfill the following requirements:
 * - Must be an absolute URL that {@link URL.parse} can parse.
 * - Must use the `http` or `https` protocol.
 *
 * @see {@link StringUtility.isString}
 *
 * @type {TString}
 */
export const urlSchema: TString = FormatRegistry.register('url', (value: string): boolean => {
    return StringUtility.isString(value)
        && Format.IsUrl(value)
        && ['http:', 'https:'].includes(URL.parse(value)?.protocol ?? '');
});

/**
 * TypeBox validator for a well-formed URL.
 *
 * @see {@link urlSchema}
 */
export const urlValidator = Compile(urlSchema);

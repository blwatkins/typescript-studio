/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { TString } from 'typebox';

import { HexColorUtility, StringUtility } from '@blwatkins/utils';

import { FormatRegistry } from '../../format-registry';

/**
 * TypeBox schema for a well-formed RGB hex color string.
 *
 * @see {@link StringUtility.isString}
 * @see {@link HexColorUtility.isHexColorRGB}
 *
 * @type {TString}
 */
export const hexColorRGBSchema: TString = FormatRegistry.register('hex-color-rgb', (value: string): boolean => {
    return StringUtility.isString(value) && HexColorUtility.isHexColorRGB(value);
});

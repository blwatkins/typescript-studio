/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import Format from 'typebox/format';

import { Type } from 'typebox';

import { HexColorUtility } from '@blwatkins/utils';

Format.Set('hex-color-rgb', (value): boolean => {
    return HexColorUtility.isHexColorRGB(value);
});

/**
 * TypeBox schema for a well-formed hex color RGB string.
 *
 * @see {@link HexColorUtility.isHexColorRGB}
 */
export const hexColorRGBSchema = Type.String({
    format: 'hex-color-rgb'
});

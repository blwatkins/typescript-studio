/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Static, TString } from 'typebox';

import { HexColorUtility, StringUtility } from '@blwatkins/utils';

import { FormatRegistry } from '../../format-registry';

/**
 * TypeBox schema for a well-formed RGB hex color string.
 *
 * @see {@link StringUtility.isString}
 * @see {@link HexColorUtility.isHexColorRGB}
 */
export const hexColorRGBSchema: TString = FormatRegistry.register('hex-color-rgb', (value: string): boolean => {
    return StringUtility.isString(value) && HexColorUtility.isHexColorRGB(value);
});

/**
 * Type alias for an RGB hex color.
 *
 * @see {@link hexColorRGBSchema}
 *
 * @deprecated
 */
export type HexColorRGB = Static<typeof hexColorRGBSchema>;

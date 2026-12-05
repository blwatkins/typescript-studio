/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import Format from 'typebox/format';

import { Static, Type } from 'typebox';

import { HexColorUtility } from '@blwatkins/utils';

Format.Set('hex-color-rgb', (value): boolean => {
    return HexColorUtility.isHexColorRGB(value) && value.toUpperCase() === value;
});

/**
 * TypeBox schema for a well-formed RGB hex color string.
 *
 * @remarks A well-formed RGB hex color string must fulfill the following requirements:
 * - Must be a string.
 * - Must be a well-formed RGB hex color (#RRGGBB).
 * - Must have consistent casing for all alphabetic characters.
 *
 * @see {@link HexColorUtility.isHexColorRGB}
 */
export const hexColorRGBSchema = Type.String({
    format: 'hex-color-rgb'
});

/**
 * Type alias for an RGB hex color.
 *
 * @see {@link hexColorRGBSchema}
 */
export type HexColorRGB = Static<typeof hexColorRGBSchema>;

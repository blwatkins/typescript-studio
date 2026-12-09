/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import Format from 'typebox/format';

import { Static, Type } from 'typebox';
import { Compile } from 'typebox/compile';

import { slugSchema } from '@blwatkins/base-schemas';
import { HexColorUtility } from '@blwatkins/utils';

Format.Set('palette-color-slug', (value): boolean => {
    return HexColorUtility.isHexColorRGB(`#${value}`);
});

/**
 * TypeBox schema for a {@link PaletteColorSlug}.
 *
 * @remarks A well-formed {@link PaletteColorSlug} must fulfill the following requirements:
 * - Must be a well-formed {@link Slug}.
 * - Must be a well-formed {@link HexColorRGB} when prepended with a hash symbol (`#`).
 *
 * @see {@link slugSchema}
 */
export const paletteColorSlugSchema = Type.Intersect([
    slugSchema,
    Type.String({ format: 'palette-color-slug' })
]);

/**
 * TypeBox validator for a {@link PaletteColorSlug}.
 *
 * @see {@link paletteColorSlugSchema}
 */
export const paletteColorSlugValidator = Compile(paletteColorSlugSchema);

/**
 * Type alias for a {@link PaletteColor} slug.
 *
 * @see {@link paletteColorSlugSchema}
 */
export type PaletteColorSlug = Static<typeof paletteColorSlugSchema>;

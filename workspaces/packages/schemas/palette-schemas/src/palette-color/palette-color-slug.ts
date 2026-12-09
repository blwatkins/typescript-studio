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

export const paletteColorSlugSchema = Type.Intersect([
    slugSchema,
    Type.String({format: 'palette-color-slug'})
]);

export const paletteColorSlugValidator = Compile(paletteColorSlugSchema);

export type PaletteColorSlug = Static<typeof paletteColorSlugSchema>;

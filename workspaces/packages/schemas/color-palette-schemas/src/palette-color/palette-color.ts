/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Static, Type } from 'typebox';
import { Compile } from 'typebox/compile';

import { hexColorRGBSchema, nameSchema, urlSourceSchema } from '@blwatkins/base-schemas';

export const paletteColorSchema = Type.Object({
    hex: Type.Readonly(hexColorRGBSchema),
    name: Type.Readonly(Type.Optional(nameSchema)),
    sources: Type.Readonly(Type.Optional(Type.Array(urlSourceSchema)))
}, { additionalProperties: false });

export const paletteColorValidator = Compile(paletteColorSchema);

export type PaletteColor = Static<typeof paletteColorSchema>;

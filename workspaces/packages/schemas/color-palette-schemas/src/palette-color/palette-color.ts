/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Static, Type } from 'typebox';
import { Compile } from 'typebox/compile';

import { hexColorRGBSchema, singleLineTextSchema, urlSourceSchema } from '@blwatkins/base-schemas';

export const paletteColorSchema = Type.Object({
    hex: Type.Readonly(hexColorRGBSchema),
    name: Type.Readonly(Type.Optional(singleLineTextSchema)), // TODO - nameSchema to limit the length of the name to 64.
    sources: Type.Readonly(Type.Optional(Type.Array(urlSourceSchema)))
}, { additionalProperties: false });

export const paletteColorValidator = Compile(paletteColorSchema);

export type PaletteColor = Static<typeof paletteColorSchema>;

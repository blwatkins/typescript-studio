/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Static, Type } from 'typebox';
import { Compile } from 'typebox/compile';

import { urlSchema } from '../url';

export const paletteColorSchema = Type.Object({
        hex: Type.Readonly(Type.String({
            format: 'hexRGB',
        })),
        name: Type.Readonly(Type.Optional(Type.String({
            format: 'name',
        }))),
        sources: Type.Readonly(Type.Optional(Type.Array(urlSchema))),
    },
    { additionalProperties: false }
);

export const paletteColorValidator = Compile(paletteColorSchema);

export type PaletteColor = Static<typeof paletteColorSchema>;

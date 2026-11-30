/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Static, Type } from 'typebox';
import { Compile } from 'typebox/compile';
import { urlSchema } from '../url';

export const paletteColorSchema = Type.Object({
        hex: Type.String(),
        name: Type.String(),
        sources: Type.Array(urlSchema),
    },
    { additionalProperties: false }
);

export const paletteColorValidator = Compile(paletteColorSchema);

export type PaletteColor = Static<typeof paletteColorSchema>;

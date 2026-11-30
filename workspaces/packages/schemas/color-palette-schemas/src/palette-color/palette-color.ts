/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Static, Type } from 'typebox';
import { Compile } from 'typebox/compile';

export const paletteColorSchema = Type.Object({});

export const paletteColorValidator = Compile(paletteColorSchema);

export type PaletteColor = Static<typeof paletteColorSchema>;

/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Static, Type } from 'typebox';
import { Compile } from 'typebox/compile';

import { nameSchema, urlSourceSchema } from '@blwatkins/base-schemas';

import { paletteColorSchema } from '../palette-color';

/**
 * TypeBox schema for a {@link Palette}.
 *
 * @remarks A well-formed {@link Palette} must fulfill the following requirements:
 * - Must have a name.
 * - Must have at least two unique colors.
 * - Must have a boolean value for isGradient.
 * - Must have well-formed {@link URLSource} objects, if provided.
 *
 * @see {@link nameSchema}
 * @see {@link paletteColorSchema}
 * @see {@link urlSourceSchema}
 */
export const paletteSchema = Type.Object({
    name: Type.Readonly(nameSchema),
    colors: Type.Readonly(Type.Array(paletteColorSchema, {
        minItems: 2,
        uniqueItems: true
    })),
    isGradient: Type.Readonly(Type.Boolean()),
    sources: Type.Readonly(Type.Optional(Type.Array(urlSourceSchema)))
}, { additionalProperties: false });

/**
 * TypeBox validator for a {@link Palette}.
 *
 * @see {@link paletteSchema}
 */
export const paletteValidator = Compile(paletteSchema);

/**
 * Type alias for a palette.
 *
 * @see {@link paletteSchema}
 */
export type Palette = Static<typeof paletteSchema>;

/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Static, Type } from 'typebox';
import { Compile } from 'typebox/compile';

import { sluggableSchema, urlSourceSchema } from '@blwatkins/base-schemas';

import { paletteColorSchema } from '../palette-color';

/**
 * TypeBox schema for a {@link Palette}.
 *
 * @remarks A well-formed {@link Palette} must fulfill the following requirements:
 * - Must have a well-formed, sluggable name.
 * - Must have at least two colors.
 * - Must specify whether the palette is a gradient.
 * - Must have at least one well-formed {@link URLSource} object, if provided.
 *
 * @see {@link sluggableSchema}
 * @see {@link paletteColorSchema}
 * @see {@link urlSourceSchema}
 */
export const paletteSchema = Type.Object({
    name: Type.Readonly(sluggableSchema),
    colors: Type.Readonly(Type.Array(paletteColorSchema, {
        minItems: 2
    })),
    isGradient: Type.Readonly(Type.Boolean()),
    sources: Type.Readonly(Type.Optional(Type.Array(urlSourceSchema, {
        minItems: 1
    })))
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

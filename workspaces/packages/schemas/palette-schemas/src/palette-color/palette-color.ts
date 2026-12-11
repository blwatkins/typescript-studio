/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Static, Type } from 'typebox';
import { Compile } from 'typebox/compile';

import { hexColorRGBSchema, sluggableSchema, urlSourceSchema } from '@blwatkins/base-schemas';

/**
 * TypeBox schema for a {@link PaletteColor}.
 *
 * @remarks A well-formed {@link PaletteColor} must fulfill the following requirements:
 * - Must have a well-formed RGB hex color (#RRGGBB).
 * - Must have a well-formed, sluggable name, if provided.
 * - Must have at least one well-formed {@link URLSource} object, if provided.
 *
 * @see {@link hexColorRGBSchema}
 * @see {@link sluggableSchema}
 * @see {@link urlSourceSchema}
 */
export const paletteColorSchema = Type.Object({
    hex: Type.Readonly(hexColorRGBSchema),
    name: Type.Readonly(Type.Optional(sluggableSchema)),
    sources: Type.Readonly(Type.Optional(Type.Array(urlSourceSchema, {
        minItems: 1
    })))
}, { additionalProperties: false });

/**
 * TypeBox validator for a {@link PaletteColor}.
 *
 * @see {@link paletteColorSchema}
 */
export const paletteColorValidator = Compile(paletteColorSchema);

/**
 * Type alias for a palette color.
 *
 * @see {@link paletteColorSchema}
 */
export type PaletteColor = Static<typeof paletteColorSchema>;

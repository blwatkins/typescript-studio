/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { Static, Type } from 'typebox';
import { Compile } from 'typebox/compile';

import { titleSchema, urlSchema } from '../string';

/**
 * TypeBox schema for a {@link URLSource}.
 *
 * @remarks A well-formed {@link URLSource} must fulfill the following requirements:
 * - Must have a well-formed URL.
 * - Must have a well-formed title, if provided.
 *
 * @see {@link urlSchema}
 * @see {@link titleSchema}
 */
export const urlSourceSchema = Type.Object({
    url: Type.Readonly(urlSchema),
    title: Type.Readonly(Type.Optional(titleSchema))
}, { additionalProperties: false });

/**
 * TypeBox validator for a {@link URLSource}.
 *
 * @see {@link urlSourceSchema}
 */
export const urlSourceValidator = Compile(urlSourceSchema);

/**
 * Type alias for a URL source.
 *
 * @see {@link urlSourceSchema}
 */
export type URLSource = Static<typeof urlSourceSchema>;

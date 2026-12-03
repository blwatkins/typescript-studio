/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Static, Type } from 'typebox';
import { Compile } from 'typebox/compile';

import { titleSchema } from '../string';

/**
 * TypeBox schema for a {@link URLSource}.
 *
 * A well-formed {@link URLSource} must fulfill the following requirements:
 * - Must have a well-formed URL.
 * - Must have a well-formed title, if provided. See {@link titleSchema}.
 */
export const urlSourceSchema = Type.Object({
    url: Type.String({
        format: 'url'
    }),
    title: Type.Optional(titleSchema)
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
 * A well-formed {@link URLSource} must fulfill the following requirements:
 * - Must have a well-formed URL.
 * - Must have a well-formed title, if provided. See {@link titleSchema}.
 *
 * @see {@link urlSourceSchema}
 */
export type URLSource = Static<typeof urlSourceSchema>;

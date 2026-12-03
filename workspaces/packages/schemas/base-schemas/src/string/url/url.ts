/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Type } from 'typebox';
import { Compile } from 'typebox/compile';

/**
 * TypeBox schema for a URL string.
 *
 * @remarks A well-formed URL must fulfill the following requirements:
 * - Must be a string that the built-in `URL` class can parse.
 */
export const urlSchema = Type.String({
    format: 'url'
});

/**
 * TypeBox validator for a URL string.
 *
 * @see {@link urlSchema}
 */
export const urlValidator = Compile(urlSchema);

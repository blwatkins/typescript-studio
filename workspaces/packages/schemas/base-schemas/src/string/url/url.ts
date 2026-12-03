/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Type } from 'typebox';
import { Compile } from 'typebox/compile';

/**
 * TypeBox schema for a URL string.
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

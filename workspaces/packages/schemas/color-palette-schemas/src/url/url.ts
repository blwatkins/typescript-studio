/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Static, Type } from 'typebox';
import { Compile } from 'typebox/compile';

export const urlSchema = Type.Object({
        url: Type.String(),
        title: Type.String()
    },
    { additionalProperties: false }
);

export const urlColorValidator = Compile(urlSchema);

export type URL = Static<typeof urlSchema>;

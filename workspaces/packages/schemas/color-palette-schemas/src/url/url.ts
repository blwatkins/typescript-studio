/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Type } from 'typebox';

export const urlSchema = Type.Object({
        url: Type.String({
            format: 'url'
        }),
        title: Type.Optional(Type.String({
            format: 'title'
        }))
    },
    { additionalProperties: false }
);

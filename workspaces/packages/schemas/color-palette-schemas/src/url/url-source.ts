/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Static, Type } from 'typebox';
import { Compile } from 'typebox/compile';

import '@blwatkins/utils';

export const urlSourceSchema = Type.Object({
    url: Type.String({
        format: 'url'
    }),
    title: Type.Optional(Type.String({
        format: 'title'
    }))
}, { additionalProperties: false });

export const URLSourceValidator = Compile(urlSourceSchema);

export type URLSource = Static<typeof urlSourceSchema>;

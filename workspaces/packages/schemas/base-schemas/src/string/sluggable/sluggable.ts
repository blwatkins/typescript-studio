/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Static, TString } from 'typebox';

import { SluggableUtility, StringUtility } from '@blwatkins/utils';

import { FormatRegistry } from '../../format-registry';

/**
 * TypeBox schema for a {@link Sluggable} string.
 *
 * @see {@link StringUtility.isString}
 * @see {@link SluggableUtility.isSluggable}
 */
export const sluggableSchema: TString = FormatRegistry.register('sluggable', (value: string): boolean => {
    return StringUtility.isString(value) && SluggableUtility.isSluggable(value);
});

/**
 * Type alias for a sluggable string.
 *
 * @see {@link sluggableSchema}
 *
 * @deprecated
 */
export type Sluggable = Static<typeof sluggableSchema>;

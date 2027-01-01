/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { TString } from 'typebox';

import { SluggableUtility, StringUtility } from '@blwatkins/utils';

import { FormatRegistry } from '../../format-registry';

/**
 * TypeBox schema for a sluggable string.
 *
 * @see {@link StringUtility.isString}
 * @see {@link SluggableUtility.isSluggable}
 *
 * @type {TString}
 */
export const sluggableSchema: TString = FormatRegistry.register('sluggable', (value: string): boolean => {
    return StringUtility.isString(value) && SluggableUtility.isSluggable(value);
});

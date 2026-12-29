/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { colornames } from 'color-name-list';

import { ArrayColorNamesSource, ColorNamesCache, ColorNamesSource } from '@blwatkins/color-utils';

const source: ColorNamesSource = new ArrayColorNamesSource(colornames);

export const colorNamesCache = new ColorNamesCache(source);

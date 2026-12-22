/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { TString, Type } from 'typebox';
import { Format } from 'typebox/format';

import { FunctionUtility, SluggableUtility, StringUtility } from '@blwatkins/utils';

export class FormatRegistry {
    public static register(formatSlug: string, formatValidator: (value: string) => boolean): TString {
        StringUtility.assertString(formatSlug, 'formatSlug must be a string.');
        // TODO - formatSlug must be a slug
        SluggableUtility.assertSluggable(formatSlug, 'formatSlug must be sluggable.');
        FunctionUtility.assertFunction(formatValidator, 'formatValidator must be a function.');
        Format.Set(formatSlug, formatValidator);
        return Type.String({ format: formatSlug });
    }
}

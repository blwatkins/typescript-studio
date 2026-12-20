/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { StaticInstanceError, StringFormatError, throwError } from '../../error';

import { SingleLineUtility } from '../single-line';
import { StringUtility } from '../string-utility';

const regularExpressions = {
    slugCharacter: /[a-z0-9]/
};

export class SluggableUtility {
    /**
     * Private constructor.
     *
     * @throws {StaticInstanceError} When the class is instantiated.
     * {@link SluggableUtility} is a static class and cannot be instantiated.
     *
     * @private
     */
    private constructor() {
        throw new StaticInstanceError('SluggableUtility is a static class and cannot be instantiated.');
    }

    public static isSluggable(input: unknown): input is string {
        if (!StringUtility.isString(input) || !SingleLineUtility.isSingleLineText(input)) {
            return false;
        }

        return regularExpressions.slugCharacter.test(input.toLowerCase().normalize('NFD'));
    }

    public static assertSluggable(input: unknown, message?: string): asserts input is string {
        if (!SluggableUtility.isSluggable(input)) {
            throwError(StringFormatError, 'Expected a sluggable string.', message);
        }
    }
}

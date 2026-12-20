/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { StaticInstanceError, StringFormatError, throwError } from '../../error';

import { TextUtility } from '../text';

const regularExpressions = {
    singleLine: /^\S+(?:\u0020\S+)*$/,
    singleLineLowercase: /^[^\s\p{Lu}]+(?:\u0020[^\s\p{Lu}]+)*$/u,
    singleLineUppercase: /^[^\s\p{Ll}]+(?:\u0020[^\s\p{Ll}]+)*$/u
};

/**
 * Static properties and methods for validating single-line text strings.
 *
 * This class is static and cannot be instantiated.
 */
export class SingleLineTextUtility {
    /**
     * Private constructor.
     *
     * @throws {StaticInstanceError} When the class is instantiated.
     * {@link SingleLineTextUtility} is a static class and cannot be instantiated.
     *
     * @private
     */
    private constructor() {
        throw new StaticInstanceError('SingleLineTextUtility is a static class and cannot be instantiated.');
    }

    public static get singleLine(): RegExp {
        return regularExpressions.singleLine;
    }

    public static get singleLineLowercase(): RegExp {
        return regularExpressions.singleLineLowercase;
    }

    public static get singleLineUppercase(): RegExp {
        return regularExpressions.singleLineUppercase;
    }

    public static isSingleLineText(input: string): boolean {
        return TextUtility.isText(input) && SingleLineTextUtility.singleLine.test(input);
    }

    public static assertSingleLineText(input: string, message?: string): void {
        if (!SingleLineTextUtility.isSingleLineText(input)) {
            throwError(StringFormatError, 'Expected a well-formed, single-line text string.', message);
        }
    }

    public static isSingleLineLowercaseText(input: string): boolean {
        return TextUtility.isText(input) && SingleLineTextUtility.singleLineLowercase.test(input);
    }

    public static assertSingleLineLowercaseText(input: string, message?: string): void {
        if (!SingleLineTextUtility.isSingleLineLowercaseText(input)) {
            throwError(StringFormatError, 'Expected a well-formed, single-line, lowercase text string.', message);
        }
    }

    public static isSingleLineUppercaseText(input: string): boolean {
        return TextUtility.isText(input) && SingleLineTextUtility.singleLineUppercase.test(input);
    }

    public static assertSingleLineUppercaseText(input: string, message?: string): void {
        if (!SingleLineTextUtility.isSingleLineUppercaseText(input)) {
            throwError(StringFormatError, 'Expected a well-formed, single-line, uppercase text string.', message);
        }
    }
}

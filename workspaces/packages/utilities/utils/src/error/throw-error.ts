/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { FunctionUtility } from '../function';
import { SingleLineUtility, StringUtility } from '../string';

/**
 * A constructor that builds an {@link Error}.
 */
export type ErrorConstructor = new (message?: string) => Error;

/**
 * Throws an {@link Error}.
 *
 * @see {@link FunctionUtility.assertFunction}
 *
 * @param {ErrorConstructor} ErrorType
 * @param {string} [defaultMessage]
 * @param {string} [customMessage]
 *
 * @returns {never}
 *
 * @throws {PrimitiveTypeError} When `ErrorType` is not a function.
 */
export function throwError(ErrorType: ErrorConstructor, defaultMessage?: string, customMessage?: string): never {
    FunctionUtility.assertFunction(ErrorType, 'ErrorType must be a function.');

    if (StringUtility.isString(customMessage) && SingleLineUtility.isSingleLineText(customMessage)) {
        throw new ErrorType(customMessage);
    }

    if (StringUtility.isString(defaultMessage) && SingleLineUtility.isSingleLineText(defaultMessage)) {
        throw new ErrorType(defaultMessage);
    }

    throw new ErrorType();
}

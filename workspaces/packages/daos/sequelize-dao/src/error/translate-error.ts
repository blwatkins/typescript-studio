/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import {
    BaseError,
    ConnectionError,
    ForeignKeyConstraintError,
    UniqueConstraintError,
    ValidationError
} from 'sequelize';

import {
    DataAccessConnectionError,
    DataAccessError,
    DuplicateEntryError,
    EntryReferenceError,
    EntryValidationError
} from '@blwatkins/dao';

/**
 * Translates a Sequelize error into a {@link DataAccessError}.
 * All other errors pass through unchanged.
 *
 * @param {unknown} error
 *
 * @returns {unknown} The translated error, or the original error when it is not a Sequelize error.
 */
export function translateError(error: unknown): unknown {
    if (error instanceof ForeignKeyConstraintError) {
        return new EntryReferenceError(EntryReferenceError.defaultMessage, { cause: error });
    }

    if (error instanceof UniqueConstraintError) {
        return new DuplicateEntryError(DuplicateEntryError.defaultMessage, { cause: error });
    }

    if (error instanceof ValidationError) {
        return new EntryValidationError(EntryValidationError.defaultMessage, { cause: error });
    }

    if (error instanceof ConnectionError) {
        return new DataAccessConnectionError(DataAccessConnectionError.defaultMessage, { cause: error });
    }

    if (error instanceof BaseError) {
        return new DataAccessError(DataAccessError.defaultMessage, { cause: error });
    }

    return error;
}

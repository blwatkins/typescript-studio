/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { EntryValidationError } from './entry-validation-error';

/**
 * An error thrown when a data access entry duplicates an existing entry.
 */
export class DuplicateEntryError extends EntryValidationError {
    /**
     * Public constructor.
     *
     * @param {string} [message]
     * @param {ErrorOptions} [options]
     *
     * @public
     */
    public constructor(message: string = DuplicateEntryError.defaultMessage, options?: ErrorOptions) {
        super(message, options);
        this.name = 'DuplicateEntryError';
    }

    /**
     * Gets the default error message for {@link DuplicateEntryError}.
     *
     * @returns {string}
     *
     * @public
     * @override
     */
    public static override get defaultMessage(): string {
        return 'Data access entry duplicates an existing entry.';
    }
}

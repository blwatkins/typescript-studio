/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { DataAccessError } from '../data-access-error';

/**
 * An error thrown when a data access entry is invalid or malformed.
 */
export class EntryValidationError extends DataAccessError {
    /**
     * Public constructor.
     *
     * @param {string} [message]
     * @param {ErrorOptions} [options]
     *
     * @public
     */
    public constructor(message: string = EntryValidationError.defaultMessage, options?: ErrorOptions) {
        super(message, options);
        this.name = 'EntryValidationError';
    }

    /**
     * Gets the default error message for {@link EntryValidationError}.
     *
     * @returns {string}
     *
     * @public
     * @override
     */
    public static override get defaultMessage(): string {
        return 'Data access entry is invalid or malformed.';
    }
}

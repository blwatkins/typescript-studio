/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { EntryValidationError } from './entry-validation-error';

/**
 * An error thrown when a data access entry contains an invalid or malformed reference.
 */
export class EntryReferenceError extends EntryValidationError {
    /**
     * Public constructor.
     *
     * @param {string} [message]
     * @param {ErrorOptions} [options]
     *
     * @public
     */
    public constructor(message: string = EntryReferenceError.defaultMessage, options?: ErrorOptions) {
        super(message, options);
        this.name = 'EntryReferenceError';
    }

    /**
     * Gets the default error message for {@link EntryReferenceError}.
     *
     * @returns {string}
     *
     * @public
     * @override
     */
    public static override get defaultMessage(): string {
        return 'Data access reference is invalid or malformed.';
    }
}

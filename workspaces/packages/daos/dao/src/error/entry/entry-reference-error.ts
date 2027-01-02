/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { DataAccessError } from '../data-access-error';

/**
 * An error thrown when a data access entry references a non-existent entry or is still referenced by another entry.
 */
export class EntryReferenceError extends DataAccessError {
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
        return 'Data access entry references a non-existent entry or is still referenced by another entry.';
    }
}

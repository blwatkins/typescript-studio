/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { DataAccessError } from './data-access-error';

/**
 * An error thrown when a data access object cannot connect to its source.
 */
export class DataAccessConnectionError extends DataAccessError {
    /**
     * Public constructor.
     *
     * @param {string} [message]
     * @param {ErrorOptions} [options]
     *
     * @public
     */
    public constructor(message: string = DataAccessConnectionError.defaultMessage, options?: ErrorOptions) {
        super(message, options);
        this.name = 'DataAccessConnectionError';
    }

    /**
     * Gets the default error message for {@link DataAccessConnectionError}.
     *
     * @returns {string}
     *
     * @public
     * @override
     */
    public static override get defaultMessage(): string {
        return 'Data access source could not be reached.';
    }
}

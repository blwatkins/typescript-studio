/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { DataAccessError } from './data-access-error';

/**
 * An error thrown when a data access object configuration is missing or not well-formed.
 */
export class DataAccessConfigurationError extends DataAccessError {
    /**
     * Public constructor.
     *
     * @param {string} [message]
     * @param {ErrorOptions} [options]
     *
     * @public
     */
    public constructor(message: string = DataAccessConfigurationError.defaultMessage, options?: ErrorOptions) {
        super(message, options);
        this.name = 'DataAccessConfigurationError';
    }

    /**
     * Gets the default error message for {@link DataAccessConfigurationError}.
     *
     * @returns {string}
     *
     * @public
     * @override
     */
    public static override get defaultMessage(): string {
        return 'Data access configuration is missing or not well-formed.';
    }
}

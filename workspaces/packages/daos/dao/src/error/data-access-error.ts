/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

/**
 * An error thrown when an error occurs with a data access object.
 */
export class DataAccessError extends Error {
    /**
     * Public constructor.
     *
     * @param {string} [message]
     * @param {ErrorOptions} [options]
     *
     * @public
     */
    public constructor(message: string = DataAccessError.defaultMessage, options?: ErrorOptions) {
        super(message, options);
        this.name = 'DataAccessError';
    }

    /**
     * Gets the default error message for {@link DataAccessError}.
     *
     * @returns {string}
     *
     * @public
     */
    public static get defaultMessage(): string {
        return 'Data access failed.';
    }
}

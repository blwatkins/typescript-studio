/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

/**
 * An error thrown when an operation is not supported.
 */
export class UnsupportedOperationError extends Error {
    /**
     * Public constructor.
     *
     * @param {string} [message]
     *
     * @public
     */
    public constructor(message: string = UnsupportedOperationError.defaultMessage) {
        super(message);
        this.name = 'UnsupportedOperationError';
    }

    /**
     * Gets the default error message for {@link UnsupportedOperationError}.
     *
     * @returns {string}
     *
     * @public
     */
    public static get defaultMessage(): string {
        return 'Operation is not supported.';
    }
}

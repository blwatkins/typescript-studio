/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

/**
 * An error thrown when an access object configuration is missing or not well-formed.
 */
export class AccessConfigurationError extends Error {
    /**
     * Public constructor.
     *
     * @param {string} [message]
     *
     * @public
     */
    public constructor(message: string = AccessConfigurationError.defaultMessage) {
        super(message);
        this.name = 'AccessConfigurationError';
    }

    /**
     * Gets the default error message for {@link AccessConfigurationError}.
     *
     * @returns {string}
     *
     * @public
     */
    public static get defaultMessage(): string {
        return 'Configuration is missing or not well-formed.';
    }
}

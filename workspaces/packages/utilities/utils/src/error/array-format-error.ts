/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

/**
 * An error thrown when an array input does not match the expected format.
 */
export class ArrayFormatError extends RangeError {
    /**
     * Public constructor.
     *
     * @param {string} [message]
     *
     * @public
     */
    public constructor(message: string = ArrayFormatError.defaultMessage) {
        super(message);
        this.name = 'ArrayFormatError';
    }

    /**
     * Gets the default error message for {@link ArrayFormatError}.
     *
     * @returns {string}
     *
     * @public
     */
    public static get defaultMessage(): string {
        return 'Input does not match array format requirements.';
    }
}

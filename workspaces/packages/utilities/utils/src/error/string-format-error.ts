/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

/**
 * An error thrown when a string input does not match the expected format.
 */
export class StringFormatError extends RangeError {
    /**
     * Public constructor.
     *
     * @param {string} [message]
     *
     * @public
     */
    public constructor(message: string = StringFormatError.defaultMessage) {
        super(message);
        this.name = 'StringFormatError';
    }

    /**
     * Gets the default error message for {@link StringFormatError}.
     *
     * @returns {string}
     *
     * @public
     */
    public static get defaultMessage(): string {
        return 'Input does not match string format requirements.';
    }
}

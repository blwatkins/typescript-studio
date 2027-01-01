/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

/**
 * An error thrown when an input type is not supported.
 * This error is typically used when the input type does not conform to any type in a union.
 */
export class UnsupportedTypeError extends TypeError {
    /**
     * Public constructor.
     *
     * @param {string} [message]
     *
     * @public
     */
    public constructor(message: string = UnsupportedTypeError.defaultMessage) {
        super(message);
        this.name = 'UnsupportedTypeError';
    }

    /**
     * Gets the default error message for {@link UnsupportedTypeError}.
     *
     * @returns {string}
     *
     * @public
     */
    public static get defaultMessage(): string {
        return 'Input type is not supported.';
    }
}

/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

/**
 * The minimum port number that can be used.
 *
 * @type {1024}
 */
export const minPort: 1024 = 1024 as const;

/**
 * The maximum port number that can be used.
 *
 * @type {65535}
 */
export const maxPort: 65535 = 65535 as const;

/**
 * Is `input` a usable port number?
 *
 * @remarks A usable port is an integer between {@link minPort} and {@link maxPort}.
 *
 * @param {unknown} input
 *
 * @returns {input is number}
 */
function isPortNumber(input: unknown): input is number {
    return typeof input === 'number'
        && Number.isInteger(input)
        && input >= minPort
        && input <= maxPort;
}

/**
 * Regular expression pattern for port numbers.
 *
 * @type {RegExp}
 */
const portPattern: RegExp = /^[1-9][0-9]{3,4}$/;

/**
 * Gets the port number from `input`, if `input` is a usable port number.
 *
 * @remarks A usable port is an integer between {@link minPort} and {@link maxPort}.
 *
 * @param {string | number | undefined} input
 *
 * @returns {number | undefined} The port number, or `undefined` if `input` cannot be parsed into a usable port number.
 */
export function getPort(input: string | number | undefined): number | undefined {
    if (isPortNumber(input)) {
        return input;
    }

    if (typeof input === 'string' && portPattern.test(input)) {
        const parsedPort: number = Number.parseInt(input, 10);

        if (isPortNumber(parsedPort)) {
            return parsedPort;
        }
    }

    return undefined;
}

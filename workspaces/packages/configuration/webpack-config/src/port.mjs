/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

/**
 * The minimum port number that can be used.
 *
 * @type {number}
 */
const MIN_PORT = 3000;

/**
 * The maximum port number that can be used.
 *
 * @type {number}
 */
const MAX_PORT = 9999;

/**
 * Is `port` a valid port number?
 *
 * @remarks For a port to be valid, it must be an integer between {@link MIN_PORT} and {@link MAX_PORT}.
 *
 * @param {unknown} port
 *
 * @returns {boolean}
 */
function isValidPortNumber(port) {
    return typeof port === 'number' && Number.isInteger(port) && port >= MIN_PORT && port <= MAX_PORT;
}

/**
 * Gets the port number.
 *
 * @param {number} [port] - Optional port number.
 * Should be an integer between 3000 and 9999.
 *
 * @returns {number | 'auto'} `port`, the value of the `WEBPACK_DEV_SERVER_PORT` environment variable, or `'auto'`.
 * - Returns `port` when it is an integer between 3000 and 9999.
 * - Returns the value of the `WEBPACK_DEV_SERVER_PORT` environment variable when it is an integer between 3000 and 9999.
 * - Otherwise, returns `'auto'`.
 */
export function getPort(port) {
    if (isValidPortNumber(port)) {
        return port;
    }

    if (process.env.WEBPACK_DEV_SERVER_PORT) {
        const parsedPort = parseInt(process.env.WEBPACK_DEV_SERVER_PORT, 10);
        if (isValidPortNumber(parsedPort)) {
            return parsedPort;
        }
    }

    return 'auto';
}

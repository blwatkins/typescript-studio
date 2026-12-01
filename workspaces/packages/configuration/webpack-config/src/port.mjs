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
 * @param {number} port
 *
 * @returns {number | string} `port`, the value of the `WEBPACK_DEV_SERVER_PORT` environment variable, or `'auto'`.
 * - If `port` is a number between 3000 and 9999, `port` will be returned.
 * - If `port` is not a number and the `WEBPACK_DEV_SERVER_PORT` environment variable is a number between 3000 and 9999, the value of the `WEBPACK_DEV_SERVER_PORT` environment variable will be returned.
 * - Otherwise, `'auto'` will be returned.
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

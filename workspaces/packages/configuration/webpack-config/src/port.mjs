/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

/**
 * The minimum port number that can be used.
 *
 * @type {number}
 */
const minPort = 3000;

/**
 * The maximum port number that can be used.
 *
 * @type {number}
 */
const maxPort = 9999;

/**
 * Regular expression pattern for port numbers.
 *
 * @type {RegExp}
 */
const portPattern = /^[0-9]{4}$/;

/**
 * Is `port` a valid port number?
 *
 * @remarks For a port to be valid, it must be an integer between {@link minPort} and {@link maxPort}.
 *
 * @param {unknown} port
 *
 * @returns {boolean}
 */
function isValidPortNumber(port) {
    return typeof port === 'number' && Number.isInteger(port) && port >= minPort && port <= maxPort;
}

/**
 * Gets the port number.
 *
 * @param {number} [port] - Port number.
 * Should be an integer between 3000 and 9999.
 *
 * @returns {number | 'auto'} `port`, the value of the `WEBPACK_DEV_SERVER_PORT` environment variable, or `'auto'`.
 * - Returns `port` when it is an integer between 3000 and 9999.
 * - Returns the value of the `WEBPACK_DEV_SERVER_PORT` environment variable when `port` is not valid and `WEBPACK_DEV_SERVER_PORT` is an integer between 3000 and 9999.
 * - Returns `'auto'` when neither `port` nor `WEBPACK_DEV_SERVER_PORT` is a valid port number.
 */
export function getPort(port) {
    if (isValidPortNumber(port)) {
        return port;
    }

    const envPort = process.env.WEBPACK_DEV_SERVER_PORT;

    if (envPort && portPattern.test(envPort)) {
        const parsedPort = Number(envPort);

        if (isValidPortNumber(parsedPort)) {
            return parsedPort;
        }
    }

    return 'auto';
}

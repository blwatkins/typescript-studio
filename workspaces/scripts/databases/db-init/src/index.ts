/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Dialect, Options, Sequelize } from 'sequelize';

import { SequelizeURLSourceDAO } from '@blwatkins/base-dao';

/**
 * @type {Sequelize}
 */
let sequelize: Sequelize;

/**
 * Gets the port number from a string.
 *
 * @param {string | undefined} portString
 *
 * @returns {number | undefined}
 */
function getPort(portString: string | undefined): number | undefined {
    if (portString !== undefined) {
        const port: number = Number.parseInt(portString, 10);

        if (Number.isNaN(port)) {
            return undefined;
        } else {
            return port;
        }
    }

    return undefined;
}

/**
 * Gets the logging settings from a string.
 *
 * @param {string | undefined} loggingString
 *
 * @returns {((...data: unknown[]) => void) | boolean}
 */
function getLogging(loggingString: string | undefined): ((...data: unknown[]) => void) | boolean {
    if (loggingString === 'true') {
        return console.log;
    }

    return false;
}

/**
 * Gets the {@link Dialect} from a string.
 *
 * @param {string | undefined} dialectString
 *
 * @returns {Dialect | undefined}
 */
function getDialect(dialectString: string | undefined): Dialect | undefined {
    if (dialectString && [
        'mysql',
        'postgres',
        'sqlite',
        'db2',
        'mariadb',
        'mssql'
    ].includes(dialectString)) {
        return dialectString as Dialect;
    }

    return undefined;
}

/**
 * Builds the configuration for the {@link Sequelize} instance.
 *
 * @returns {Options}
 */
function buildSequelizeConfiguration(): Options {
    const dialect: Dialect | undefined = getDialect(process.env['DB_DIALECT']);
    const host: string | undefined = process.env['DB_HOST'];
    const portString: string | undefined = process.env['DB_PORT'];
    const port: number | undefined = getPort(portString);
    const username: string | undefined = process.env['DB_USERNAME'];
    const password: string | undefined = process.env['DB_PASSWORD'];
    const database: string | undefined = process.env['DB_DATABASE'];
    const ssl: boolean = process.env['DB_SSL'] === 'true';
    const loggingString: string | undefined = process.env['DB_LOGGING'];
    const logging: ((...data: unknown[]) => void) | boolean = getLogging(loggingString);

    const options: Options = {
        dialect,
        host,
        username,
        password,
        database,
        port,
        logging,
        ssl
    };

    if (ssl) {
        options.dialectOptions = {
            ssl
        };
    }

    return options;
}

/**
 * Main method.
 *
 * @returns {Promise<void>}
 */
async function main(): Promise<void> {
    console.debug('SCRIPT START');
    sequelize = new Sequelize(buildSequelizeConfiguration());
    await sequelize.authenticate();
    new SequelizeURLSourceDAO(sequelize);
    await sequelize.sync({ alter: true });
}

main()
    .catch((error: unknown): void => {
        if (error instanceof Error) {
            console.error(error);
        } else {
            console.error('An unknown value was thrown.');
        }

        process.exitCode = 1;
        console.debug('SCRIPT FAILURE');
    })
    .finally(async (): Promise<void> => {
        try {
            await sequelize.close();
            console.debug('Sequelize closed.');
            console.debug('SCRIPT COMPLETE');
        } catch {
            console.error('Failed to close sequelize.');
            process.exitCode = 1;
            console.debug('SCRIPT FAILURE');
        }
    });

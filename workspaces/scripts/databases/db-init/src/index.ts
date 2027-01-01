/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Sequelize } from 'sequelize';

import { SequelizeURLSourceDAO } from '@blwatkins/base-dao';

let sequelize: Sequelize;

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

function buildSequelizeConfiguration() {
    const host: string | undefined = process.env['DB_HOST'];
    const username: string | undefined = process.env['DB_USERNAME'];
    const password: string | undefined = process.env['DB_PASSWORD'];
    const database: string | undefined = process.env['DB_DATABASE'];
    const portString: string | undefined = process.env['DB_PORT'];
    const port: number | undefined = getPort(portString);
    const logging: boolean = process.env['DB_LOGGING'] === 'true';

    return {
        host,
        username,
        password,
        database,
        port,
        logging
    };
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
    const urlSourceDAO = new SequelizeURLSourceDAO(sequelize);
    console.debug(urlSourceDAO);
}

main()
    .then(async (): Promise<void> => {
        try {
            await sequelize.close();
            console.debug('Sequelize closed.');
            console.debug('SCRIPT COMPLETE');
        } catch {
            console.error('Failed to close sequelize.');
            process.exitCode = 1;
        }
    })
    .catch((error: unknown): void => {
        if (error instanceof Error) console.error(error);
        process.exitCode = 1;
        console.debug('SCRIPT FAILURE');
    });

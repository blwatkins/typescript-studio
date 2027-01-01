/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Sequelize } from 'sequelize';

import { SequelizeURLSourceDAO } from '@blwatkins/base-dao';

let sequelize: Sequelize;

/**
 * Main method.
 *
 * @returns {Promise<void>}
 */
async function main(): Promise<void> {
    console.debug('SCRIPT START');
    sequelize = new Sequelize();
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

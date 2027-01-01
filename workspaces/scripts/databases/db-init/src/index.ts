/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { Sequelize } from 'sequelize';

import { SequelizeURLSourceDAO } from '@blwatkins/base-dao';

/**
 * Main method.
 *
 * @returns {void}
 */
function main(): void {
    console.debug('SCRIPT START');
    const sequelize = new Sequelize();
    const urlSourceDAO = new SequelizeURLSourceDAO(sequelize);
    console.debug(urlSourceDAO);
    console.debug('SCRIPT COMPLETE');
}

main();

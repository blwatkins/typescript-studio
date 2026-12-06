/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import path from 'path';

import { BooleanUtility } from '@blwatkins/utils';

export class LogSettings {
    /**
     * Should the log only print the base path?
     *
     * @type {boolean}
     * @private
     */
    static #basePathOnly: boolean = false;

    static get basePathOnly(): boolean {
        return this.#basePathOnly;
    }

    static set basePathOnly(basePathOnly: boolean) {
        BooleanUtility.assertBoolean(basePathOnly, 'basePathOnly must be a boolean.');
        this.#basePathOnly = basePathOnly;
    }

    static getLogPath(filePath: string): string {
        if (LogSettings.basePathOnly) {
            return path.basename(filePath);
        }

        return path.resolve(filePath);
    }
}

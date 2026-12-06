/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import path from 'path';

import { BooleanUtility, StaticInstanceError } from '@blwatkins/utils';

/**
 * Static settings for logging.
 */
export class LogSettings {
    /**
     * Should the log only print the base path?
     *
     * @type {boolean}
     * @private
     */
    static #basePathOnly: boolean = false;

    /**
     * Private constructor.
     *
     * @throws {StaticInstanceError} When the class is instantiated.
     * {@link LogSettings} is a static class and cannot be instantiated.
     *
     * @private
     */
    private constructor() {
        throw new StaticInstanceError('LogSettings is a static class and cannot be instantiated.');
    }

    /**
     * Should the log only print the base path?
     *
     * @returns {boolean}
     *
     * @public
     */
    public static get basePathOnly(): boolean {
        return this.#basePathOnly;
    }

    /**
     * Should the log only print the base path?
     *
     * @param {boolean} basePathOnly
     *
     * @throws {PrimitiveTypeError} When `basePathOnly` is not a boolean.
     *
     * @public
     */
    public static set basePathOnly(basePathOnly: boolean) {
        BooleanUtility.assertBoolean(basePathOnly, 'basePathOnly must be a boolean.');
        this.#basePathOnly = basePathOnly;
    }

    /**
     * Gets the log path.
     *
     * @remarks If `basePathOnly` is true, the log path will only print the base path.
     *
     * @param {string} filePath
     *
     * @returns {string}
     *
     * @public
     */
    static getLogPath(filePath: string): string {
        if (LogSettings.basePathOnly) {
            return path.basename(filePath);
        }

        return path.resolve(filePath);
    }
}

/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import path from 'path';

import { BooleanUtility, StaticInstanceError, StringUtility } from '@blwatkins/utils';

/**
 * Static settings for logging.
 */
export class LogSettings {
    /**
     * Should the log only print the base name?
     *
     * @type {boolean}
     * @private
     */
    static #baseNameOnly: boolean = false;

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
    public static get baseNameOnly(): boolean {
        return this.#baseNameOnly;
    }

    /**
     * Should the log only print the base path?
     *
     * @param {boolean} baseNameOnly
     *
     * @throws {PrimitiveTypeError} When `baseNameOnly` is not a boolean.
     *
     * @public
     */
    public static set baseNameOnly(baseNameOnly: boolean) {
        BooleanUtility.assertBoolean(baseNameOnly, 'baseNameOnly must be a boolean.');
        this.#baseNameOnly = baseNameOnly;
    }

    /**
     * Gets the log path.
     *
     * @remarks If `baseNameOnly` is true, the log path will only print the base path.
     *
     * @param {string} filePath
     *
     * @returns {string}
     *
     * @throws {PrimitiveTypeError} When `filePath` is not a well-formed, single-line text string.
     *
     * @public
     */
    public static getLogPath(filePath: string): string {
        StringUtility.assertSingleLineText(filePath, 'filePath must be a well-formed, single-line text string.');

        if (LogSettings.baseNameOnly) {
            return path.basename(filePath);
        }

        return path.resolve(filePath);
    }
}

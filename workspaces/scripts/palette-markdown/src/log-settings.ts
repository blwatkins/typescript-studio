/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import path from 'path';

import { PrimitiveTypeError, StaticInstanceError, StringUtility, throwError } from '@blwatkins/utils';

/**
 * The type of path to use when logging.
 */
export enum LogPathType {
    /**
     * Use the absolute path.
     */
    Absolute = 'absolute',

    /**
     * Use the path relative to {@link process.cwd}.
     */
    Relative = 'relative',

    /**
     * Use the base name of the path.
     */
    Base = 'base'
}

/**
 * Static settings for logging.
 */
export class LogSettings {
    /**
     * The {@link LogPathType}.
     *
     * @type {LogPathType}
     * @private
     */
    static #pathType: LogPathType = LogPathType.Relative;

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
     * Gets the {@link LogPathType}.
     *
     * @returns {LogPathType}
     *
     * @public
     */
    public static get pathType(): LogPathType {
        return LogSettings.#pathType;
    }

    /**
     * Sets the {@link LogPathType}.
     *
     * @param {LogPathType} pathType
     *
     * @throws {PrimitiveTypeError} When `pathType` is not a {@link LogPathType} value.
     *
     * @public
     */
    public static set pathType(pathType: LogPathType) {
        if (!Object.values(LogPathType).includes(pathType)) {
            throwError(PrimitiveTypeError, 'pathType must be a LogPathType value.');
        }

        LogSettings.#pathType = pathType;
    }

    /**
     * Gets the formatted file path to show in log messages.
     *
     * @see {@link StringUtility.assertSingleLineText}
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

        switch (LogSettings.pathType) {
            case LogPathType.Base:
                return path.basename(filePath);
            case LogPathType.Absolute:
                return path.resolve(filePath);
            case LogPathType.Relative:
            default: {
                const relative: string = path.relative(process.cwd(), filePath);

                if (relative === '') {
                    return '.';
                }

                return relative;
            }
        }
    }
}

/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import path from 'path';

import { BooleanUtility } from '@blwatkins/utils';

export class LogSettings {
    static #absolutePath: boolean = true;

    static get absolutePath(): boolean {
        return this.#absolutePath;
    }

    static set absolutePath(absolutePath: boolean) {
        BooleanUtility.assertBoolean(absolutePath, 'absolutePath must be a boolean.');
        this.#absolutePath = absolutePath;
    }

    static getLogPath(filePath: string): string {
        if (LogSettings.absolutePath) {
            return path.resolve(filePath);
        }

        return path.basename(filePath);
    }
}

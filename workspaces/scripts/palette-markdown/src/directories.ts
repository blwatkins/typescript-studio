/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import path from 'path';

import { existsSync, mkdirSync } from 'fs';
import { fileURLToPath } from 'url';

import {
    ArrayUtility,
    NameUtility,
    ObjectUtility,
    SingleLineUtility,
    StringUtility
} from '@blwatkins/utils';

import { LogSettings } from './log-settings';

/**
 * Directory data.
 */
export interface Directory {
    /**
     * Directory name.
     *
     * @type {string}
     * @readonly
     */
    readonly name: string;

    /**
     * Subdirectories.
     *
     * @type {readonly Directory[]}
     * @readonly
     */
    readonly subdirectories?: readonly Directory[];
}

/**
 * Base name for the output directory.
 *
 * @type {string}
 */
export const outputBaseName: string = '_dist';

/**
 * Base name for the palette colors directory.
 *
 * @type {string}
 */
export const paletteColorsBaseName: string = '_palette_colors';

/**
 * Base name for the palettes directory.
 *
 * @type {string}
 */
export const palettesBaseName: string = '_palettes';

/**
 * Absolute path to the directory containing this script's source files.
 *
 * @type {string}
 */
export const sourcePath: string = path.dirname(fileURLToPath(import.meta.url));

/**
 * Absolute path to the package directory.
 *
 * @type {string}
 */
export const packagePath: string = path.join(sourcePath, '..');

/**
 * Absolute path to the output directory.
 *
 * @type {string}
 */
export const outputPath: string = path.join(packagePath, outputBaseName);

/**
 * Absolute path to the palette colors directory.
 *
 * @type {string}
 */
export const paletteColorsPath: string = path.join(outputPath, paletteColorsBaseName);

/**
 * Absolute path to the palettes directory.
 *
 * @type {string}
 */
export const palettesPath: string = path.join(outputPath, palettesBaseName);

/**
 * Map of characters to palette paths in {@link paletteDirectory}.
 *
 * @remarks All paths in this map are relative to {@link palettesPath}.
 *
 * @type {Map<string, string>}
 */
export const palettePathMap: Map<string, string> = new Map<string, string>();

/**
 * Full palette directory structure.
 *
 * @type {Directory}
 */
export const paletteDirectory: Directory = {
    name: palettesBaseName,
    subdirectories: [
        {
            name: 'a-m',
            subdirectories: [
                {
                    name: 'a-f',
                    subdirectories: [
                        {
                            name: 'a-c',
                            subdirectories: [{ name: 'a' }, { name: 'b' }, { name: 'c' }]
                        },
                        {
                            name: 'd-f',
                            subdirectories: [{ name: 'd' }, { name: 'e' }, { name: 'f' }]
                        }
                    ]
                },
                {
                    name: 'g-m',
                    subdirectories: [
                        {
                            name: 'g-i',
                            subdirectories: [{ name: 'g' }, { name: 'h' }, { name: 'i' }]
                        },
                        {
                            name: 'j-m',
                            subdirectories: [{ name: 'j' }, { name: 'k' }, { name: 'l' }, { name: 'm' }]
                        }
                    ]
                }
            ]
        },
        {
            name: 'n-z',
            subdirectories: [
                {
                    name: 'n-s',
                    subdirectories: [
                        {
                            name: 'n-p',
                            subdirectories: [{ name: 'n' }, { name: 'o' }, { name: 'p' }]
                        },
                        {
                            name: 'q-s',
                            subdirectories: [{ name: 'q' }, { name: 'r' }, { name: 's' }]
                        }
                    ]
                },
                {
                    name: 't-z',
                    subdirectories: [
                        {
                            name: 't-v',
                            subdirectories: [{ name: 't' }, { name: 'u' }, { name: 'v' }]
                        },
                        {
                            name: 'w-z',
                            subdirectories: [{ name: 'w' }, { name: 'x' }, { name: 'y' }, { name: 'z' }]
                        }
                    ]
                }
            ]
        }
    ]
};

/**
 * Builds a {@link Directory}.
 *
 * @see {@link NameUtility.assertName}
 * @see {@link ArrayUtility.assertArray}
 * @see {@link ArrayUtility.assertMinLength}
 *
 * @param {string} name
 * @param {Directory[]} [subdirectories]
 *
 * @returns {Directory}
 *
 * @throws {PrimitiveTypeError} When `name` is not a string.
 * @throws {StringFormatError} When `name` is not a well-formed name.
 * @throws {PrimitiveTypeError} When `subdirectories` is not an array.
 * @throws {LengthRangeError} When `subdirectories` is an empty array.
 */
export function buildDirectory(name: string, subdirectories?: Directory[]): Directory {
    NameUtility.assertName(name);

    if (subdirectories) {
        ArrayUtility.assertArray(subdirectories);
        ArrayUtility.assertMinLength(subdirectories, 1);

        return {
            name,
            subdirectories
        };
    }

    return {
        name
    };
}

/**
 * Makes a directory.
 *
 * @remarks This method recursively creates a {@link Directory} and all its subdirectories.
 *
 * @see {@link SingleLineUtility.assertSingleLineText}
 * @see {@link ObjectUtility.assertObject}
 * @see {@link NameUtility.assertName}
 *
 * @param {string} workingPath
 * @param {Directory} directory
 *
 * @returns {void}
 *
 * @throws {PrimitiveTypeError} When `workingPath` is not a string.
 * @throws {StringFormatError} When `workingPath` is not a well-formed, single-line text string.
 * @throws {PrimitiveTypeError} When `directory` or one of its subdirectories is not an object.
 * @throws {PrimitiveTypeError} When the name of `directory` or one of its subdirectories is not a string.
 * @throws {StringFormatError} When the name of `directory` or one of its subdirectories is not a well-formed name.
 */
export function makeDirectory(workingPath: string, directory: Directory): void {
    SingleLineUtility.assertSingleLineText(workingPath);
    ObjectUtility.assertObject(directory);
    NameUtility.assertName(directory.name);
    const directoryPath: string = path.join(workingPath, directory.name);

    if (!existsSync(directoryPath)) {
        mkdirSync(directoryPath);
        console.debug(`Directory created: ${LogSettings.getLogPath(directoryPath)}`);
    }

    if (ArrayUtility.isArray(directory.subdirectories) && ArrayUtility.hasMinLength(directory.subdirectories, 1)) {
        for (const subdirectory of directory.subdirectories) {
            makeDirectory(directoryPath, subdirectory);
        }
    }
}

/**
 * Populates a {@link Map} with the paths of all leaf directories in a {@link Directory}.
 *
 * @remarks This method recursively populates a {@link Map} with the paths of all leaf directories in a {@link Directory}.
 * A leaf directory is a directory that does not have any subdirectories.
 *
 * @see {@link StringUtility.assertString}
 * @see {@link SingleLineUtility.assertSingleLineText}
 * @see {@link ObjectUtility.assertObject}
 * @see {@link NameUtility.assertName}
 *
 * @param {string} workingPath
 * @param {Directory} directory
 * @param {Map<string, string>} map
 *
 * @returns {void}
 *
 * @throws {PrimitiveTypeError} When `workingPath` is not a string.
 * @throws {StringFormatError} When `workingPath` is neither an empty string nor a well-formed, single-line text string.
 * @throws {PrimitiveTypeError} When `directory` or one of its subdirectories is not an object.
 * @throws {PrimitiveTypeError} When the name of `directory` or one of its subdirectories is not a string.
 * @throws {StringFormatError} When the name of `directory` or one of its subdirectories is not a well-formed name.
 */
export function populateDirectoryPathMap(workingPath: string, directory: Directory, map: Map<string, string>): void {
    StringUtility.assertString(workingPath);
    if (!StringUtility.isEmpty(workingPath)) SingleLineUtility.assertSingleLineText(workingPath);
    ObjectUtility.assertObject(directory);
    NameUtility.assertName(directory.name);
    const directoryPath: string = path.join(workingPath, directory.name);

    if (ArrayUtility.isArray(directory.subdirectories) && ArrayUtility.hasMinLength(directory.subdirectories, 1)) {
        for (const subdirectory of directory.subdirectories) {
            populateDirectoryPathMap(directoryPath, subdirectory, map);
        }
    } else {
        map.set(directory.name, directoryPath);
    }
}

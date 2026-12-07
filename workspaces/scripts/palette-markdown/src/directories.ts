/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import path from 'path';

import { fileURLToPath } from 'url';

import { NameUtility, Name } from '@blwatkins/base-schemas';
import { ArrayUtility, StringUtility } from '@blwatkins/utils';
import {existsSync, mkdirSync} from "fs";
import {LogSettings} from "./log-settings";

interface Directory { readonly name: Name; readonly subdirectories?: readonly Directory[]; }

const __dirname: string = path.dirname(fileURLToPath(import.meta.url));
export const outputDir: string = path.normalize(path.join(__dirname, '../_dist'));
export const paletteColorsDir: string = path.normalize(path.join(outputDir, '_palette_colors'));
export const palettesDir: string = path.normalize(path.join(outputDir, '_palettes'));

const paletteDirectory: Directory = {
    name: '_palettes',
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

function makeDirectory(workingPath: string, directory: Directory): void {
    StringUtility.assertSingleLineText(workingPath);
    NameUtility.assertName(directory.name);
    const directoryPath: string = path.normalize(path.join(workingPath, directory.name));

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

function populateDirectoryPathMap(workingPath: string, directory: Directory, map: Map<Name, string>): void {
    const directoryPath: string = path.normalize(path.join(workingPath, directory.name));

    if (ArrayUtility.isArray(directory.subdirectories) && ArrayUtility.hasMinLength(directory.subdirectories, 1)) {
        for (const subdirectory of directory.subdirectories) {
            populateDirectoryPathMap(directoryPath, subdirectory, map);
        }
    } else {
        map.set(directory.name, directoryPath);
    }
}

export const paletteDirectoryMap: Map<Name, string> = new Map<Name, string>();
populateDirectoryPathMap('', paletteDirectory, paletteDirectoryMap);

makeDirectory(outputDir, paletteDirectory);

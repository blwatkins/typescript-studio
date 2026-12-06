/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import path from 'path';

import { existsSync, mkdirSync } from 'fs';
import { fileURLToPath } from 'url';

import { HexColorRGB } from '@blwatkins/base-schemas';

import {
    blackPaletteColors,
    bluePaletteColors,
    greenPaletteColors,
    pinkPaletteColors,
    purplePaletteColors
} from '@blwatkins/palette-colors';

import { PaletteColor } from '@blwatkins/palette-schemas';
import { HexColorUtility, ObjectUtility, StringUtility } from '@blwatkins/utils';

import { PaletteColorDocument, ColorCategory } from './palette-color-document';

interface ColorCollection { readonly category: ColorCategory; readonly colors: PaletteColor[]; }

const __dirname: string = path.dirname(fileURLToPath(import.meta.url));
const outputDir: string = path.normalize(path.join(__dirname, '../_dist'));
const paletteColorsDir: string = path.join(outputDir, '_palette_colors');

const requiredDirectories: string[] = [
    outputDir,
    paletteColorsDir
];

const colorCategories: ColorCollection[] = [
    {
        category: 'black',
        colors: Array.from(blackPaletteColors.values())
    },
    {
        category: 'blue',
        colors: Array.from(bluePaletteColors.values())
    },
    {
        category: 'green',
        colors: Array.from(greenPaletteColors.values())
    },
    {
        category: 'pink',
        colors: Array.from(pinkPaletteColors.values())
    },
    {
        category: 'purple',
        colors: Array.from(purplePaletteColors.values())
    }
];

const paletteColorDocuments: { hex: HexColorRGB; document: PaletteColorDocument; }[] = [];

/**
 * Builds the directory at `directoryPath`.
 *
 * @see {@link StringUtility.assertSingleLineText}
 *
 * @param {string} directoryPath
 *
 * @returns {void}
 *
 * @throws {PrimitiveTypeError} When `directoryPath` is not a well-formed, single-line text string.
 */
function buildDirectory(directoryPath: string): void {
    StringUtility.assertSingleLineText(directoryPath);
    if (!existsSync(directoryPath)) {
        console.debug(`CREATING DIRECTORY: ${directoryPath}`);
        mkdirSync(directoryPath);
    }
}

/**
 * Builds `directories` in `parentPath`.
 *
 * @see {@link buildDirectory}
 *
 * @param {string[]} directories
 * @param {string} parentPath
 *
 * @returns {void}
 *
 * @throws {PrimitiveTypeError} When a directory path is not a well-formed, single-line text string.
 */
function buildDirectories(directories: string[], parentPath: string): void {
    for (const directory of directories) {
        buildDirectory(path.join(parentPath, directory));
    }
}

/**
 * Main method.
 *
 * @see {@link buildDirectory}
 * @see {@link buildDirectories}
 * @see {@link PaletteColorDocument.constructor}
 * @see {@link PaletteColorDocument.save}
 *
 * @returns {Promise<void>}
 *
 * @throws {PrimitiveTypeError} When a directory path is not a well-formed, single-line text string.
 */
async function main(): Promise<void> {
    console.debug('SCRIPT START');

    requiredDirectories.forEach((directory: string): void => {
        buildDirectory(directory);
    });

    buildDirectories(
        colorCategories.map((paletteColor: ColorCollection): ColorCategory => paletteColor.category),
        paletteColorsDir
    );

    colorCategories.forEach((colorCategory: ColorCollection): void => {
        colorCategory.colors.forEach((color: PaletteColor): void => {
            try {
                const document: PaletteColorDocument = new PaletteColorDocument({
                    color,
                    category: colorCategory.category
                });
                paletteColorDocuments.push({ hex: color.hex, document });
            } catch {
                if (ObjectUtility.isObject(color) && HexColorUtility.isHexColor(color.hex)) {
                    console.error(`Failed to build a ${colorCategory.category} palette color document for ${color.hex}.`);
                } else {
                    console.error(`Failed to build a ${colorCategory.category} palette color document.`);
                }

                process.exitCode = 1;
            }
        });
    });

    // TODO - process each palette collection; if palette not in map, add it; if palette in map, add collection

    const documentPromises: Promise<void>[] = [];

    paletteColorDocuments.forEach(({ document }: { document: PaletteColorDocument; }): void => {
        documentPromises.push(document.save(paletteColorsDir));
    });

    await Promise.all(documentPromises);
}

main()
    .then((): void => {
        console.debug('SCRIPT COMPLETE');
    })
    .catch((error: unknown): never => {
        console.error('SCRIPT FAILURE');
        if (error instanceof Error) console.error(error);
        process.exit(1);
    });

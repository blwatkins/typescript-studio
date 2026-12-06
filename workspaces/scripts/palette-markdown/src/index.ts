/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import path from 'path';

import { existsSync, mkdirSync } from 'fs';
import { fileURLToPath } from 'url';

import { NameUtility, HexColorRGB, Name } from '@blwatkins/base-schemas';

import {
    blackPaletteColors,
    bluePaletteColors,
    greenPaletteColors,
    pinkPaletteColors,
    purplePaletteColors
} from '@blwatkins/palette-colors';

import { Palette, PaletteColor } from '@blwatkins/palette-schemas';
import { p_brittni } from '@blwatkins/palettes';
import { HexColorUtility, ObjectUtility, StringUtility } from '@blwatkins/utils';

import { LogSettings } from './log-settings';
import { PaletteColorDocument, ColorCategory } from './palette-color-document';
import { PaletteCategory, PaletteDocument } from './palette-document';

interface ColorCollection { readonly category: ColorCategory; readonly colors: PaletteColor[]; }

interface PaletteCollection { readonly category: PaletteCategory; readonly palettes: Palette[]; }

const __dirname: string = path.dirname(fileURLToPath(import.meta.url));
const outputDir: string = path.normalize(path.join(__dirname, '../_dist'));
const paletteColorsDir: string = path.join(outputDir, '_palette_colors');
const palettesDir: string = path.join(outputDir, '_palettes');

const requiredDirectories: string[] = [
    outputDir,
    paletteColorsDir,
    palettesDir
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

// TODO - Get palettes from collection maps
const paletteCategories: PaletteCollection[] = [
    {
        category: 'miscellaneous',
        palettes: [p_brittni]
    }
];

const paletteColorDocuments: Map<HexColorRGB, PaletteColorDocument> = new Map<HexColorRGB, PaletteColorDocument>();
const paletteDocuments: Map<Name, PaletteDocument> = new Map<Name, PaletteDocument>();

LogSettings.absolutePath = false;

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
        mkdirSync(directoryPath);
        console.debug(`Directory created: ${LogSettings.getLogPath(directoryPath)}`);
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

    for (const dir of requiredDirectories) {
        buildDirectory(dir);
    }

    buildDirectories(
        colorCategories.map((paletteColor: ColorCollection): ColorCategory => paletteColor.category),
        paletteColorsDir
    );

    // TODO - build palette name directories iteratively
    buildDirectories(
        ['a-m', 'n-z'],
        palettesDir
    );

    buildDirectories(
        ['a-f', 'g-m'],
        path.join(palettesDir, 'a-m')
    );

    buildDirectories(
        ['a-c', 'd-f'],
        path.join(palettesDir, 'a-m', 'a-f')
    );

    buildDirectories(
        ['a', 'b', 'c'],
        path.join(palettesDir, 'a-m', 'a-f', 'a-c')
    );

    buildDirectories(
        ['d', 'e', 'f'],
        path.join(palettesDir, 'a-m', 'a-f', 'd-f')
    );

    buildDirectories(
        ['g-i', 'j-m'],
        path.join(palettesDir, 'a-m', 'g-m')
    );

    buildDirectories(
        ['g', 'h', 'i'],
        path.join(palettesDir, 'a-m', 'g-m', 'g-i')
    );

    buildDirectories(
        ['j', 'k', 'l', 'm'],
        path.join(palettesDir, 'a-m', 'g-m', 'j-m')
    );

    buildDirectories(
        ['n-s', 't-z'],
        path.join(palettesDir, 'n-z')
    );

    buildDirectories(
        ['n-p', 'q-s'],
        path.join(palettesDir, 'n-z', 'n-s')
    );

    buildDirectories(
        ['n', 'o', 'p'],
        path.join(palettesDir, 'n-z', 'n-s', 'n-p')
    );

    buildDirectories(
        ['q', 'r', 's'],
        path.join(palettesDir, 'n-z', 'n-s', 'q-s')
    );

    buildDirectories(
        ['t-v', 'w-z'],
        path.join(palettesDir, 'n-z', 't-z')
    );

    buildDirectories(
        ['t', 'u', 'v'],
        path.join(palettesDir, 'n-z', 't-z', 't-v')
    );

    buildDirectories(
        ['w', 'x', 'y', 'z'],
        path.join(palettesDir, 'n-z', 't-z', 'w-z')
    );

    colorCategories.forEach((colorCategory: ColorCollection): void => {
        colorCategory.colors.forEach((color: PaletteColor): void => {
            try {
                const document: PaletteColorDocument = new PaletteColorDocument({
                    color,
                    category: colorCategory.category
                });

                paletteColorDocuments.set(color.hex, document);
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

    paletteCategories.forEach((paletteCategory: PaletteCollection): void => {
        paletteCategory.palettes.forEach((palette: Palette): void => {
            try {
                // TODO - look up if palette document exists
                const document: PaletteDocument = new PaletteDocument(palette);
                console.log(document.toString());

                // TODO - Store each palette document for saving
                // TODO - For each color in a palette, add the palette to the color
                // TODO - process each palette collection; if palette not in map, add it; if palette in map, add collection
            } catch {
                if (ObjectUtility.isObject(palette) && NameUtility.isName(palette.name)) {
                    console.error(`Failed to build a ${paletteCategory.category} palette document for ${palette.name}.`);
                } else {
                    console.error(`Failed to build a ${paletteCategory.category} palette document.`);
                }

                process.exitCode = 1;
            }
        });
    });

    const documentPromises: Promise<void>[] = [];

    for (const document of paletteDocuments.values()) {
        documentPromises.push(document.save(palettesDir));
    }

    for (const document of paletteColorDocuments.values()) {
        documentPromises.push(document.save(paletteColorsDir));
    }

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

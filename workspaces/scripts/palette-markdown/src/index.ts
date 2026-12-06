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
import { StringUtility } from '@blwatkins/utils';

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

const paletteColorDocuments: { hex: HexColorRGB, document: PaletteColorDocument }[] = [];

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
 * Builds the directories for each category.
 *
 * @see {@link buildDirectory}
 *
 * @param {ColorCategory[]} categories
 *
 * @returns {void}
 *
 * @throws {PrimitiveTypeError} When a category directory path is not a well-formed, single-line text string.
 */
function buildCategoryDirectories(categories: ColorCategory[]): void {
    for (const category of categories) {
        buildDirectory(path.join(paletteColorsDir, category));
    }
}

/**
 * Main method.
 *
 * @see {@link buildDirectory}
 * @see {@link buildCategoryDirectories}
 *
 * @returns {void}
 *
 * @throws {PrimitiveTypeError} When a directory path or a frontmatter string value is not a well-formed, single-line text string.
 * @throws {SchemaTypeError} When a color is not a well-formed {@link PaletteColor}.
 */
async function main(): Promise<void> {
    console.debug('START');

    requiredDirectories.forEach((directory: string): void => {
        buildDirectory(directory);
    });

    // TODO - build list of directories in given subdirectory
    buildCategoryDirectories(colorCategories.map((paletteColor: ColorCollection): ColorCategory => paletteColor.category));

    colorCategories.forEach((colorCategory: ColorCollection): void => {
        colorCategory.colors.forEach((color: PaletteColor): void => {
            try {
                const document: PaletteColorDocument = new PaletteColorDocument({
                    color,
                    category: colorCategory.category
                });
                paletteColorDocuments.push({ hex: color.hex, document });
            } catch {
                console.error(`Failed to serialize palette color document for ${color.hex}`);
            }
        });
    });

    // TODO - process each palette collection; if palette not in map, add it; if palette in map, add collection

    const documentPromises: Promise<void>[] = [];

    paletteColorDocuments.forEach(({ document }: { hex: string; document: PaletteColorDocument }): void => {
        documentPromises.push(document.save(paletteColorsDir));
    });

    await Promise.all(documentPromises);

    console.debug('COMPLETE');
}

(async (): Promise<void> => {
    await main();
})();

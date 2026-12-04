/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import path from 'path';

import { existsSync, mkdirSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';

import { PaletteColorUtility, PaletteColor } from '@blwatkins/color-palette-schemas';
import { ChromaAdapter } from '@blwatkins/color-utils';
import { pc_000000, pc_121212 } from '@blwatkins/palette-colors';
import { StringUtility } from '@blwatkins/utils';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.normalize(path.join(__dirname, '../_dist'));

type ColorCategory = 'black';

interface ColorCollection { readonly category: ColorCategory; readonly colors: PaletteColor[]; }

interface FrontmatterData {
    readonly contrast: string;
    readonly hex: string;
    readonly luminance: number;
    readonly name: string;
    readonly title: string;
}

// TODO - Get colors from PaletteColor maps
const colorCategories: ColorCollection[] = [
    {
        category: 'black',
        colors: [
            pc_121212,
            pc_000000
        ]
    }
];

/**
 * Builds the directory at `directoryPath`.
 *
 * @see {@link StringUtility.assertSingleLineText}
 *
 * @param {string} directoryPath
 *
 * @returns {void}
 */
function buildDirectory(directoryPath: string): void {
    StringUtility.assertSingleLineText(directoryPath);
    // TODO - assert directoryPath is well-formed directory name
    if (!existsSync(directoryPath)) {
        console.debug(`CREATING DIRECTORY: ${directoryPath}`);
        mkdirSync(directoryPath);
    }
}

/**
 * Builds the directories for each category.
 *
 * @param {ColorCategory[]} categories
 *
 * @returns {void}
 */
function buildCategoryDirectories(categories: ColorCategory[]): void {
    for (const category of categories) {
        buildDirectory(path.join(outputDir, category));
    }
}

/**
 * Gets the contrast category for a {@link PaletteColor}.
 *
 * @param {PaletteColor} color
 *
 * @returns {'black-text' | 'white-text'}
 */
function getContrastCategory(color: PaletteColor): 'black-text' | 'white-text' {
    const blackContrast: number = ChromaAdapter.contrastRatio('#000000', color);
    const whiteContrast: number = ChromaAdapter.contrastRatio('#ffffff', color);

    if (blackContrast > whiteContrast) {
        return 'black-text';
    } else {
        return 'white-text';
    }
}

/**
 * Builds the data for Markdown frontmatter from a {@link PaletteColor}.
 *
 * @see {@link PaletteColorUtility.assertPaletteColor}
 *
 * @param {PaletteColor} color
 *
 * @returns {FrontmatterData}
 *
 * @throws {SchemaTypeError} When `color` is not a well-formed {@link PaletteColor}.
 */
function buildFrontmatterData(color: PaletteColor): FrontmatterData {
    PaletteColorUtility.assertPaletteColor(color, 'color must be a well-formed PaletteColor.');
    const contrast: string = getContrastCategory(color);
    const hex: string = color.hex;
    const luminance: number = Number.parseFloat(ChromaAdapter.luminance(color).toFixed(10));
    let name: string;
    let title: string;

    if (color.name) {
        name = color.name;
        title = `${color.name} (${color.hex})`;
    } else {
        // TODO - if color.name is undefined, request the name from the color names cache.
        name = color.hex;
        title = color.hex;
    }

    return {
        contrast,
        hex,
        luminance,
        name,
        title
    };
}

/**
 * Builds the frontmatter for a {@link PaletteColor}.
 *
 * @param {PaletteColor} color
 * @param {ColorCategory} category
 *
 * @returns {string}
 */
function buildPaletteColorFrontmatter(color: PaletteColor, category: ColorCategory): string {
    const data: FrontmatterData = buildFrontmatterData(color);
    let frontmatter: string = '---\n';
    frontmatter += `title: "${data.title}"\n`;
    frontmatter += "layout: 'palette-color'\n";
    frontmatter += `color_category: '${category}'\n`;
    frontmatter += `contrast: '${data.contrast}'\n`;
    frontmatter += `hex: '${data.hex}'\n`;
    frontmatter += `luminance: ${data.luminance}\n`;
    frontmatter += `name: "${data.name}"\n`;
    frontmatter += '---\n';
    return frontmatter;
}

/**
 * Builds the Markdown string for a {@link PaletteColor}.
 *
 * @param {PaletteColor} color
 * @param {ColorCategory} category
 *
 * @returns {string}
 */
function buildPaletteColorMarkdown(color: PaletteColor, category: ColorCategory): string {
    let markdown: string = '';
    markdown += buildPaletteColorFrontmatter(color, category);
    return markdown;
}

/**
 * Saves the Markdown file for a {@link PaletteColor}.
 *
 * @param {PaletteColor} color
 * @param {ColorCategory} category
 *
 * @returns {void}
 */
function savePaletteColorMarkdown(color: PaletteColor, category: ColorCategory): void {
    const markdown: string = buildPaletteColorMarkdown(color, category);
    const categoryDirectory: string = path.join(outputDir, category);
    const filenameHex: string = color.hex.substring(1);
    const filePath: string = path.join(categoryDirectory, `pc-${filenameHex}.md`);
    console.debug(`  - WRITING FILE: ${filePath}`);
    writeFileSync(filePath, markdown);
}

/**
 * Main method.
 *
 * @returns {void}
 */
function main(): void {
    console.debug('START');

    buildDirectory(outputDir);
    buildCategoryDirectories(colorCategories.map((paletteColor: ColorCollection): ColorCategory => paletteColor.category));

    // TODO - Save palette color markdown categories asynchronously
    colorCategories.forEach((colorCategory: ColorCollection): void => {
        console.debug(`PROCESSING CATEGORY: ${colorCategory.category}`);

        colorCategory.colors.forEach((color: PaletteColor): void => {
            savePaletteColorMarkdown(color, colorCategory.category);
        });

        console.debug(`CATEGORY COMPLETE: ${colorCategory.category}`);
    });

    console.debug('COMPLETE');
}

main();

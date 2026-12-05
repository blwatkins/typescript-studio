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

type ColorCategory = 'black';

type ContrastCategory = 'black-text' | 'white-text';

interface ColorCollection { readonly category: ColorCategory; readonly colors: PaletteColor[]; }

interface FrontmatterData {
    readonly contrast: ContrastCategory;
    readonly hex: string;
    readonly luminance: number;
    readonly name: string;
    readonly title: string;
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.normalize(path.join(__dirname, '../_dist'));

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
 *
 * @throws {PrimitiveTypeError} When `directoryPath` is not a well-formed, single-line text string.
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
        buildDirectory(path.join(outputDir, category));
    }
}

/**
 * Gets the contrast category for a {@link PaletteColor}.
 *
 * @param {PaletteColor} color
 *
 * @returns {ContrastCategory}
 *
 * @throws {UnsupportedTypeError} When the type of `color` is not supported by {@link ChromaAdapter}.
 */
function getContrastCategory(color: PaletteColor): ContrastCategory {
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
    const contrast: ContrastCategory = getContrastCategory(color);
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
 * Formats YAML by performing the following:
 * - Escapes single quotes in a string for use in YAML.
 *
 * @see {@link StringUtility.assertSingleLineText}
 *
 * @param {string} input
 *
 * @returns {string}
 *
 * @throws {PrimitiveTypeError} When `input` is not a well-formed, single-line text string.
 */
function formatYAML(input: string): string {
    StringUtility.assertSingleLineText(input);
    return input.replaceAll("'", "''");
}

/**
 * Builds the frontmatter for a {@link PaletteColor}.
 *
 * @see {@link buildFrontmatterData}
 * @see {@link formatYAML}
 *
 * @param {PaletteColor} color
 * @param {ColorCategory} category
 *
 * @returns {string}
 *
 * @throws {SchemaTypeError} When `color` is not a well-formed {@link PaletteColor}.
 * @throws {PrimitiveTypeError} When a frontmatter string value is not a well-formed, single-line text string.
 */
function buildFrontmatter(color: PaletteColor, category: ColorCategory): string {
    const data: FrontmatterData = buildFrontmatterData(color);
    let frontmatter: string = '---\n';
    frontmatter += `title: '${formatYAML(data.title)}'\n`;
    frontmatter += "layout: 'palette-color'\n";
    frontmatter += `color_category: '${formatYAML(category)}'\n`;
    frontmatter += `contrast: '${formatYAML(data.contrast)}'\n`;
    frontmatter += `hex: '${formatYAML(data.hex)}'\n`;
    frontmatter += `luminance: ${data.luminance}\n`;
    frontmatter += `name: '${formatYAML(data.name)}'\n`;
    frontmatter += '---\n';
    return frontmatter;
}

/**
 * Builds the Markdown string for a {@link PaletteColor}.
 *
 * @see {@link buildFrontmatter}
 *
 * @param {PaletteColor} color
 * @param {ColorCategory} category
 *
 * @returns {string}
 *
 * @throws {SchemaTypeError} When `color` is not a well-formed {@link PaletteColor}.
 * @throws {PrimitiveTypeError} When a frontmatter string value is not a well-formed, single-line text string.
 */
function buildMarkdown(color: PaletteColor, category: ColorCategory): string {
    let markdown: string = '';
    markdown += buildFrontmatter(color, category);
    return markdown;
}

/**
 * Saves the Markdown file for a {@link PaletteColor}.
 *
 * @see {@link buildMarkdown}
 *
 * @param {PaletteColor} color
 * @param {ColorCategory} category
 *
 * @returns {void}
 *
 * @throws {SchemaTypeError} When `color` is not a well-formed {@link PaletteColor}.
 * @throws {PrimitiveTypeError} When a frontmatter string value is not a well-formed, single-line text string.
 */
function savePaletteColorMarkdown(color: PaletteColor, category: ColorCategory): void {
    const markdown: string = buildMarkdown(color, category);
    const categoryDirectory: string = path.join(outputDir, category);
    const filenameHex: string = color.hex.substring(1);
    const filePath: string = path.join(categoryDirectory, `pc-${filenameHex}.md`);
    console.debug(`  - WRITING FILE: ${filePath}`);
    writeFileSync(filePath, markdown);
}

/**
 * Main method.
 *
 * @see {@link buildDirectory}
 * @see {@link buildCategoryDirectories}
 * @see {@link savePaletteColorMarkdown}
 *
 * @returns {void}
 *
 * @throws {PrimitiveTypeError} When a directory path or a frontmatter string value is not a well-formed, single-line text string.
 * @throws {SchemaTypeError} When a color is not a well-formed {@link PaletteColor}.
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

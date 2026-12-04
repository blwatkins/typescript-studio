/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import path from 'path';

import { existsSync, mkdirSync } from 'fs';
import { fileURLToPath } from 'url';

import { PaletteColor } from '@blwatkins/color-palette-schemas';
import { pc_121212 } from '@blwatkins/palette-colors';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.normalize(path.join(__dirname, '../_dist'));

interface ColorCategory { readonly category: string; readonly colors: PaletteColor[]; }

// TODO - Get colors from PaletteColor maps
const colorCategories: ColorCategory[] = [
    {
        category: 'black',
        colors: [
            pc_121212
        ]
    }
];

/**
 * Builds the directory at `path`.
 *
 * @param {string} directoryPath
 *
 * @returns {void}
 */
function buildDirectory(directoryPath: string): void {
    // TODO - assert directoryPath is single-line text string
    // TODO - assert directoryPath is well-formed directory name
    if (!existsSync(directoryPath)) {
        console.debug(`CREATING DIRECTORY: ${directoryPath}`);
        mkdirSync(directoryPath);
    }
}

/**
 * Builds the directories for each category.
 *
 * @param {string[]} categories
 *
 * @returns {void}
 */
function buildCategoryDirectories(categories: string[]): void {
    for (const category of categories) {
        buildDirectory(path.join(outputDir, category));
    }
}

/**
 * Builds the frontmatter for a {@link PaletteColor}.
 *
 * @param {PaletteColor} color
 * @param {string} category
 *
 * @returns {string}
 */
function buildPaletteColorFrontmatter(color: PaletteColor, category: string): string {
    let frontmatter = '---\n';
    frontmatter += "layout: 'palette-color'\n";

    if (color.name) {
        frontmatter += `title: '${color.name} (${color.hex})'\n`;
        frontmatter += `name: '${color.name}'\n`;
    } else {
        // TODO - if color.name is undefined, request the name from the color names cache.
        frontmatter += `title: '${color.hex}'\n`;
        frontmatter += `name: '${color.hex}'\n`;
    }

    frontmatter += `hex: '${color.hex}'\n`;
    frontmatter += `color_category: '${category}'\n`;

    // TODO - Add color luminance
    // TODO - Add color contrast category

    frontmatter += '---\n';
    return frontmatter;
}

/**
 * Builds the Markdown string for a {@link PaletteColor} and saves it to a file.
 *
 * @param {PaletteColor} color
 * @param {string} category
 *
 * @returns {void}
 */
function savePaletteColorMarkdown(color: PaletteColor, category: string): void {
    // TODO - assert well-formed PaletteColor
    const categoryDirectory: string = path.join(outputDir, category);
    console.debug(categoryDirectory);
    // TODO - build Markdown string
    let markdown: string = '';
    markdown += buildPaletteColorFrontmatter(color, category);
    // TODO - Save Markdown string to file (synchronous)
    console.debug(`PALETTE COLOR MARKDOWN - ${color.hex}:\n${markdown}`);
}

/**
 * Main method.
 *
 * @returns {void}
 */
function main(): void {
    console.debug('START');

    buildDirectory(outputDir);
    buildCategoryDirectories(colorCategories.map((paletteColor: ColorCategory): string => paletteColor.category));

    // TODO - Save palette color markdown asynchronously
    colorCategories.forEach((colorCategory: ColorCategory): void => {
        colorCategory.colors.forEach((color: PaletteColor): void => {
            savePaletteColorMarkdown(color, colorCategory.category);
        });
    });

    console.debug('COMPLETE');
}

main();

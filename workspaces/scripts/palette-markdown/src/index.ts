/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import path from 'path';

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
import { HexColorUtility, ObjectUtility } from '@blwatkins/utils';

import {
    Directory,
    buildDirectory,
    makeDirectory,
    populateDirectoryPathMap,
    outputBaseName,
    paletteColorsBaseName,
    paletteColorsPath,
    paletteDirectory,
    palettePathMap,
    palettesPath,
    sourcePath
} from './directories';

import { PaletteColorDocument, ColorCategory } from './palette-color-document';
import { PaletteDocument, PaletteCategory } from './palette-document';

interface ColorCollection { readonly category: ColorCategory; readonly colors: PaletteColor[]; }

interface PaletteCollection { readonly category: PaletteCategory; readonly palettes: Palette[]; }

const colorCollections: ColorCollection[] = [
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

/**
 * Main method.
 *
 * @see {@link makeDirectory}
 *
 * @returns {Promise<void>}
 *
 * @throws {PrimitiveTypeError} When {@link sourcePath} is not a well-formed, single-line text string.
 */
async function main(): Promise<void> {
    console.debug('SCRIPT START');

    const colorCategoryDirectories: Directory[] = colorCollections.map((colorCollection: ColorCollection): Directory => {
        return buildDirectory(colorCollection.category);
    });

    const paletteColorsDirectory: Directory = buildDirectory(paletteColorsBaseName, colorCategoryDirectories);
    const outputDirectory: Directory = buildDirectory(outputBaseName, [paletteColorsDirectory, paletteDirectory]);
    makeDirectory(path.join(sourcePath, '..'), outputDirectory);

    for (const directory of paletteDirectory.subdirectories ?? []) {
        populateDirectoryPathMap('', directory, palettePathMap);
    }

    for (const colorCategory of colorCollections) {
        for (const color of colorCategory.colors) {
            try {
                const document: PaletteColorDocument = new PaletteColorDocument({
                    color,
                    category: colorCategory.category
                });

                paletteColorDocuments.set(color.hex.toUpperCase(), document);
            } catch {
                if (ObjectUtility.isObject(color) && HexColorUtility.isHexColor(color.hex)) {
                    console.error(`Failed to build a ${colorCategory.category} palette color document for ${color.hex}.`);
                } else {
                    console.error(`Failed to build a ${colorCategory.category} palette color document.`);
                }

                process.exitCode = 1;
            }
        }
    }

    for (const paletteCategory of paletteCategories) {
        for (const palette of paletteCategory.palettes) {
            try {
                // TODO - look up if palette document exists
                const document: PaletteDocument = new PaletteDocument(palette);
                document.saveSync(palettesPath);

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
        }
    }

    const documentPromises: Promise<void>[] = [];

    for (const document of paletteDocuments.values()) {
        documentPromises.push(document.save(palettesPath));
    }

    for (const document of paletteColorDocuments.values()) {
        documentPromises.push(document.save(paletteColorsPath));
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

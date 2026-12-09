/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { NameUtility, SlugUtility, Slug } from '@blwatkins/base-schemas';

import {
    blackPaletteColors,
    bluePaletteColors,
    greenPaletteColors,
    pinkPaletteColors,
    purplePaletteColors
} from '@blwatkins/palette-colors';

import { PaletteColorUtility, Palette, PaletteColor, PaletteColorSlug } from '@blwatkins/palette-schemas';
import { p_brittni } from '@blwatkins/palettes';
import { HexColorUtility, ObjectUtility } from '@blwatkins/utils';

import {
    Directory,
    buildDirectory,
    makeDirectory,
    populateDirectoryPathMap,
    outputBaseName,
    packagePath,
    paletteColorsBaseName,
    paletteColorsPath,
    paletteDirectory,
    palettePathMap,
    palettesPath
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
const paletteCollections: PaletteCollection[] = [
    {
        category: 'miscellaneous',
        palettes: [p_brittni]
    }
];

const paletteColorDocuments: Map<PaletteColorSlug, PaletteColorDocument> = new Map<PaletteColorSlug, PaletteColorDocument>();
const paletteDocuments: Map<Slug, PaletteDocument> = new Map<Slug, PaletteDocument>();

/**
 * Main method.
 *
 * @see {@link makeDirectory}
 *
 * @returns {Promise<void>}
 *
 * @throws {PrimitiveTypeError} When {@link packagePath} is not a well-formed, single-line text string.
 */
async function main(): Promise<void> {
    console.debug('SCRIPT START');

    const colorCategoryDirectories: Directory[] = colorCollections.map((colorCollection: ColorCollection): Directory => {
        return buildDirectory(colorCollection.category);
    });

    const paletteColorsDirectory: Directory = buildDirectory(paletteColorsBaseName, colorCategoryDirectories);
    const outputDirectory: Directory = buildDirectory(outputBaseName, [paletteColorsDirectory, paletteDirectory]);
    makeDirectory(packagePath, outputDirectory);

    for (const directory of paletteDirectory.subdirectories ?? []) {
        populateDirectoryPathMap('', directory, palettePathMap);
    }

    for (const colorCategory of colorCollections) {
        for (const color of colorCategory.colors) {
            try {
                const colorKey: PaletteColorSlug = PaletteColorUtility.buildSlug(color);
                const document: PaletteColorDocument = new PaletteColorDocument({
                    color,
                    category: colorCategory.category
                });

                paletteColorDocuments.set(colorKey, document);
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

    for (const paletteCollection of paletteCollections) {
        for (const palette of paletteCollection.palettes) {
            try {
                const paletteKey: Slug = SlugUtility.buildSlug(palette.name);
                let document: PaletteDocument | undefined;

                if (paletteDocuments.has(paletteKey)) {
                    document = paletteDocuments.get(paletteKey);
                } else {
                    document = new PaletteDocument(palette);
                    paletteDocuments.set(paletteKey, document);
                }

                document?.addCategory(paletteCollection.category);

                for (const color of palette.colors) {
                    const colorKey: PaletteColorSlug = PaletteColorUtility.buildSlug(color.hex);

                    if (paletteColorDocuments.has(colorKey)) {
                        const colorDocument: PaletteColorDocument | undefined = paletteColorDocuments.get(colorKey);
                        colorDocument?.addPalette(palette.name);
                    }
                }
            } catch {
                if (ObjectUtility.isObject(palette) && NameUtility.isName(palette.name)) {
                    console.error(`Failed to build a ${paletteCollection.category} palette document for ${palette.name}.`);
                } else {
                    console.error(`Failed to build a ${paletteCollection.category} palette document.`);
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

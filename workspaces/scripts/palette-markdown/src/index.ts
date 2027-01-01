/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import {
    blackPaletteColors,
    bluePaletteColors,
    brownPaletteColors,
    cyanPaletteColors,
    grayPaletteColors,
    greenPaletteColors,
    indigoPaletteColors,
    limePaletteColors,
    magentaPaletteColors,
    neutralPaletteColors,
    orangePaletteColors,
    pinkPaletteColors,
    purplePaletteColors,
    redPaletteColors,
    tealPaletteColors,
    whitePaletteColors,
    yellowPaletteColors
} from '@blwatkins/palette-colors';

import { Palette, PaletteColor } from '@blwatkins/palette-schemas';

import {
    alexCristachePalettes,
    allPalettes,
    christmasPalettes,
    curatedPalettes,
    flowerPalettes,
    gemstonePalettes,
    holidayPalettes,
    mindfulPalettes,
    miscellaneousPalettes,
    naturePalettes
} from '@blwatkins/palettes';

import {
    HexColorUtility,
    NameUtility,
    ObjectUtility,
    SlugUtility,
    StringUtility
} from '@blwatkins/utils';

import {
    buildDirectory,
    Directory,
    makeDirectory,
    outputBaseName,
    packagePath,
    paletteColorsBaseName,
    paletteColorsPath,
    paletteDirectory,
    palettePathMap,
    palettesPath,
    populateDirectoryPathMap
} from './directories';

import { ColorCategory, PaletteColorDocument } from './palette-color-document';
import { PaletteCategory, PaletteDocument } from './palette-document';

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
        category: 'brown',
        colors: Array.from(brownPaletteColors.values())
    },
    {
        category: 'cyan',
        colors: Array.from(cyanPaletteColors.values())
    },
    {
        category: 'gray',
        colors: Array.from(grayPaletteColors.values())
    },
    {
        category: 'green',
        colors: Array.from(greenPaletteColors.values())
    },
    {
        category: 'indigo',
        colors: Array.from(indigoPaletteColors.values())
    },
    {
        category: 'lime',
        colors: Array.from(limePaletteColors.values())
    },
    {
        category: 'magenta',
        colors: Array.from(magentaPaletteColors.values())
    },
    {
        category: 'neutral',
        colors: Array.from(neutralPaletteColors.values())
    },
    {
        category: 'orange',
        colors: Array.from(orangePaletteColors.values())
    },
    {
        category: 'pink',
        colors: Array.from(pinkPaletteColors.values())
    },
    {
        category: 'purple',
        colors: Array.from(purplePaletteColors.values())
    },
    {
        category: 'red',
        colors: Array.from(redPaletteColors.values())
    },
    {
        category: 'teal',
        colors: Array.from(tealPaletteColors.values())
    },
    {
        category: 'white',
        colors: Array.from(whitePaletteColors.values())
    },
    {
        category: 'yellow',
        colors: Array.from(yellowPaletteColors.values())
    }
];

const paletteCollections: PaletteCollection[] = [
    {
        category: 'all',
        palettes: Array.from(allPalettes.values())
    },
    {
        category: 'curated',
        palettes: Array.from(curatedPalettes.values())
    },
    {
        category: 'alex-cristache',
        palettes: Array.from(alexCristachePalettes.values())
    },
    {
        category: 'mindful-palettes',
        palettes: Array.from(mindfulPalettes.values())
    },
    {
        category: 'holiday',
        palettes: Array.from(holidayPalettes.values())
    },
    {
        category: 'christmas',
        palettes: Array.from(christmasPalettes.values())
    },
    {
        category: 'miscellaneous',
        palettes: Array.from(miscellaneousPalettes.values())
    },
    {
        category: 'nature',
        palettes: Array.from(naturePalettes.values())
    },
    {
        category: 'flower',
        palettes: Array.from(flowerPalettes.values())
    },
    {
        category: 'gemstone',
        palettes: Array.from(gemstonePalettes.values())
    }
];

const paletteColorDocuments: Map<string, PaletteColorDocument> = new Map<string, PaletteColorDocument>();
const paletteDocuments: Map<string, PaletteDocument> = new Map<string, PaletteDocument>();

/**
 * Builds {@link PaletteColorDocument} objects and populates {@link paletteColorDocuments}.
 *
 * @returns {void}
 */
function buildPaletteColorDocuments(): void {
    for (const colorCollection of colorCollections) {
        for (const color of colorCollection.colors) {
            try {
                const colorKey: string = SlugUtility.toSlug(color.hex);

                if (paletteColorDocuments.has(colorKey)) {
                    console.error(`Failed to build a ${colorCollection.category} palette color document for ${color.hex}. PaletteColorDocument already exists.`);
                    process.exitCode = 1;
                } else {
                    const document: PaletteColorDocument = new PaletteColorDocument({
                        color,
                        category: colorCollection.category
                    });

                    paletteColorDocuments.set(colorKey, document);
                }
            } catch {
                if (ObjectUtility.isObject(color)
                    && StringUtility.isString(color.hex)
                    && HexColorUtility.isHexColor(color.hex)) {
                    console.error(`Failed to build a ${colorCollection.category} palette color document for ${color.hex}.`);
                } else {
                    console.error(`Failed to build a ${colorCollection.category} palette color document.`);
                }

                process.exitCode = 1;
            }
        }
    }
}

/**
 * Builds {@link PaletteDocument} objects and populates {@link paletteDocuments}.
 *
 * @returns {void}
 */
function buildPaletteDocuments(): void {
    for (const paletteCollection of paletteCollections) {
        for (const palette of paletteCollection.palettes) {
            try {
                const paletteKey: string = SlugUtility.toSlug(palette.name);
                let document: PaletteDocument | undefined;

                if (paletteDocuments.has(paletteKey)) {
                    document = paletteDocuments.get(paletteKey);

                    if (document?.paletteName !== palette.name) {
                        console.error(`Failed to build a ${paletteCollection.category} palette document for ${palette.name}. PaletteDocument already exists under a different name.`);
                        document = undefined;
                        process.exitCode = 1;
                    }
                } else {
                    document = new PaletteDocument(palette);
                    paletteDocuments.set(paletteKey, document);

                    for (const color of palette.colors) {
                        const colorKey: string = SlugUtility.toSlug(color.hex);

                        if (paletteColorDocuments.has(colorKey)) {
                            const colorDocument: PaletteColorDocument | undefined = paletteColorDocuments.get(colorKey);
                            colorDocument?.addPalette(palette.name);
                        }
                    }
                }

                if (document) {
                    document.addCategory(paletteCollection.category);
                }
            } catch {
                if (ObjectUtility.isObject(palette)
                    && StringUtility.isString(palette.name)
                    && NameUtility.isName(palette.name)) {
                    console.error(`Failed to build a ${paletteCollection.category} palette document for ${palette.name}.`);
                } else {
                    console.error(`Failed to build a ${paletteCollection.category} palette document.`);
                }

                process.exitCode = 1;
            }
        }
    }
}

/**
 * Builds the output directories, then builds and saves the palette and palette color Markdown documents.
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

    buildPaletteColorDocuments();
    buildPaletteDocuments();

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

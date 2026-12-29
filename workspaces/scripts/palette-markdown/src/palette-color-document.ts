/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import path from 'path';

import { URLSource } from '@blwatkins/base-schemas';
import { ChromaAdapter } from '@blwatkins/color-utils';
import { PaletteColorUtility, PaletteColor } from '@blwatkins/palette-schemas';
import { NameUtility, SlugUtility, StringUtility } from '@blwatkins/utils';

import { colorNamesCache } from './color-names-cache';
import { MarkdownDocument, Frontmatter, Markdown } from './markdown-document';

/**
 * Accepted color categories.
 */
export type ColorCategory = 'black'
    | 'blue'
    | 'brown'
    | 'cyan'
    | 'gray'
    | 'green'
    | 'indigo'
    | 'lime'
    | 'magenta'
    | 'neutral'
    | 'orange'
    | 'pink'
    | 'purple'
    | 'red'
    | 'teal'
    | 'white'
    | 'yellow';

/**
 * Accepted color contrast categories.
 */
type ColorContrastCategory = 'black-text' | 'white-text';

/**
 * Frontmatter data for a {@link PaletteColorDocument}.
 */
interface PaletteColorFrontmatter extends Frontmatter {
    /**
     * The color contrast category.
     *
     * @type {ColorContrastCategory}
     * @readonly
     */
    readonly contrast: ColorContrastCategory;

    /**
     * The color hex.
     *
     * @type {string}
     * @readonly
     */
    readonly hex: string;

    /**
     * The color luminance.
     *
     * @type {number}
     * @readonly
     */
    readonly luminance: number;

    /**
     * The color name.
     *
     * @type {string}
     * @readonly
     */
    readonly name: string;

    /**
     * The palettes that use the color.
     *
     * @type {Set<string>}
     * @readonly
     */
    readonly palettes: Set<string>;

    /**
     * The sources of the color.
     *
     * @type {URLSource[] | undefined}
     * @readonly
     */
    readonly sources: URLSource[] | undefined;
}

/**
 * Markdown data for a {@link PaletteColor}.
 */
interface PaletteColorMarkdown extends Markdown {
    /**
     * The frontmatter data of the document.
     *
     * @type {PaletteColorFrontmatter}
     * @readonly
     */
    readonly frontmatter: PaletteColorFrontmatter;
}

/**
 * Source data for a {@link PaletteColorDocument}.
 */
export interface PaletteColorSource {
    /**
     * The color data of the document.
     *
     * @type {PaletteColor}
     * @readonly
     */
    readonly color: PaletteColor;

    /**
     * The color category of the document.
     *
     * @type {ColorCategory}
     * @readonly
     */
    readonly category: ColorCategory;
}

/**
 * Markdown document for a {@link PaletteColor}.
 */
export class PaletteColorDocument extends MarkdownDocument<PaletteColorSource, PaletteColorMarkdown> {
    /**
     * The color category of the document.
     *
     * @type {ColorCategory}
     * @readonly
     * @private
     */
    readonly #category: ColorCategory;

    /**
     * The hex color of the document.
     *
     * @type {string}
     * @readonly
     * @private
     */
    readonly #hex: string;

    /**
     * Public constructor.
     *
     * @see {@link PaletteColorDocument.buildMarkdown}
     *
     * @param {PaletteColorSource} source
     *
     * @throws {SchemaTypeError} When `source.color` is not a well-formed {@link PaletteColor}.
     *
     * @public
     */
    public constructor(source: PaletteColorSource) {
        super(source);
        this.#category = source.category;
        this.#hex = source.color.hex;
    }

    /**
     * Converts the {@link PaletteColorDocument} to a string.
     *
     * @see {@link MarkdownDocument.formatYAML}
     *
     * @returns {string}
     *
     * @throws {PrimitiveTypeError} When a frontmatter string value is not a well-formed, single-line text string.
     *
     * @public
     * @override
     */
    public override toString(): string {
        let markdown: string = '';
        markdown += this.#buildFrontmatterString();
        return markdown;
    }

    /**
     * Builds the file path of the {@link PaletteColorDocument}.
     *
     * @param {string} directoryPath
     *
     * @returns {string}
     *
     * @protected
     * @override
     */
    protected override buildFilePath(directoryPath: string): string {
        const categoryDir: string = path.join(directoryPath, this.#category);
        const filenameSlug: string = SlugUtility.toSlug(this.#hex);
        return path.join(categoryDir, `pc-${filenameSlug}.md`);
    }

    /**
     * Builds the {@link PaletteColorMarkdown} of the {@link PaletteColorDocument}.
     *
     * @remarks This method is called during the construction of the {@link PaletteColorDocument}.
     * Never access instance properties during this method.
     *
     * @see {@link PaletteColorUtility.assertPaletteColor}
     *
     * @param {PaletteColorSource} source
     *
     * @returns {PaletteColorMarkdown}
     *
     * @throws {SchemaTypeError} When `source.color` is not a well-formed {@link PaletteColor}.
     *
     * @protected
     * @override
     */
    protected override buildMarkdown(source: PaletteColorSource): PaletteColorMarkdown {
        const frontmatter: PaletteColorFrontmatter = PaletteColorDocument.#buildFrontmatter(source.color, source.category);

        return {
            frontmatter
        };
    }

    /**
     * Saves the {@link PaletteColorDocument} to a file.
     *
     * @param {string} directoryPath
     *
     * @returns {Promise<void>}
     *
     * @public
     * @override
     */
    public override async save(directoryPath: string): Promise<void> {
        try {
            await super.save(directoryPath);
        } catch (error: unknown) {
            if (error instanceof Error) {
                console.error(`${error.name} - File save failed: ${error.message}`);
            } else {
                console.error('Unknown Error - File save failed.');
            }

            process.exitCode = 1;
        }
    }

    /**
     * Saves the {@link PaletteColorDocument} to a file synchronously.
     *
     * @param {string} directoryPath
     *
     * @returns {void}
     *
     * @public
     * @override
     */
    public override saveSync(directoryPath: string): void {
        try {
            super.saveSync(directoryPath);
        } catch (error: unknown) {
            if (error instanceof Error) {
                console.error(`${error.name} - File save failed: ${error.message}`);
            } else {
                console.error('Unknown Error - File save failed.');
            }

            process.exitCode = 1;
        }
    }

    /**
     * Adds a palette to the {@link PaletteColorDocument}.
     *
     * @see {@link StringUtility.assertString}
     * @see {@link NameUtility.assertName}
     *
     * @param {string} name
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `name` is not a string.
     * @throws {StringFormatError} When `name` is not a well-formed name.
     *
     * @public
     */
    public addPalette(name: string): void {
        StringUtility.assertString(name, 'name must be a string.');
        NameUtility.assertName(name, 'name must be a well-formed name.');
        this.markdown.frontmatter.palettes.add(name);
    }

    /**
     * Builds the data for {@link PaletteColorFrontmatter} from a {@link PaletteColor}.
     *
     * @see {@link PaletteColorUtility.assertPaletteColor}
     *
     * @param {PaletteColor} color
     * @param {ColorCategory} category
     *
     * @returns {PaletteColorFrontmatter}
     *
     * @throws {SchemaTypeError} When `color` is not a well-formed {@link PaletteColor}.
     *
     * @private
     */
    static #buildFrontmatter(color: PaletteColor, category: ColorCategory): PaletteColorFrontmatter {
        PaletteColorUtility.assertPaletteColor(color, 'color must be a well-formed PaletteColor.');
        const contrast: ColorContrastCategory = PaletteColorDocument.#getContrastCategory(color);
        const hex: string = color.hex;
        const luminance: number = Number.parseFloat(ChromaAdapter.luminance(color).toFixed(10));
        const sources: URLSource[] | undefined = color.sources;
        const colorName: string | undefined = color.name ?? colorNamesCache.getNameSync(color.hex);
        let name: string;
        let title: string;

        if (colorName) {
            name = colorName;
            title = `${name} (${color.hex})`;
        } else {
            name = color.hex;
            title = name;
        }

        let article: string = 'a';

        if (category === 'indigo' || category === 'orange') {
            article = 'an';
        }

        const description: string = `"${title}", ${article} ${category} color in TypeScript Studio.`;

        return {
            contrast,
            description,
            hex,
            luminance,
            name,
            title,
            palettes: new Set<string>(),
            sources
        };
    }

    /**
     * Gets the contrast category for a {@link PaletteColor}.
     *
     * @param {PaletteColor} color
     *
     * @returns {ColorContrastCategory}
     *
     * @private
     */
    static #getContrastCategory(color: PaletteColor): ColorContrastCategory {
        const blackContrast: number = ChromaAdapter.contrastRatio('#000000', color);
        const whiteContrast: number = ChromaAdapter.contrastRatio('#FFFFFF', color);

        if (blackContrast > whiteContrast) {
            return 'black-text';
        } else {
            return 'white-text';
        }
    }

    /**
     * Builds the frontmatter string.
     *
     * @see {@link MarkdownDocument.formatYAML}
     *
     * @returns {string}
     *
     * @throws {PrimitiveTypeError} When a frontmatter string value is not a well-formed, single-line text string.
     *
     * @private
     */
    #buildFrontmatterString(): string {
        const data: PaletteColorFrontmatter = this.markdown.frontmatter;
        let frontmatter: string = '---\n';
        frontmatter += `title: '${PaletteColorDocument.formatYAML(data.title)}'\n`;
        frontmatter += `description: '${PaletteColorDocument.formatYAML(data.description)}'\n`;
        frontmatter += "layout: 'palette-color'\n";
        frontmatter += `color_category: '${PaletteColorDocument.formatYAML(this.#category)}'\n`;
        frontmatter += `contrast: '${PaletteColorDocument.formatYAML(data.contrast)}'\n`;
        frontmatter += `hex: '${PaletteColorDocument.formatYAML(data.hex)}'\n`;
        frontmatter += `luminance: ${data.luminance}\n`;
        frontmatter += `name: '${PaletteColorDocument.formatYAML(data.name)}'\n`;
        frontmatter += PaletteColorDocument.buildArrayYAML(Array.from(data.palettes).sort(), 'palettes');
        frontmatter += PaletteColorDocument.buildURLSourcesYAML(data.sources);
        frontmatter += '---\n';
        return frontmatter;
    }
}

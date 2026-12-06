/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import path from 'path';

import { NameUtility, HexColorRGB, Name } from '@blwatkins/base-schemas';
import { ChromaAdapter } from '@blwatkins/color-utils';
import { PaletteColorUtility, PaletteColor } from '@blwatkins/palette-schemas';
import { PrimitiveTypeError } from '@blwatkins/utils';

import { MarkdownDocument, Frontmatter, Markdown } from './markdown-document';

/**
 * Accepted color categories.
 */
export type ColorCategory = 'black' | 'blue' | 'green' | 'pink' | 'purple';

/**
 * Accepted color contrast categories.
 */
type ColorContrastCategory = 'black-text' | 'white-text';

/**
 * Frontmatter data for a {@link PaletteColorDocument}.
 *
 * @see {@link Frontmatter}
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
     * @type {HexColorRGB}
     * @readonly
     */
    readonly hex: HexColorRGB;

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
     * @type {Name}
     * @readonly
     */
    readonly name: Name;

    /**
     * The palettes that use this color.
     *
     * @type {Set<Name>}
     * @readonly
     */
    readonly palettes: Set<Name>;
}

/**
 * Markdown data for a {@link PaletteColor}.
 *
 * @see {@link Markdown}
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
 *
 * @see {@link MarkdownDocument}
 */
export class PaletteColorDocument extends MarkdownDocument<PaletteColorSource> {
    /**
     * The color category of the document.
     *
     * @type {ColorCategory}
     * @private
     */
    readonly #category: ColorCategory;

    /**
     * The hex color of the document.
     *
     * @type {HexColorRGB}
     * @private
     */
    readonly #hex: HexColorRGB;

    /**
     * Public constructor.
     *
     * @see {@link PaletteColorDocument.buildMarkdown}
     *
     * @param {PaletteColorSource} source
     *
     * @throws {SchemaTypeError} When source color is not a well-formed {@link PaletteColor}.
     *
     * @public
     */
    public constructor(source: PaletteColorSource) {
        super(source);
        this.#category = source.category;
        this.#hex = source.color.hex;
    }

    /**
     * Builds the {@link PaletteColorMarkdown} of the {@link PaletteColorDocument}.
     *
     * @param {PaletteColorSource} source
     *
     * @returns {PaletteColorMarkdown}
     *
     * @throws {SchemaTypeError} When source color is not a well-formed {@link PaletteColor}.
     *
     * @public
     */
    public override buildMarkdown(source: PaletteColorSource): PaletteColorMarkdown {
        const frontmatter: PaletteColorFrontmatter = PaletteColorDocument.#buildFrontmatter(source.color, source.category);

        return {
            frontmatter
        };
    }

    /**
     * Converts the {@link PaletteColorDocument} to a string.
     *
     * @returns {string}
     *
     * @throws {PrimitiveTypeError} When a frontmatter string value is not a well-formed, single-line text string.
     *
     * @public
     */
    public override toString(): string {
        let markdown: string = '';
        markdown += this.#buildFrontmatterString();
        return markdown;
    }

    /**
     * Saves the {@link PaletteColorDocument} to a file.
     *
     * @see {@link PaletteColorDocument.toString}
     *
     * @param {string} paletteColorsDir
     *
     * @returns {Promise<void>}
     *
     * @public
     */
    public override async save(paletteColorsDir: string): Promise<void> {
        try {
            const filePath: string = this.#buildFilePath(paletteColorsDir);
            await super.save(filePath);
        } catch (error: unknown) {
            if (error instanceof PrimitiveTypeError) {
                console.error(`${error.name} - File save failed: ${error.message}`);
            } else {
                console.error(`Unknown Error - File save failed.`);
            }

            process.exitCode = 1;
        }
    }

    /**
     * Saves the {@link PaletteColorDocument} to a file synchronously.
     *
     * @see {@link PaletteColorDocument.toString}
     *
     * @param {string} paletteColorsDir
     *
     * @returns {void}
     *
     * @public
     */
    public override saveSync(paletteColorsDir: string): void {
        try {
            const filePath: string = this.#buildFilePath(paletteColorsDir);
            super.saveSync(filePath);
        } catch (error: unknown) {
            if (error instanceof PrimitiveTypeError) {
                console.error(`${error.name} - File save failed: ${error.message}`);
            } else {
                console.error(`Unknown Error - File save failed.`);
            }

            process.exitCode = 1;
        }
    }

    /**
     * Adds a palette to the {@link PaletteColorDocument}.
     *
     * @see {@link NameUtility.assertName}
     *
     * @param {Name} name
     *
     * @returns {void}
     *
     * @throws {SchemaTypeError} When name is not a well-formed Name.
     *
     * @public
     */
    public addPalette(name: Name): void {
        NameUtility.assertName(name, 'name must be a well-formed Name.');
        this.markdown.frontmatter.palettes.add(name);
    }

    /**
     * Gets the {@link PaletteColorMarkdown} instance.
     *
     * @returns {PaletteColorMarkdown}
     *
     * @protected
     */
    protected override get markdown(): PaletteColorMarkdown {
        return super.markdown as PaletteColorMarkdown;
    }

    /**
     * Builds the data for Markdown frontmatter from a {@link PaletteColor}.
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
        const hex: HexColorRGB = color.hex;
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

        const description: string = `${title}, a ${category} color in TypeScript Studio.`;

        return {
            contrast,
            description,
            hex,
            luminance,
            name,
            title,
            palettes: new Set<Name>()
        };
    }

    /**
     * Gets the contrast category for a {@link PaletteColor}.
     *
     * @param {PaletteColor} color
     *
     * @returns {ColorContrastCategory}
     *
     * @throws {UnsupportedTypeError} When the type of `color` is not supported by {@link ChromaAdapter}.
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
     * Builds the file path for the {@link PaletteColorDocument}.
     *
     * @param {string} paletteColorsDir
     *
     * @returns {string}
     *
     * @private
     */
    #buildFilePath(paletteColorsDir: string): string {
        const categoryDir: string = path.join(paletteColorsDir, this.#category);
        const filenameHex: string = this.#hex.substring(1).toLowerCase();
        return path.join(categoryDir, `pc-${filenameHex}.md`);
    }

    /**
     * Builds the frontmatter string.
     *
     * @see {@link formatYAML}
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
        frontmatter += '---\n';
        return frontmatter;
    }
}

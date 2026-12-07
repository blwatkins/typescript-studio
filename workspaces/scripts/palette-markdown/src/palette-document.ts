/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import path from 'path';

import { HexColorRGB, TitleUtility, Name, Title, URLSource } from '@blwatkins/base-schemas';
import { Palette, PaletteColor, PaletteUtility } from '@blwatkins/palette-schemas';

import { palettePathMap } from './directories';
import { MarkdownDocument, Frontmatter, Markdown } from './markdown-document';

/**
 * Accepted palette categories.
 */
export type PaletteCategory = 'all' | 'miscellaneous';

/**
 * Frontmatter data for a {@link PaletteDocument}.
 */
interface PaletteFrontmatter extends Frontmatter {
    /**
     * The categories of the palette.
     *
     * @type {Set<PaletteCategory>}
     * @readonly
     */
    readonly categories: Set<PaletteCategory>;

    /**
     * The colors of the palette.
     *
     * @type {HexColorRGB[]}
     * @readonly
     */
    readonly colors: HexColorRGB[];

    /**
     * The Coolors widget ID of the palette.
     *
     * @type {string}
     * @readonly
     */
    readonly coolorsID: string;

    /**
     * The name of the palette.
     *
     * @type {Name}
     * @readonly
     */
    readonly name: Name;

    /**
     * The sources of the palette.
     *
     * @type {URLSource[] | undefined}
     * @readonly
     */
    readonly sources: URLSource[] | undefined;
}

/**
 * Markdown data for a {@link Palette}.
 */
interface PaletteMarkdown extends Markdown {
    /**
     * The frontmatter data of the document.
     *
     * @type {PaletteFrontmatter}
     * @readonly
     */
    readonly frontmatter: PaletteFrontmatter;
}

/**
 * Markdown document for a {@link Palette}.
 */
export class PaletteDocument extends MarkdownDocument<Palette, PaletteMarkdown> {
    /**
     * Coolors widget IDs.
     *
     * @type {Map<string, number>}
     * @private
     */
    static readonly #coolorsIDs: Map<string, number> = new Map<string, number>();

    /**
     * The name of the palette.
     *
     * @type {Name}
     * @private
     */
    readonly #name: Name;

    /**
     * Public constructor.
     *
     * @see {@link PaletteDocument.buildMarkdown}
     *
     * @param {Palette} source
     *
     * @throws {SchemaTypeError} When `palette` is not a well-formed {@link Palette}.
     *
     * @public
     */
    public constructor(source: Palette) {
        super(source);
        this.#name = source.name;
    }

    /**
     * Converts the {@link PaletteDocument} to a string.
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
     * Builds the file path of the {@link PaletteDocument}.
     *
     * @param {string} directoryPath
     *
     * @returns {string}
     *
     * @protected
     * @override
     */
    protected override buildFilePath(directoryPath: string): string {
        const paletteNameDir: string = palettePathMap.get(this.#name.toLowerCase().charAt(0)) ?? '';
        const paletteDir: string = path.join(directoryPath, paletteNameDir);
        const filename: string = this.#name.toLowerCase().replaceAll(/\s+/g, '-').replaceAll(/[^A-Za-z0-9-]/g, '');
        return path.join(paletteDir, `p-${filename}.md`);
    }

    /**
     * Builds the {@link PaletteMarkdown} of the {@link PaletteDocument}.
     *
     * @remarks This method is called during the construction of the {@link PaletteDocument}.
     * Never access instance properties during this method.
     *
     * @see {@link PaletteUtility.assertPalette}
     *
     * @param {Palette} source
     *
     * @returns {PaletteMarkdown}
     *
     * @throws {SchemaTypeError} When `palette` is not a well-formed {@link Palette}.
     *
     * @protected
     * @override
     */
    protected override buildMarkdown(source: Palette): PaletteMarkdown {
        const frontmatter: PaletteFrontmatter = PaletteDocument.#buildFrontmatter(source);

        return {
            frontmatter
        };
    }

    /**
     * Saves the {@link PaletteDocument} to a file.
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
     * Saves the {@link PaletteDocument} to a file synchronously.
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
     * Adds a {@link PaletteCategory} to the {@link PaletteDocument}.
     *
     * @param {PaletteCategory} category
     *
     * @returns {void}
     *
     * @public
     */
    public addCategory(category: PaletteCategory): void {
        this.markdown.frontmatter.categories.add(category);
    }

    /**
     * Builds the data for {@link PaletteFrontmatter} from a {@link Palette}.
     *
     * @see {@link PaletteUtility.assertPalette}
     *
     * @param {Palette} palette
     *
     * @returns {PaletteFrontmatter}
     *
     * @throws {SchemaTypeError} When `palette` is not a well-formed {@link Palette}.
     *
     * @private
     */
    static #buildFrontmatter(palette: Palette): PaletteFrontmatter {
        PaletteUtility.assertPalette(palette, 'palette must be a well-formed Palette.');
        const categories: Set<PaletteCategory> = new Set<PaletteCategory>(['all']);
        const name: Name = palette.name;
        const title: Title = `${name} Palette`;
        const description: string = `${name}, a palette in TypeScript Studio.`;
        const sources: URLSource[] | undefined = palette.sources;

        const colors: HexColorRGB[] = palette.colors.map((color: PaletteColor): HexColorRGB => {
            return color.hex;
        });

        const coolorsID: string = PaletteDocument.#buildCoolorsId(colors);

        TitleUtility.assertTitle(title);

        return {
            categories,
            colors,
            coolorsID,
            description,
            name,
            sources,
            title
        };
    }

    /**
     * Builds a Coolors widget ID from a list of colors.
     *
     * @param {HexColorRGB[]} colors
     *
     * @returns {string}
     *
     * @private
     */
    static #buildCoolorsId(colors: HexColorRGB[]): string {
        let id = 'palette-';

        colors.forEach((color: HexColorRGB): void => {
            id += color.substring(1).toLowerCase() + '-';
        });

        const idCount: number = PaletteDocument.#coolorsIDs.get(id) ?? 0;
        id += idCount.toString();
        PaletteDocument.#coolorsIDs.set(id, idCount + 1);
        return id;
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
        const data: PaletteFrontmatter = this.markdown.frontmatter;
        let frontmatter: string = '---\n';
        frontmatter += `title: '${PaletteDocument.formatYAML(data.title)}'\n`;
        frontmatter += `description: '${PaletteDocument.formatYAML(data.description)}'\n`;
        frontmatter += "layout: 'palette'\n";
        frontmatter += PaletteDocument.buildArrayYAML(Array.from(data.categories).sort(), 'categories');
        frontmatter += PaletteDocument.buildArrayYAML(data.colors, 'colors');
        frontmatter += `coolors_id: '${PaletteDocument.formatYAML(data.coolorsID)}'\n`;
        frontmatter += `name: '${PaletteDocument.formatYAML(data.name)}'\n`;
        frontmatter += PaletteDocument.buildURLSourcesYAML(data.sources);
        frontmatter += '---\n';
        return frontmatter;
    }
}

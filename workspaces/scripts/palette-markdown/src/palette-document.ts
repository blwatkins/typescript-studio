/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import path from 'path';

import { HexColorRGB, TitleUtility, Name, Title, URLSource } from '@blwatkins/base-schemas';
import { Palette, PaletteColor, PaletteUtility } from '@blwatkins/palette-schemas';
import { PrimitiveTypeError } from '@blwatkins/utils';

import { MarkdownDocument, Frontmatter, Markdown } from './markdown-document';

export type PaletteCategory = 'all' | 'miscellaneous';

interface PaletteFrontmatter extends Frontmatter {
    readonly categories: Set<PaletteCategory>;
    readonly colors: HexColorRGB[];
    readonly coolorsID: string;
    readonly name: Name;
    readonly sources: URLSource[] | undefined;
}

interface PaletteMarkdown extends Markdown {
    readonly frontmatter: PaletteFrontmatter;
}

// TODO - build palette name directories iteratively
const paletteDirectories: Record<string, string> = {
    a: 'a-m/a-f/a-c/a',
    b: 'a-m/a-f/a-c/b',
    c: 'a-m/a-f/a-c/c',
    d: 'a-m/a-f/d-f/d',
    e: 'a-m/a-f/d-f/e',
    f: 'a-m/a-f/d-f/f',
    g: 'a-m/g-m/g-i/g',
    h: 'a-m/g-m/g-i/h',
    i: 'a-m/g-m/g-i/i',
    j: 'a-m/g-m/j-m/j',
    k: 'a-m/g-m/j-m/k',
    l: 'a-m/g-m/j-m/l',
    m: 'a-m/g-m/j-m/m',
    n: 'n-z/n-s/n-p/n',
    o: 'n-z/n-s/n-p/o',
    p: 'n-z/n-s/n-p/p',
    q: 'n-z/n-s/q-s/q',
    r: 'n-z/n-s/q-s/r',
    s: 'n-z/n-s/q-s/s',
    t: 'n-z/t-z/t-v/t',
    u: 'n-z/t-z/t-v/u',
    v: 'n-z/t-z/t-v/v',
    w: 'n-z/t-z/w-z/w',
    x: 'n-z/t-z/w-z/x',
    y: 'n-z/t-z/w-z/y',
    z: 'n-z/t-z/w-z/z'
};

export class PaletteDocument extends MarkdownDocument<Palette, PaletteMarkdown> {
    static readonly #ids: Map<string, number> = new Map<string, number>();

    readonly #colors: Set<HexColorRGB> = new Set<HexColorRGB>();
    readonly #name: Name;

    /**
     * Public constructor.
     *
     * @see {@link PaletteDocument.buildMarkdown}
     *
     * @param {Palette} source
     *
     * @throws {SchemaTypeError} When `palette` is not a well-formed {@link Palette}.
     * @throws {SchemaTypeError} When the title is not a well-formed {@link Title}.
     *
     * @public
     */
    public constructor(source: Palette) {
        super(source);
        this.#name = source.name;

        source.colors.forEach((color: PaletteColor): void => {
            this.#colors.add(color.hex);
        });
    }

    /**
     * Converts the {@link PaletteDocument} to a string.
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
        const paletteNameDir: string = paletteDirectories[this.#name.charAt(0)] ?? '';
        const paletteDir: string = path.join(directoryPath, paletteNameDir);
        const filename: string = this.#name.toLowerCase().replace(' ', '-').replace(/[^A-Za-z0-9-]/g, '');
        return path.join(paletteDir, `p-${filename}.md`);
    }

    /**
     * Builds the {@link PaletteMarkdown} of the {@link PaletteDocument}.
     *
     * @remarks This method is called during the construction of the {@link PaletteDocument}.
     * Never access instance properties during this method.
     *
     * @param {Palette} source
     *
     * @returns {PaletteMarkdown}
     *
     * @throws {SchemaTypeError} When `palette` is not a well-formed {@link Palette}.
     * @throws {SchemaTypeError} When the title is not a well-formed {@link Title}.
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
     * @see {@link MarkdownDocument.save}
     * @see {@link PaletteDocument.toString}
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
            if (error instanceof PrimitiveTypeError) {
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
     * @see {@link MarkdownDocument.saveSync}
     * @see {@link PaletteDocument.toString}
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
            if (error instanceof PrimitiveTypeError) {
                console.error(`${error.name} - File save failed: ${error.message}`);
            } else {
                console.error('Unknown Error - File save failed.');
            }

            process.exitCode = 1;
        }
    }

    public get colors(): HexColorRGB[] {
        return Array.from(this.#colors);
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
     * @throws {SchemaTypeError} When the title is not a well-formed {@link Title}.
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

    static #buildCoolorsId(colors: HexColorRGB[]): string {
        let id = 'palette-';

        colors.forEach((color: HexColorRGB): void => {
            id += color.substring(1).toLowerCase() + '-';
        });

        const idCount: number = PaletteDocument.#ids.get(id) ?? 0;
        id += idCount.toString();
        PaletteDocument.#ids.set(id, idCount + 1);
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
        frontmatter += `name: '${PaletteDocument.formatYAML(data.name)}'\n`;
        // TODO - process all palette properties
        // TODO - process URL sources
        frontmatter += '---\n';
        return frontmatter;
    }
}

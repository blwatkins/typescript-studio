/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { HexColorRGB, Name, Title, TitleUtility, URLSource } from '@blwatkins/base-schemas';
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

export class PaletteDocument extends MarkdownDocument<Palette, PaletteMarkdown> {
    static readonly #ids: Map<string, number> = new Map<string, number>();

    readonly #colors: Set<HexColorRGB> = new Set<HexColorRGB>();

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
        source.colors.forEach((color: PaletteColor): void => {
            this.#colors.add(color.hex);
        });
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
        let id = 'palette-'

        colors.forEach((color: HexColorRGB): void => {
            id += color.substring(1).toLowerCase() + '-';
        });

        let idCount: number = PaletteDocument.#ids.get(id) ?? 0;
        id += idCount.toString();
        PaletteDocument.#ids.set(id, idCount + 1);
        return id;
    }
}

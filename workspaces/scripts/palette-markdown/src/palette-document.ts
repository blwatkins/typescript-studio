/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { HexColorRGB, Name, URLSource } from '@blwatkins/base-schemas';
import { Palette } from '@blwatkins/palette-schemas';

import { MarkdownDocument, Frontmatter, Markdown } from './markdown-document';

export type PaletteCategory = 'all' | 'miscellaneous';

interface PaletteFrontmatter extends Frontmatter {
    readonly categories: Set<PaletteCategory>;
    readonly colors: HexColorRGB[];
    readonly coolorsID: string;
    readonly name: Name;
    readonly sources: URLSource[];
}

interface PaletteMarkdown extends Markdown {
    readonly frontmatter: PaletteFrontmatter;
}

export class PaletteDocument extends MarkdownDocument<Palette, PaletteMarkdown> {

}

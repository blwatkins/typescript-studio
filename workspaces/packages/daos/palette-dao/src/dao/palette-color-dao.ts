/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { URLSourceDAO } from '@blwatkins/base-dao';
import { PaletteColor } from '@blwatkins/palette-schemas';

export abstract class PaletteColorDAO {
    public abstract getBySlug(slug: string): PaletteColor | undefined;

    public abstract getByHex(hex: string): PaletteColor | undefined;

    public abstract getByName(name: string): PaletteColor | undefined;

    public abstract create(paletteColor: PaletteColor, urlSourceDAO: URLSourceDAO): string | undefined;

    public abstract update(slug: string, paletteColor: PaletteColor, urlSourceDAO: URLSourceDAO): boolean;

    public abstract deleteBySlug(slug: string): boolean;

    public abstract deleteByHex(hex: string): boolean;

    public abstract deleteByName(name: string): boolean;
}

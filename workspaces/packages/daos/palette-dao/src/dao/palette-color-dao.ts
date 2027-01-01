/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColor } from '@blwatkins/palette-schemas';

export abstract class PaletteColorDAO {
    public abstract create(paletteColor: PaletteColor): string | undefined;

    public abstract getBySlug(slug: string): PaletteColor | undefined;

    public abstract getByHex(hex: string): PaletteColor | undefined;

    public abstract getByName(name: string): PaletteColor | undefined;

    public abstract update(slug: string, paletteColor: PaletteColor): boolean;

    public abstract deleteBySlug(slug: string): boolean;

    public abstract deleteByHex(hex: string): boolean;

    public abstract deleteByName(name: string): boolean;
}

/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { HexColorRGB } from '@blwatkins/base-schemas';
import { PaletteColor, PaletteColorSlug } from '@blwatkins/palette-schemas';

export abstract class PaletteColorDAO {
    public abstract getAll(limit: number): PaletteColor[];

    public abstract getById(id: number): PaletteColor | undefined;

    public abstract getByHex(hex: HexColorRGB): PaletteColor | undefined;

    public abstract getBySlug(slug: PaletteColorSlug): PaletteColor | undefined;
}

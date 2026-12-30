/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColor } from '@blwatkins/palette-schemas';

export abstract class PaletteColorDAO {
    public abstract getAll(limit: number): PaletteColor[];

    public abstract getById(id: number): PaletteColor | undefined;

    public abstract getByHex(hex: string): PaletteColor | undefined;

    public abstract getBySlug(slug: string): PaletteColor | undefined;
}

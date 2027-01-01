/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColor } from '@blwatkins/palette-schemas';

export abstract class PaletteColorDAO {
    public abstract create(paletteColor: PaletteColor): Promise<string>;

    public abstract getBySlug(slug: string): Promise<PaletteColor | undefined>;

    public abstract getByHex(hex: string): Promise<PaletteColor | undefined>;

    public abstract getByName(name: string): Promise<PaletteColor | undefined>;

    public abstract update(slug: string, paletteColor: PaletteColor): Promise<boolean>;

    public abstract deleteBySlug(slug: string): Promise<boolean>;

    public abstract deleteByHex(hex: string): Promise<boolean>;

    public abstract deleteByName(name: string): Promise<boolean>;
}

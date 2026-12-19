/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { HexColorRGB } from '@blwatkins/base-schemas'
import { PaletteColor, PaletteColorSlug } from '@blwatkins/palette-schemas';

import { PaletteColorDAO } from '../dao';

export class SequelizePaletteColorDAO extends PaletteColorDAO {
    public constructor() {
        super();
    }

    public override getAll(limit: number): PaletteColor[] {
        return [];
    }

    public override getByHex(hex: HexColorRGB): PaletteColor | undefined {
        return undefined;
    }

    public override getById(id: number): PaletteColor | undefined {
        return undefined;
    }

    public override getBySlug(slug: PaletteColorSlug): PaletteColor | undefined {
        return undefined;
    }
}

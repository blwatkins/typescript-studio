/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColor } from '@blwatkins/palette-schemas';

import { PaletteColorDAO } from '../dao';

export class SequelizePaletteColorDAO extends PaletteColorDAO {
    public constructor() {
        super();
    }

    public override async create(_paletteColor: PaletteColor): Promise<string> {
        return Promise.resolve('');
    }

    public override async deleteByHex(_hex: string): Promise<boolean> {
        return Promise.resolve(false);
    }

    public override async deleteByName(_name: string): Promise<boolean> {
        return Promise.resolve(false);
    }

    public override async deleteBySlug(_slug: string): Promise<boolean> {
        return Promise.resolve(false);
    }

    public override async getByHex(_hex: string): Promise<PaletteColor | undefined> {
        return Promise.resolve(undefined);
    }

    public override async getByName(_name: string): Promise<PaletteColor | undefined> {
        return Promise.resolve(undefined);
    }

    public override async getBySlug(_slug: string): Promise<PaletteColor | undefined> {
        return Promise.resolve(undefined);
    }

    public override async update(_slug: string, _paletteColor: PaletteColor): Promise<boolean> {
        return Promise.resolve(false);
    }
}

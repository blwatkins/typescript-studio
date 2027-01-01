/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { PaletteColor } from '@blwatkins/palette-schemas';

import { PaletteColorDAO } from '../dao';

/**
 * A data access object for {@link PaletteColor} objects, using Sequelize.
 */
export class SequelizePaletteColorDAO extends PaletteColorDAO {
    /**
     * Public constructor.
     *
     * @public
     */
    public constructor() {
        super();
    }

    /**
     * @override
     *
     * @inheritDoc
     */
    public override async create(_paletteColor: PaletteColor): Promise<string> {
        return Promise.resolve('');
    }

    /**
     * @override
     *
     * @inheritDoc
     */
    public override async deleteByHex(_hex: string): Promise<boolean> {
        return Promise.resolve(false);
    }

    /**
     * @override
     *
     * @inheritDoc
     */
    public override async deleteByName(_name: string): Promise<boolean> {
        return Promise.resolve(false);
    }

    /**
     * @override
     *
     * @inheritDoc
     */
    public override async deleteBySlug(_slug: string): Promise<boolean> {
        return Promise.resolve(false);
    }

    /**
     * @override
     *
     * @inheritDoc
     */
    public override async getByHex(_hex: string): Promise<PaletteColor | undefined> {
        return Promise.resolve(undefined);
    }

    /**
     * @override
     *
     * @inheritDoc
     */
    public override async getByName(_name: string): Promise<PaletteColor | undefined> {
        return Promise.resolve(undefined);
    }

    /**
     * @override
     *
     * @inheritDoc
     */
    public override async getBySlug(_slug: string): Promise<PaletteColor | undefined> {
        return Promise.resolve(undefined);
    }

    /**
     * @override
     *
     * @inheritDoc
     */
    public override async update(_slug: string, _paletteColor: PaletteColor): Promise<boolean> {
        return Promise.resolve(false);
    }
}

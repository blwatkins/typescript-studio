/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { PaletteColor } from '@blwatkins/palette-schemas';
import { UnsupportedOperationError } from '@blwatkins/utils';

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
     * @throws {UnsupportedOperationError}
     *
     * @override
     *
     * @inheritDoc
     */
    public override async create(_paletteColor: PaletteColor): Promise<never> {
        // TODO - implement create
        return Promise.reject(new UnsupportedOperationError());
    }

    /**
     * @throws {UnsupportedOperationError}
     *
     * @override
     *
     * @inheritDoc
     */
    public override async deleteByHex(_hex: string): Promise<never> {
        // TODO - implement deleteByHex
        return Promise.reject(new UnsupportedOperationError());
    }

    /**
     * @throws {UnsupportedOperationError}
     *
     * @override
     *
     * @inheritDoc
     */
    public override async deleteByName(_name: string): Promise<never> {
        // TODO - implement deleteByName
        return Promise.reject(new UnsupportedOperationError());
    }

    /**
     * @throws {UnsupportedOperationError}
     *
     * @override
     *
     * @inheritDoc
     */
    public override async deleteBySlug(_slug: string): Promise<never> {
        // TODO - implement deleteBySlug
        return Promise.reject(new UnsupportedOperationError());
    }

    /**
     * @throws {UnsupportedOperationError}
     *
     * @override
     *
     * @inheritDoc
     */
    public override async getByHex(_hex: string): Promise<never> {
        // TODO - implement getByHex
        return Promise.reject(new UnsupportedOperationError());
    }

    /**
     * @throws {UnsupportedOperationError}
     *
     * @override
     *
     * @inheritDoc
     */
    public override async getByName(_name: string): Promise<never> {
        // TODO - implement getByName
        return Promise.reject(new UnsupportedOperationError());
    }

    /**
     * @throws {UnsupportedOperationError}
     *
     * @override
     *
     * @inheritDoc
     */
    public override async getBySlug(_slug: string): Promise<never> {
        // TODO - implement getBySlug
        return Promise.reject(new UnsupportedOperationError());
    }

    /**
     * @throws {UnsupportedOperationError}
     *
     * @override
     *
     * @inheritDoc
     */
    public override async update(_slug: string, _paletteColor: PaletteColor): Promise<never> {
        // TODO - implement update
        return Promise.reject(new UnsupportedOperationError());
    }
}

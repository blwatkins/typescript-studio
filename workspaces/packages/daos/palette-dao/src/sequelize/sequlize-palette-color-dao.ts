/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { DataTypes, Model, Sequelize } from 'sequelize';

import { AccessConfigurationError } from '@blwatkins/base-dao';
import { PaletteColor } from '@blwatkins/palette-schemas';
import { HexColorUtility, NameUtility, StringUtility } from '@blwatkins/utils';

import { PaletteColorDAO } from '../dao';

class PaletteColorModel extends Model {}

export class SequelizePaletteColorDAO extends PaletteColorDAO {
    static #initialized: boolean = false;

    public constructor() {
        super();
    }

    public static get modelName(): string {
        return 'PaletteColor';
    }

    public static initialize(sequelize: Sequelize): void {
        if (SequelizePaletteColorDAO.#initialized) {
            return;
        }

        PaletteColorModel.init(
            {
                slug: {
                    type: DataTypes.STRING(6),
                    primaryKey: true,
                    validate: {
                        is: HexColorUtility.hexColorSlug
                    }
                },
                name: {
                    type: DataTypes.STRING(NameUtility.maxLength),
                    allowNull: false,
                    unique: true,
                    validate: {
                        isName(value: unknown): void {
                            StringUtility.assertString(value);
                            NameUtility.assertName(value);
                        }
                    }
                }
            },
            {
                sequelize,
                modelName: SequelizePaletteColorDAO.modelName,
                timestamps: true
            }
        );

        SequelizePaletteColorDAO.#initialized = true;
    }

    public override getAll(limit: number): PaletteColor[] {
        if (!SequelizePaletteColorDAO.#initialized) {
            throw new AccessConfigurationError('PaletteColorDAO not initialized.');
        }

        console.log(limit);
        return [];
    }

    public override getByHex(hex: string): PaletteColor | undefined {
        if (!SequelizePaletteColorDAO.#initialized) {
            throw new AccessConfigurationError('PaletteColorDAO not initialized.');
        }

        console.log(hex);
        return undefined;
    }

    public override getById(id: number): PaletteColor | undefined {
        if (!SequelizePaletteColorDAO.#initialized) {
            throw new AccessConfigurationError('PaletteColorDAO not initialized.');
        }

        console.log(id);
        return undefined;
    }

    public override getBySlug(slug: string): PaletteColor | undefined {
        if (!SequelizePaletteColorDAO.#initialized) {
            throw new AccessConfigurationError('PaletteColorDAO not initialized.');
        }

        console.log(slug);
        return undefined;
    }
}

/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { DataTypes, Sequelize, Model } from 'sequelize';

import { HexColorRGB, nameMaxLength } from '@blwatkins/base-schemas'
import { PaletteColor, PaletteColorSlug } from '@blwatkins/palette-schemas';
import { HexColorUtility, StringUtility } from '@blwatkins/utils';

import { PaletteColorDAO } from '../dao';

export class SequelizePaletteColorDAO extends PaletteColorDAO {
    static #sequelize: Sequelize | undefined = undefined;
    static #model;

    public constructor() {
        super();
    }

    public static get modelName(): string {
        return 'PaletteColor';
    }

    public static initialize(sequelize: Sequelize): void {
        const PaletteColor = sequelize.define(
            SequelizePaletteColorDAO.modelName,
            {
                slug: {
                    type: DataTypes.STRING(6),
                    primaryKey: true,
                    validate: {
                        is: HexColorUtility.hexColorSlug
                    }
                },
                name: {
                    type: DataTypes.STRING(nameMaxLength),
                    allowNull: false,
                    unique: true,
                    validate: {
                        len: [1, nameMaxLength],
                        isSingleLineText(value: unknown): void {
                            StringUtility.assertSingleLineText(value);
                        }
                    }
                }
            },
            {
                timestamps: true
            });

        SequelizePaletteColorDAO.#sequelize = sequelize;
        SequelizePaletteColorDAO.#model = PaletteColor;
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

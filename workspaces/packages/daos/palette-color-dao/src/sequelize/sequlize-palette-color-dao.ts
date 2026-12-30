/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { DataTypes, Sequelize } from 'sequelize';

import { PaletteColor } from '@blwatkins/palette-schemas';
import { HexColorUtility, NameUtility, SingleLineUtility, StringUtility } from '@blwatkins/utils';

import { PaletteColorDAO } from '../dao';

export class SequelizePaletteColorDAO extends PaletteColorDAO {
    public constructor() {
        super();
    }

    public static get modelName(): string {
        return 'PaletteColor';
    }

    public static initialize(sequelize: Sequelize): void {
        const PaletteColorModel = sequelize.define(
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
                    type: DataTypes.STRING(NameUtility.maxLength),
                    allowNull: false,
                    unique: true,
                    validate: {
                        len: [1, NameUtility.maxLength],
                        isSingleLineText(value: unknown): void {
                            StringUtility.assertString(value);
                            SingleLineUtility.assertSingleLineText(value);
                        }
                    }
                }
            },
            {
                timestamps: true
            }
        );

        console.log(PaletteColorModel);
    }

    public override getAll(limit: number): PaletteColor[] {
        console.log(limit);
        return [];
    }

    public override getByHex(hex: string): PaletteColor | undefined {
        console.log(hex);
        return undefined;
    }

    public override getById(id: number): PaletteColor | undefined {
        console.log(id);
        return undefined;
    }

    public override getBySlug(slug: string): PaletteColor | undefined {
        console.log(slug);
        return undefined;
    }
}

/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { DataTypes, Model, Sequelize } from 'sequelize';

import { URLSource, URLSourceUtility } from '@blwatkins/base-schemas';
import { DataAccessConfigurationError } from '@blwatkins/dao';
import { translateError } from '@blwatkins/sequelize-dao';
import { StringUtility, TitleUtility } from '@blwatkins/utils';

import { URLSourceDAO } from '../dao';

class URLSourceModel extends Model {
    declare id: number;
    declare url: string;
    declare title: string | null;
}

export class SequelizeURLSourceDAO extends URLSourceDAO {
    /**
     * Is the {@link URLSource} model initialized?
     *
     * @type {boolean}
     * @private
     */
    static #isInitialized: boolean = false;

    /**
     * Public constructor.
     *
     * @public
     */
    public constructor() {
        super();
    }

    /**
     * Is the {@link URLSource} model initialized?
     *
     * @returns {boolean}
     *
     * @public
     */
    public static get isInitialized(): boolean {
        return SequelizeURLSourceDAO.#isInitialized;
    }

    /**
     * Gets the model name of the {@link URLSource} model.
     *
     * @returns {string}
     *
     * @public
     */
    public static get modelName(): 'URLSource' {
        return 'URLSource';
    }

    /**
     * Initializes the {@link URLSource} model.
     *
     * @param {Sequelize} sequelize
     *
     * @returns {void}
     *
     * @public
     */
    public static initialize(sequelize: Sequelize): void {
        if (SequelizeURLSourceDAO.isInitialized) {
            return;
        }

        URLSourceModel.init(
            {
                id: {
                    type: DataTypes.INTEGER,
                    primaryKey: true,
                    autoIncrement: true
                },
                url: {
                    type: DataTypes.STRING,
                    allowNull: false,
                    unique: true,
                    validate: {
                        isUrl: true
                    }
                },
                title: {
                    type: DataTypes.STRING(TitleUtility.maxLength),
                    allowNull: true,
                    unique: false,
                    validate: {
                        isTitle(value: unknown): void {
                            StringUtility.assertString(value);
                            TitleUtility.assertTitle(value);
                        }
                    }
                }
            },
            {
                sequelize,
                modelName: SequelizeURLSourceDAO.modelName,
                timestamps: true
            }
        );

        SequelizeURLSourceDAO.#isInitialized = true;
    }

    /**
     *
     * @param {URLSource} urlSource
     *
     * @throws {SchemaTypeError} When `urlSource` is not a well-formed {@link URLSource}.
     *
     * @override
     * @public
     *
     * @async
     */
    public override async create(urlSource: URLSource): Promise<number> {
        if (!SequelizeURLSourceDAO.isInitialized) {
            throw new DataAccessConfigurationError('URLSourceDAO not initialized.');
        }

        URLSourceUtility.assertURLSource(urlSource);
        const source: URLSourceModel = URLSourceModel.build({
            url: urlSource.url,
            title: urlSource.title ?? null
        });

        try {
            await source.save();
            return source.id;
        } catch (error: unknown) {
            throw translateError(error);
        }
    }

    public override getByID(_id: number): URLSource | undefined {
        return undefined;
    }

    public override getByURL(_url: string): URLSource | undefined {
        return undefined;
    }

    public override getByTitle(_title: string, _limit: number = 10): URLSource[] {
        return [];
    }

    public override update(_id: number, _urlSource: URLSource): boolean {
        return false;
    }

    public override deleteByID(_id: number): boolean {
        return false;
    }

    public override deleteByURL(_url: string): boolean {
        return false;
    }
}

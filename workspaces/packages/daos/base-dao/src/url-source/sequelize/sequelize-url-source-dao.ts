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
     * Gets the table name of the {@link URLSource} model.
     *
     * @returns {string}
     *
     * @public
     */
    public static get tableName(): 'url_sources' {
        return 'url_sources';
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
                    type: DataTypes.TEXT,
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
                            if (value === null) return;
                            StringUtility.assertString(value);
                            TitleUtility.assertTitle(value);
                        }
                    }
                }
            },
            {
                sequelize,
                modelName: SequelizeURLSourceDAO.modelName,
                tableName: SequelizeURLSourceDAO.tableName,
                underscored: true,
                timestamps: true
            }
        );

        SequelizeURLSourceDAO.#isInitialized = true;
    }

    /**
     * @see {@link URLSourceUtility.assertURLSource}
     *
     * @throws {DataAccessConfigurationError} When the {@link SequelizeURLSourceDAO} is not initialized.
     *
     * @override
     *
     * @inheritDoc
     */
    public override async create(urlSource: URLSource): Promise<number> {
        if (!SequelizeURLSourceDAO.isInitialized) {
            throw new DataAccessConfigurationError('URLSourceDAO not initialized.');
        }

        URLSourceUtility.assertURLSource(urlSource);

        try {
            const source: URLSourceModel = await URLSourceModel.create({
                url: urlSource.url,
                title: urlSource.title ?? null
            });

            return source.id;
        } catch (error: unknown) {
            throw translateError(error);
        }
    }

    /**
     * @override
     *
     * @inheritDoc
     */
    public override async getByID(_id: number): Promise<URLSource | undefined> {
        return undefined;
    }

    /**
     * @override
     *
     * @inheritDoc
     */
    public override async getByURL(_url: string): Promise<URLSource | undefined> {
        return undefined;
    }

    /**
     * @override
     *
     * @inheritDoc
     */
    public override async getByTitle(_title: string, _limit: number = 10): Promise<URLSource[]> {
        return [];
    }

    /**
     * @override
     *
     * @inheritDoc
     */
    public override async update(_id: number, _urlSource: URLSource): Promise<boolean> {
        return false;
    }

    /**
     * @override
     *
     * @inheritDoc
     */
    public override async deleteByID(_id: number): Promise<boolean> {
        return false;
    }

    /**
     * @override
     *
     * @inheritDoc
     */
    public override async deleteByURL(_url: string): Promise<boolean> {
        return false;
    }
}

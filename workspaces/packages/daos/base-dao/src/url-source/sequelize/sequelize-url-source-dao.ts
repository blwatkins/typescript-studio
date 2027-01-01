/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { DataTypes, Model, ModelStatic, Sequelize } from 'sequelize';

import { URLSource, URLSourceUtility } from '@blwatkins/base-schemas';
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
     * Model for {@link URLSource}.
     *
     * @type {ModelStatic<URLSourceModel>}
     * @readonly
     * @private
     */
    readonly #model: ModelStatic<URLSourceModel>;

    /**
     * Public constructor.
     *
     * @param {Sequelize} sequelize
     *
     * @public
     */
    public constructor(sequelize: Sequelize) {
        super();
        this.#model = SequelizeURLSourceDAO.#getModel(sequelize);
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
     * @see {@link URLSourceUtility.assertURLSource}
     *
     * @override
     *
     * @inheritDoc
     */
    public override async create(urlSource: URLSource): Promise<number> {
        URLSourceUtility.assertURLSource(urlSource);

        try {
            const source: URLSourceModel = await this.#model.create({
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
        return Promise.resolve(undefined);
    }

    /**
     * @override
     *
     * @inheritDoc
     */
    public override async getByURL(_url: string): Promise<URLSource | undefined> {
        return Promise.resolve(undefined);
    }

    /**
     * @override
     *
     * @inheritDoc
     */
    public override async getByTitle(_title: string, _limit: number = 10): Promise<URLSource[]> {
        return Promise.resolve([]);
    }

    /**
     * @override
     *
     * @inheritDoc
     */
    public override async update(_id: number, _urlSource: URLSource): Promise<boolean> {
        return Promise.resolve(false);
    }

    /**
     * @override
     *
     * @inheritDoc
     */
    public override async deleteByID(_id: number): Promise<boolean> {
        return Promise.resolve(false);
    }

    /**
     * @override
     *
     * @inheritDoc
     */
    public override async deleteByURL(_url: string): Promise<boolean> {
        return Promise.resolve(false);
    }

    /**
     * Gets the Sequelize {@link URLSource} model.
     *
     * @param {Sequelize} sequelize
     *
     * @returns {ModelStatic<URLSourceModel>}
     *
     * @private
     */
    static #getModel(sequelize: Sequelize): ModelStatic<URLSourceModel> {
        if (sequelize.isDefined(SequelizeURLSourceDAO.modelName)) {
            return sequelize.model(SequelizeURLSourceDAO.modelName) as ModelStatic<URLSourceModel>;
        } else {
            return sequelize.define<URLSourceModel>(
                SequelizeURLSourceDAO.modelName,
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
                                if (value === null || value === undefined) return;
                                StringUtility.assertString(value);
                                TitleUtility.assertTitle(value);
                            }
                        }
                    }
                },
                {
                    tableName: SequelizeURLSourceDAO.tableName,
                    underscored: true,
                    timestamps: true
                }
            );
        }
    }
}

/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { DataTypes, Model, ModelStatic, Sequelize } from 'sequelize';

import { URLSource, URLSourceBuilder, URLSourceUtility, URLUtility } from '@blwatkins/base-schemas';
import { translateError } from '@blwatkins/sequelize-dao';
import { NumberUtility, StringUtility, TitleUtility, UnsupportedOperationError } from '@blwatkins/utils';

import { URLSourceDAO } from '../dao';

class URLSourceModel extends Model {
    declare id: number;
    declare url: string;
    declare title: string | null;
}

/**
 * A data access object for {@link URLSource} objects, using Sequelize.
 */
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
            const model: URLSourceModel = await this.#model.create({
                url: urlSource.url,
                title: urlSource.title ?? null
            });

            return model.id;
        } catch (error: unknown) {
            throw translateError(error);
        }
    }

    /**
     * @see {@link NumberUtility.assertPositiveInteger}
     * @see {@link URLSourceBuilder.buildFrom}
     *
     * @throws {StringFormatError} When the entry found does not contain a well-formed URL.
     * @throws {StringFormatError} When the entry found does not contain a well-formed title.
     *
     * @override
     *
     * @inheritDoc
     */
    public override async getByID(id: number): Promise<URLSource | undefined> {
        NumberUtility.assertPositiveInteger(id);
        let model: URLSourceModel | null;

        try {
            model = await this.#model.findByPk(id);
        } catch (error: unknown) {
            throw translateError(error);
        }

        if (!model) return undefined;
        return SequelizeURLSourceDAO.#modelToURLSource(model);
    }

    /**
     * @see {@link URLUtility.assertURL}
     * @see {@link URLSourceBuilder.buildFrom}
     *
     * @throws {StringFormatError} When the entry found does not contain a well-formed URL.
     * @throws {StringFormatError} When the entry found does not contain a well-formed title.
     *
     * @override
     *
     * @inheritDoc
     */
    public override async getByURL(url: string): Promise<URLSource | undefined> {
        URLUtility.assertURL(url);
        let model: URLSourceModel | null;

        try {
            model = await this.#model.findOne({
                where: {
                    url
                }
            });
        } catch (error: unknown) {
            throw translateError(error);
        }

        if (!model) return undefined;
        return SequelizeURLSourceDAO.#modelToURLSource(model);
    }

    /**
     * @throws {UnsupportedOperationError}
     *
     * @override
     *
     * @inheritDoc
     */
    public override async getByTitle(_title: string, _limit: number = 10): Promise<never> {
        // TODO - Implement getByTitle
        return Promise.reject(new UnsupportedOperationError());
    }

    /**
     * @throws {UnsupportedOperationError}
     *
     * @override
     *
     * @inheritDoc
     */
    public override async update(_id: number, _urlSource: URLSource): Promise<never> {
        // TODO - Implement update
        return Promise.reject(new UnsupportedOperationError());
    }

    /**
     * @throws {UnsupportedOperationError}
     *
     * @override
     *
     * @inheritDoc
     */
    public override async deleteByID(_id: number): Promise<never> {
        // TODO - Implement deleteByID
        return Promise.reject(new UnsupportedOperationError());
    }

    /**
     * @throws {UnsupportedOperationError}
     *
     * @override
     *
     * @inheritDoc
     */
    public override async deleteByURL(_url: string): Promise<never> {
        // TODO - Implement deleteByURL
        return Promise.reject(new UnsupportedOperationError());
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
                            isUrl: true,
                            isWellFormedURL(value: unknown): void {
                                StringUtility.assertString(value);
                                URLUtility.assertURL(value);
                            }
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

    /**
     * Converts `model` to a {@link URLSource}.
     *
     * @see {@link URLSourceBuilder.buildFrom}
     *
     * @param {URLSourceModel} model
     *
     * @returns {URLSource}
     *
     * @throws {StringFormatError} When `model.url` is not a well-formed URL.
     * @throws {StringFormatError} When `model.title` is not a well-formed title.
     *
     * @private
     */
    static #modelToURLSource(model: URLSourceModel): URLSource {
        return URLSourceBuilder.buildFrom(model.url, model.title ?? undefined);
    }
}

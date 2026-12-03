/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { StringUtility } from '@blwatkins/utils';

import { TitleUtility, Title } from '../string';

import { URLSource } from './url-source';
import { URLSourceUtility } from './url-source-utility';

/**
 * Builder for {@link URLSource} objects.
 */
export class URLSourceBuilder {
    /**
     * The title of the {@link URLSource}.
     *
     * @type {Title | undefined}
     * @private
     */
    #title: Title | undefined = undefined;

    /**
     * The URL of the {@link URLSource}.
     *
     * @type {string}
     * @private
     */
    #url: string = '';

    /**
     * Builds a {@link URLSource}.
     *
     * @see {@link URLSourceBuilder.setURL}
     * @see {@link URLSourceBuilder.setTitle}
     * @see {@link URLSourceBuilder.build}
     *
     * @param {string} url
     * @param {Title} [title]
     *
     * @returns {URLSource}
     *
     * @throws {PrimitiveTypeError} When `url` is not a well-formed, single-line text string.
     * @throws {SchemaTypeError} When `title` is not a well-formed {@link Title}.
     * @throws {SchemaTypeError} When the built object is not a well-formed {@link URLSource}.
     *
     * @public
     */
    public static buildFrom(url: string, title?: Title): URLSource {
        return new URLSourceBuilder().setURL(url).setTitle(title).build();
    }

    /**
     * Sets the title of the {@link URLSource}.
     *
     * @see {@link TitleUtility.assertTitle}
     *
     * @param {Title | undefined} title
     *
     * @returns {this}
     *
     * @throws {SchemaTypeError} When `title` is not a well-formed {@link Title}.
     *
     * @public
     */
    public setTitle(title: Title | undefined): this {
        if (title !== undefined) {
            TitleUtility.assertTitle(title, 'title must be a well-formed Title.');
        }

        this.#title = title;
        return this;
    }

    /**
     * Sets the URL of the {@link URLSource}.
     *
     * @see {@link StringUtility.assertSingleLineText}
     *
     * @param {string} url
     *
     * @returns {this}
     *
     * @throws {PrimitiveTypeError} When `url` is not a well-formed, single-line text string.
     *
     * @public
     */
    public setURL(url: string): this {
        StringUtility.assertSingleLineText(url, 'url must be a well-formed, single-line text string.');
        this.#url = url;
        return this;
    }

    /**
     * Builds the {@link URLSource}.
     *
     * @see {@link URLSourceUtility.assertURLSource}
     *
     * @returns {URLSource}
     *
     * @throws {SchemaTypeError} When the built object is not a well-formed {@link URLSource}.
     *
     * @public
     */
    public build(): URLSource {
        const urlSource: URLSource = {
            url: this.#url
        };

        if (this.#title !== undefined) {
            urlSource.title = this.#title;
        }

        URLSourceUtility.assertURLSource(urlSource);
        return urlSource;
    }
}

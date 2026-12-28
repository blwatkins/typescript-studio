/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { StringUtility, TitleUtility } from '@blwatkins/utils';

import { URLUtility } from '../string';

import { URLSource } from './url-source';
import { URLSourceUtility } from './url-source-utility';

/**
 * Builder for {@link URLSource} objects.
 */
export class URLSourceBuilder {
    /**
     * The title of the {@link URLSource}.
     *
     * @type {string | undefined}
     * @private
     */
    #title: string | undefined = undefined;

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
     *
     * @param {string} url
     * @param {string} [title]
     *
     * @returns {URLSource}
     *
     * @throws {PrimitiveTypeError} When `url` is not a string.
     * @throws {StringFormatError} When `url` is not a well-formed URL.
     * @throws {PrimitiveTypeError} When `title` is not a string or undefined.
     * @throws {StringFormatError} When `title` is not a well-formed title.
     *
     * @public
     */
    public static buildFrom(url: string, title?: string): URLSource {
        return new URLSourceBuilder().setURL(url).setTitle(title).build();
    }

    /**
     * Sets the title of the {@link URLSource}.
     *
     * @see {@link StringUtility.assertString}
     * @see {@link TitleUtility.assertTitle}
     *
     * @param {string | undefined} title
     *
     * @returns {this}
     *
     * @throws {PrimitiveTypeError} When `title` is not a string or undefined.
     * @throws {StringFormatError} When `title` is not a well-formed title.
     *
     * @public
     */
    public setTitle(title: string | undefined): this {
        if (title !== undefined) {
            StringUtility.assertString(title, 'title must be a string.');
            TitleUtility.assertTitle(title, 'title must be a well-formed title.');
        }

        this.#title = title;
        return this;
    }

    /**
     * Sets the URL of the {@link URLSource}.
     *
     * @see {@link StringUtility.assertString}
     * @see {@link URLUtility.assertURL}
     *
     * @param {string} url
     *
     * @returns {this}
     *
     * @throws {PrimitiveTypeError} When `url` is not a string.
     * @throws {StringFormatError} When `url` is not a well-formed URL.
     *
     * @public
     */
    public setURL(url: string): this {
        StringUtility.assertString(url, 'url must be a string.');
        URLUtility.assertURL(url, 'url must be a well-formed URL.');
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
            url: this.#url,
            title: this.#title
        };

        URLSourceUtility.assertURLSource(urlSource);
        return urlSource;
    }
}

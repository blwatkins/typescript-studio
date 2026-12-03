/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { StringUtility } from '@blwatkins/utils';

import { Title, TitleUtility } from '../string';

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
     *
     * @private
     */
    #title: Title | undefined = undefined;

    /**
     * The url of the {@link URLSource}.
     *
     * @type {string}
     *
     * @private
     */
    #url: string = '';

    /**
     * Builds a {@link URLSource}.
     *
     * @see {@link URLSourceBuilder.setURL}
     *
     * @param {string} url
     * @param {Title} [title]
     *
     * @returns {URLSource}
     *
     * @throws {PrimitiveTypeError} When `url` is not a well-formed single-line text string.
     * @throws {SchemaTypeError} When `url` is not a well-formed URL.
     *
     * @public
     */
    public static buildFrom(url: string, title?: Title): URLSource {
        return new URLSourceBuilder().setURL(url).setTitle(title).build();
    }

    /**
     * @see {@link TitleUtility.assertTitle}
     *
     * @param title
     *
     * @throws {SchemaTypeError} When `title` is not a well-formed {@link Title}.
     */
    public setTitle(title: Title | undefined): this {
        if (title !== undefined) {
            TitleUtility.assertTitle(title);
        }

        this.#title = title;
        return this;
    }

    /**
     * @see {@link StringUtility.assertSingleLineText}
     *
     * @param url
     *
     * @throws {PrimitiveTypeError} When `url` is not a well-formed single-line text string.
     */
    public setURL(url: string): this {
        StringUtility.assertSingleLineText(url);
        this.#url = url;
        return this;
    }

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

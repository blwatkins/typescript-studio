/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { TitleUtility } from '@blwatkins/base-schemas';

import { URLSource } from './url-source';
import { URLSourceUtility } from './url-source-utility';

export class UrlSourceBuilder {
    #title: string | undefined = undefined;
    #url: string = '';

    public setTitle(title: string | undefined): this {
        if (title !== undefined) {
            TitleUtility.assertTitle(title);
        }

        this.#title = title;
        return this;
    }

    public setUrl(url: string): this {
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

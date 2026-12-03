/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import {URLSource} from "./url-source";
import {URLSourceUtility} from "./url-source-utility";
import {StringUtility} from "@blwatkins/utils/src/string/string-utility";

export class UrlSourceBuilder {
    #title: string = '';
    #url: string = '';

    public setTitle(title: string): this {
        StringUtility.assertSingleLineText(title);
        // TODO - StringUtility.assertMaxLength(title, 64);
        this.#title = title;
        return this;
    }

    public setUrl(url: string): this {
        this.#url = url;
        return this;
    }

    public build(): URLSource {
        const urlSource: URLSource = {
            title: this.#title,
            url: this.#url
        };

        URLSourceUtility.assertURLSource(urlSource);
        return urlSource;
    }
}

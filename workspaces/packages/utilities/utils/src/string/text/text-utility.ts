/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { StaticInstanceError } from '../../error';

const regularExpressions = {
    textCharacters: /^(?:[\t\n\r\u0020-\u007E\u00A1-\u00FF\u011A-\u011B\u2022]|\p{RGI_Emoji})+$/v,
    rejectedTextCharacters: /[\u00A6\u00A8\u00AA\u00AC-\u00AD\u00AF\u00B2-\u00BA\u00BC-\u00BE\u00C6\u00D0\u00D7\u00D8\u00DE\u00DF\u00E6\u00F0\u00F8\u00FE]|\r(?!\n)/
};

export class TextUtility {
    /**
     * Private constructor.
     *
     * @throws {StaticInstanceError} When the class is instantiated.
     * {@link TextUtility} is a static class and cannot be instantiated.
     *
     * @private
     */
    private constructor() {
        throw new StaticInstanceError('TextUtility is a static class and cannot be instantiated.');
    }

    public static get textCharacters(): RegExp {
        return regularExpressions.textCharacters;
    }

    public static get rejectedTextCharacters(): RegExp {
        return regularExpressions.rejectedTextCharacters;
    }
}

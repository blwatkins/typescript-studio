/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { StaticInstanceError, StringFormatError, throwError } from '../../error';

import { StringUtility } from '../string-utility';

const regularExpressions = {
    textCharacters: /^(?:[\t\n\r\u0020-\u007E\u00A1-\u00FF\u011A-\u011B\u2022]|\p{RGI_Emoji})+$/v,
    rejectedTextCharacters: /[\u00A6\u00A8\u00AA\u00AC-\u00AD\u00AF\u00B2-\u00BA\u00BC-\u00BE\u00C6\u00D0\u00D7\u00D8\u00DE\u00DF\u00E6\u00F0\u00F8\u00FE]|\r(?!\n)/
};

/**
 * Static properties and methods for validating text strings.
 *
 * This class is static and cannot be instantiated.
 */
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

    /**
     * Gets the regular expression for accepted text characters.
     *
     * @returns {RegExp}
     *
     * @public
     */
    public static get textCharacters(): RegExp {
        return regularExpressions.textCharacters;
    }

    /**
     * Gets the regular expression for rejected text characters.
     *
     * @returns {RegExp}
     *
     * @public
     */
    public static get rejectedTextCharacters(): RegExp {
        return regularExpressions.rejectedTextCharacters;
    }

    /**
     * Is `input` a well-formed text string?
     *
     * @remarks A well-formed text string must fulfill the following requirements:
     * - Must be a non-empty string.
     * - Must contain only tabs, line feeds, carriage returns, printable Basic Latin (U+0020 to U+007E), printable Latin-1 Supplement (U+00A1 to U+00FF), `Ě` and `ě` (U+011A and U+011B), the bullet `•` (U+2022), or parts of emoji sequences recommended for general interchange (RGI).
     * - Must follow every carriage return with a line feed.
     * - Must not contain any of the following Latin-1 Supplement characters: the soft hyphen (U+00AD), or `¦ ¨ ª ¬ ¯ ² ³ ´ µ ¶ · ¸ ¹ º ¼ ½ ¾ × Æ Ð Ø Þ ß æ ð ø þ`.
     *
     * @see {@link StringUtility.assertString}
     * @see {@link StringUtility.isNonEmpty}
     * @see {@link TextUtility.textCharacters}
     * @see {@link TextUtility.rejectedTextCharacters}
     *
     * @param {string} input
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     *
     * @public
     */
    public static isText(input: string): boolean {
        StringUtility.assertString(input);
        return StringUtility.isNonEmpty(input)
            && TextUtility.textCharacters.test(input)
            && !TextUtility.rejectedTextCharacters.test(input);
    }

    /**
     * Asserts that `input` is a well-formed text string.
     *
     * @remarks A well-formed text string must fulfill the following requirements:
     * - Must be a non-empty string.
     * - Must contain only tabs, line feeds, carriage returns, printable Basic Latin (U+0020 to U+007E), printable Latin-1 Supplement (U+00A1 to U+00FF), `Ě` and `ě` (U+011A and U+011B), the bullet `•` (U+2022), or parts of emoji sequences recommended for general interchange (RGI).
     * - Must follow every carriage return with a line feed.
     * - Must not contain any of the following Latin-1 Supplement characters: the soft hyphen (U+00AD), or `¦ ¨ ª ¬ ¯ ² ³ ´ µ ¶ · ¸ ¹ º ¼ ½ ¾ × Æ Ð Ø Þ ß æ ð ø þ`.
     *
     * @see {@link TextUtility.isText}
     *
     * @param {string} input
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {StringFormatError} When `input` is not a well-formed text string.
     *
     * @public
     */
    public static assertText(input: string): void {
        if (!TextUtility.isText(input)) {
            throwError(StringFormatError, 'Expected a text string.', input);
        }
    }
}
